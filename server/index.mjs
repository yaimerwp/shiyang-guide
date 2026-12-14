import { createServer } from 'node:http'
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { join, basename, extname } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { randomBytes, timingSafeEqual, createHash, scryptSync } from 'node:crypto'
import { gzipSync } from 'node:zlib'
import { levels, frequencies } from '../dist/model.js'
import { recipes } from '../dist/recipes.js'
import { check, install, sharedImages } from './update.mjs'
import pkg from '../package.json' with { type:'json' }

const root=process.env.DATA_DIR
const db=new DatabaseSync(join(root,'guide.sqlite'))
db.exec(`PRAGMA journal_mode=WAL;
  CREATE TABLE IF NOT EXISTS changes (id TEXT PRIMARY KEY, value TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, expires INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS account (id INTEGER PRIMARY KEY, salt TEXT NOT NULL, secret TEXT NOT NULL);`)
const random=()=>randomBytes(24).toString('base64url')
const hash=v=>createHash('sha256').update(v).digest('hex')
const instance=random()
const initial=join(root,'initial-admin.txt')
let admin=db.prepare('SELECT * FROM account WHERE id=1').get()
let password=process.env.ADMIN_PASSWORD
if(password && (password.length<12 || password.length>256)) throw Error('ADMIN_PASSWORD must be 12–256 characters')
if(!admin && !password){
  password=existsSync(initial)?readFileSync(initial,'utf8').trim():random()
  if(!existsSync(initial)) writeFileSync(initial,password+'\n',{flag:'wx',mode:0o600})
  console.log('Initial password saved in the data directory: initial-admin.txt')
}
const derive=(p,s)=>scryptSync(p,s,64)
const matches=p=>timingSafeEqual(derive(p,admin.salt),Buffer.from(admin.secret,'hex'))
if(!admin || (password && !matches(password))){
  const salt=random()
  admin={salt,secret:derive(password,salt).toString('hex')}
  db.prepare('INSERT OR REPLACE INTO account VALUES(1,?,?)').run(salt,admin.secret)
  db.exec('DELETE FROM sessions')
}
password=undefined
const foods=new Map(JSON.parse(readFileSync('dist/foods.json')).rows.map(r=>[r.id,r]))
const changes=Object.fromEntries(db.prepare('SELECT * FROM changes').all().filter(c=>foods.has(c.id)).map(c=>[c.id,JSON.parse(c.value)]))
const attempts=new Map()
const mime={'.js':'text/javascript; charset=utf-8','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8'}
const files=new Map()
// 只提供构建产物。数据库、密钥和服务端代码都不在可访问目录内。
function addAsset(name,body) {
  const ext=extname(name)
  files.set('/'+name,{type:mime[ext],body,zip:ext!=='.webp'?gzipSync(body):null,etag:'"'+hash(body)+'"'})
}
if(existsSync('server/shared-media.json')){
  const manifest=JSON.parse(readFileSync('server/shared-media.json'))
  for(const [name,bytes] of sharedImages(process.env.BASE_DIR,manifest)) addAsset(name,bytes)
}
for(const path of readdirSync('dist',{recursive:true,withFileTypes:true})){
  if(!path.isFile()) continue
  const file=join(path.parentPath,path.name)
  if(mime[extname(file)]) addAsset(file.slice(5).replaceAll('\\','/'),readFileSync(file))
}
const publicKey=readFileSync(join(process.env.BASE_DIR,'server/release.pub'))
const requiredOrigin=process.env.PUBLIC_ORIGIN && new URL(process.env.PUBLIC_ORIGIN).origin
const json=(res,data,status=200)=>{
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'})
  res.end(JSON.stringify(data))
}
let updating=false
async function route(req,res,path) {
  const insecure=!requiredOrigin?.startsWith('https:')
  const cookie=`; Path=/; SameSite=Strict; HttpOnly${insecure?'':'; Secure'}`
  const token=hash(/(?:^|;\s*)shiyang=([\w-]+)/.exec(req.headers.cookie||'')?.[1]||'')
  const authenticated=!!db.prepare('SELECT hash FROM sessions WHERE hash=? AND expires>?').get(token,Date.now())
  const status=admin=>({admin,instance,changes,version:pkg.version})
  if(req.method==='GET' && path==='/api/status') return json(res,status(authenticated))
  // JSON、自定义请求头及同源检查共同防止跨站修改。
  if(req.method!=='POST' || req.headers['x-shiyang']!=='1' ||
     req.headers['content-type']?.split(';')[0]!=='application/json' ||
     req.headers.origin!==(requiredOrigin||'http://'+req.headers.host)) return json(res,{},403)
  if(!authenticated && path!=='/api/login') return json(res,{},401)
  let size=0,body=[]
  for await(const chunk of req) {
    size+=chunk.length
    if(size>4096) return json(res,{},413)
    body.push(chunk)
  }
  const v=JSON.parse(Buffer.concat(body))
  if(!v || typeof v!=='object') return json(res,{},400)
  if(path==='/api/login'){
    const ip=req.socket.remoteAddress
    const now=Date.now()
    for(const [key,val] of attempts) if(val.until<=now) attempts.delete(key)
    const count=attempts.get(ip)||{tries:0,until:now+60000}
    if(count.tries>=6) return json(res,{},429)
    if(typeof v.password!=='string'||v.password.length>256||!matches(v.password)){
      count.tries++
      attempts.set(ip,count)
      return json(res,{},401)
    }
    attempts.delete(ip)
    const id=random()
    db.prepare('DELETE FROM sessions WHERE expires<=? OR hash=?').run(now,token)
    db.prepare('INSERT INTO sessions VALUES(?,?)').run(hash(id),now+8*3600000)
    res.setHeader('Set-Cookie','shiyang='+id+cookie+'; Max-Age=28800')
    return json(res,status(true))
  }
  if(path==='/api/logout'){
    db.prepare('DELETE FROM sessions WHERE hash=?').run(token)
    res.setHeader('Set-Cookie','shiyang='+cookie+'; Max-Age=0')
    return json(res,status(false))
  }
  if(path==='/api/change'){
    const original=foods.get(v.id)
    if(!original) return json(res,{},404)
    if(v.reset===true){
      db.prepare('DELETE FROM changes WHERE id=?').run(v.id)
      delete changes[v.id]
    }else{
      const change={hidden:v.hidden===true}
      // 仅保存管理员提供的 HTTPS 链接。访客点击后才前往视频站点。
      if(v.video) {
        if(!recipes[original.name[0]] || typeof v.video!=='string' || v.video.length>500 || !URL.canParse(v.video)) return json(res,{},400)
        const video=new URL(v.video)
        if(video.protocol!=='https:' || video.username || video.password) return json(res,{},400)
        change.video=video.href
      }
      if(original.cat!=='alcohol' && !original.tags.includes('raw')){
        const n=Number(v.amount)
        if(!Number.isInteger(n)||n<1||n>2000 || (v.level && !levels.includes(v.level)) ||
           (v.freq && (!frequencies.includes(v.freq)||v.freq==='none'))) return json(res,{},400)
        change.amount=n+(original.amount.endsWith('ml')?'ml':'g')
        if(v.level) change.level=v.level
        if(v.freq) change.freq=v.freq
      }
      db.prepare('INSERT OR REPLACE INTO changes VALUES(?,?)').run(v.id,JSON.stringify(change))
      changes[v.id]=change
    }
    return json(res,status(true))
  }
  if(path==='/api/check') return json(res,{next:await check(pkg.version)})
  if(path==='/api/restart'||path==='/api/upgrade'){
    if(updating || !process.send) return json(res,{},409)
    updating=true
    let dir
    try {
      if(path==='/api/upgrade') dir=basename(await install(pkg.version,root,publicKey))
    }catch(e){updating=false;throw e}
    // 网络中断时不切换版本，也不阻止下一次操作。
    res.once('close',()=>{if(!res.writableFinished) updating=false})
    if(res.destroyed){updating=false;return}
    res.once('finish',()=>process.send({type:'restart',dir}))
    return json(res,{restarting:true},202)
  }
  json(res,{},404)
}
const server=createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")
  try{
    const path=req.url.split('?')[0]
    if(path==='/health') return json(res,{ok:true,version:pkg.version})
    if(path.startsWith('/api/')) return await route(req,res,path)
    const entry=files.get(path==='/'?'/index.html':path)
    if(!entry || !['GET','HEAD'].includes(req.method)) return json(res,{},404)
    res.setHeader('Content-Type',entry.type)
    res.setHeader('Cache-Control','no-cache')
    res.setHeader('ETag',entry.etag)
    res.setHeader('Vary','Accept-Encoding')
    if(req.headers['if-none-match']===entry.etag){res.writeHead(304);return res.end()}
    const zip=entry.zip && /\bgzip\b/.test(req.headers['accept-encoding'])
    if(zip) res.setHeader('Content-Encoding','gzip')
    res.end(zip?entry.zip:entry.body)
  }catch(e){
    if(!res.headersSent) json(res,{},e instanceof SyntaxError?400:502)
  }
})
function stop() {
  server.close(()=>{db.close();process.exit(0)})
  setTimeout(()=>process.exit(0),5000).unref()
}
process.on('message',m=>{if(m==='drain') stop()})
process.on('SIGTERM',stop)
const host=process.env.HOST||'127.0.0.1'
server.listen(Number(process.env.PORT||8787),host,()=>{
  console.log(`Local: http://${host}:${server.address().port}/`)
  process.send?.('ready')
})
