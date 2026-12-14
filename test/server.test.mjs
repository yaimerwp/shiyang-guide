import test from 'node:test'
import assert from 'node:assert/strict'
import { fork } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { createHash, generateKeyPairSync, sign } from 'node:crypto'
import { gzipSync } from 'node:zlib'
import { unpack, newer, sharedImages } from '../server/update.mjs'

mkdirSync('.work',{recursive:true})
const data=mkdtempSync(resolve('.work','test-'))
async function start() {
  const app=fork('server/index.mjs',[],{silent:true,env:{...process.env,HOST:'127.0.0.1',PORT:'0',BASE_DIR:process.cwd(),DATA_DIR:data,ADMIN_PASSWORD:'',PUBLIC_ORIGIN:''}})
  let url
  app.stdout.on('data',chunk=>{url=chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+/)?.[0]||url})
  await Promise.race([once(app,'message'), once(app,'exit').then(()=>{throw Error('Startup failed')})])
  if(!url) await once(app.stdout,'data')
  const request=(path,body,token='',origin=url)=>fetch(url+path,body?{
    method:'POST',headers:{Origin:origin,Cookie:token,'Content-Type':'application/json','X-Shiyang':'1'},body:JSON.stringify(body)
  }:{headers:{Cookie:token}})
  return {request,app,stop:async()=>{const stopped=once(app,'exit');app.send('drain');await stopped}}
}
test('Admin API requires authentication and same origin, SQLite persists across restart',async t=>{
  let server=await start()
  t.after(async()=>{if(server.app.connected) await server.stop()})
  const {request}=server
  for (const path of ['/data/initial-admin.txt','/server/index.mjs','/.env','/guide.sqlite']) assert.equal((await request(path)).status,404)
  for(const path of ['/api/check','/api/upgrade','/api/change','/api/restart']) assert.equal((await request(path,{})).status,401)
  assert.equal((await request('/api/login',{password:'invalid'})).status,401)
  const password=readFileSync(data+'/initial-admin.txt','utf8').trim()
  const login=await request('/api/login',{password})
  assert.equal(login.status,200)
  const token=login.headers.get('set-cookie').split(';')[0]
  assert.match(login.headers.get('set-cookie'),/HttpOnly/)
  const {rows}=await (await request('/foods.json')).json()
  const id=rows[0].id
  const change={id,amount:140,level:'moderate',freq:'week3',hidden:false}
  assert.equal((await request('/api/change',change,token,'https://example.org')).status,403)
  assert.equal((await request('/api/change',{...change,amount:-1},token)).status,400)
  assert.equal((await request('/api/change',{...change,video:'http://example.org/watch'},token)).status,400)
  assert.equal((await request('/api/change',{...change,video:'https://example.org/watch'},token)).status,200)
  assert.equal((await (await request('/api/status')).json()).changes[id].video,'https://example.org/watch')
  assert.equal((await request('/api/change',change,token)).status,200)
  const restart=once(server.app,'message')
  assert.equal((await request('/api/restart',{},token)).status,202)
  assert.equal((await restart)[0].type,'restart')
  await server.stop()
  server=await start()
  const state=await (await server.request('/api/status',null,token)).json()
  assert.ok(state.admin)
  assert.equal(state.changes[id].amount,'140g')
  const user=await (await server.request('/api/status')).json()
  assert.equal(user.admin,false)
  assert.equal(user.changes[id].freq,'week3')
  assert.equal((await server.request('/api/logout',{},token)).status,200)
  assert.equal((await server.request('/api/change',change,token)).status,401)
})
test('Shared WebP assets are pinned and invalid paths and hashes are rejected',()=>{
  const manifest=readFileSync('scripts/base-media.sha256','utf8').trim().split(/\r?\n/).map(line=>line.split('  ').reverse())
  assert.equal(manifest.length,302)
  assert.equal(new Set(manifest.map(([name])=>name)).size,302)
  // 修改过的图片会打包，不要求其摘要与首版相同。
  const banner=readFileSync('dist/garden.webp')
  const digest=createHash('sha256').update(banner).digest('hex')
  const files=[...sharedImages(process.cwd(),[['garden.webp',digest]])]
  assert.deepEqual(files,[['garden.webp',banner]])
  assert.throws(()=>[...sharedImages(process.cwd(),[['../garden.webp',manifest[1][1]]])],/path/)
  assert.throws(()=>[...sharedImages(process.cwd(),[['garden.webp','0'.repeat(64)]])],/changed/)
})
test('Signed updates reject tampering, wrong versions and unsafe archive paths',()=>{
  const {privateKey,publicKey}=generateKeyPairSync('ed25519')
  const version='1.2.0'
  function build(extra=[]) {
    const files=['package.json','server/index.mjs','dist/foods.json','dist/index.html',...extra].map(path=>[path,Buffer.from(JSON.stringify({version})).toString('base64')])
    const zipped=gzipSync(JSON.stringify({format:1,version,files}))
    return Buffer.concat([sign(null,zipped,privateKey),zipped])
  }
  assert.equal(newer('1.10.1','1.9.9'),true)
  assert.equal(newer('1.0.0','1.0.0'),false)
  assert.equal(newer('main','1.0.0'),false)
  const pkg=build()
  assert.ok(unpack(pkg,version,publicKey,data))
  assert.throws(()=>unpack(pkg,'1.3.0',publicKey,data))
  assert.throws(()=>unpack(build(['dist/../a.js']),version,publicKey,data))
  pkg[89]^=1
  assert.throws(()=>unpack(pkg,version,publicKey,data))
})
