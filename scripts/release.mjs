import { createPublicKey, sign } from 'node:crypto'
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
const files=include.sort().map(file=>[file,readFileSync(file).toString('base64')])
const payload=gzipSync(JSON.stringify({format:1,version:pkg.version,files}),{level:9})
mkdirSync('.work',{recursive:true})
writeFileSync(join('.work',bundle),Buffer.concat([sign(null,payload,secret),payload]))
console.log(`Signed ${pkg.version} · ${files.length} files`)
