import { createHash, createPublicKey, sign } from 'node:crypto'
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { gzipSync } from 'node:zlib'
import { bundle } from '../server/update.mjs'
import pkg from '../package.json' with { type:'json' }

// 仅发布者机器持有私钥，不要将其放进仓库或运行容器。
const secret=readFileSync(process.env.SIGN_KEY_FILE || join(homedir(),'.config','shiyang-guide','release.key'))
const expected=readFileSync('server/release.pub','utf8').trim()
if(createPublicKey(secret).export({type:'spki',format:'pem'}).trim()!==expected) throw Error('Mismatched signing key')
const include=['package.json']
for(const dir of ['dist','server']){
  for(const f of readdirSync(dir,{recursive:true,withFileTypes:true})){
    if(f.isFile()) include.push(join(f.parentPath,f.name).replaceAll('\\','/'))
  }
}
// 初始安装包自带的图片不重复下载。基准清单固定，新增和替换的图片照常随包发布。
const baseline=new Map(readFileSync('scripts/base-media.sha256','utf8').trim().split(/\r?\n/).map(line=>{
  const [hash,path]=line.split('  ')
  return ['dist/'+path,hash]
}))
const files=[],shared=[]
for(const file of include.sort()){
  const bytes=readFileSync(file)
  if(baseline.has(file) && createHash('sha256').update(bytes).digest('hex')===baseline.get(file)){
    shared.push([file.slice(5),baseline.get(file)])
  }else files.push([file,bytes.toString('base64')])
}
if(shared.length) files.push(['server/shared-media.json',Buffer.from(JSON.stringify(shared)).toString('base64')])
const payload=gzipSync(JSON.stringify({format:1,version:pkg.version,files}),{level:9})
mkdirSync('.work',{recursive:true})
writeFileSync(join('.work',bundle),Buffer.concat([sign(null,payload,secret),payload]))
console.log(`Signed ${pkg.version} · ${files.length} files · ${shared.length} verified base images · ${payload.length+64} bytes`)
