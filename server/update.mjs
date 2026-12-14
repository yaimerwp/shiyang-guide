import { createHash, verify } from 'node:crypto'
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, renameSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { gunzipSync } from 'node:zlib'

export const github = 'yaimerwp/shiyang-guide'
export const bundle = 'shiyang.signed'
export const validVersion = v => typeof v==='string' && /^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(v)
export function newer(a,b) {
  if (!validVersion(a) || !validVersion(b)) return false
  const diff=a.split('.').map((n,i)=>Number(n)-Number(b.split('.')[i]))
  return diff.find(n=>n!==0)>0
}
async function download(url,max) {
  // 慢速连接只要持续收到数据就能继续。遇到中断释放请求，限制整个下载的总时长。
  const controller=new AbortController()
  const idle=setTimeout(()=>controller.abort(),60000)
  const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(20*60*1000)])
  try {
    const response=await fetch(url,{signal,headers:{'User-Agent':'shiyang-guide'}})
    if (!response.ok || Number(response.headers.get('content-length'))>max) throw Error('Download unavailable')
    const bytes=[]
    let size=0
    for await(const chunk of response.body) {
      idle.refresh()
      size+=chunk.byteLength
      if(size>max) throw Error('Unexpected download size')
      bytes.push(chunk)
    }
    return Buffer.concat(bytes)
  } finally {
    clearTimeout(idle)
    controller.abort()
  }
}
// 只复用基础镜像的 WebP 文件。缺失或不匹配时拒绝启动新版，由启动器回退。
export function* sharedImages(root,manifest) {
  for(const [name,digest] of manifest){
    if(!/^(?:photos\/)?[\w-]+\.webp$/.test(name)) throw Error('Invalid shared image path')
    const bytes=readFileSync(join(root,'dist',name))
    if(createHash('sha256').update(bytes).digest('hex')!==digest) throw Error('Base image changed: '+name)
    yield [name,bytes]
  }
}
export async function check(current) {
  const meta=JSON.parse(await download(`https://api.github.com/repos/${github}/releases/latest`,1024*1024))
  const version=meta.tag_name?.replace(/^v/,'')
  if(!validVersion(version)) throw Error('Invalid version')
  if(!newer(version,current)) return null
  if(!meta.assets?.some(a=>a.name===bundle)) throw Error('Release package not available')
  return version
}
// 固定受信任公钥，先验签再解压。任何路径、版本或兼容性问题都不切换当前版本。
export function unpack(bytes,version,publicKey,root) {
  const payload=bytes.subarray(64)
  if(!validVersion(version)||!verify(null,payload,publicKey,bytes.subarray(0,64))) throw Error('Invalid signature or version')
  const data=JSON.parse(gunzipSync(payload,{maxOutputLength:80*1024*1024}))
  if(data.format!==1 || data.version!==version || !Array.isArray(data.files)) throw Error('Incompatible update')
  const dir=mkdtempSync(join(root,'release-'))
  const paths=new Set()
  for(const [name,base64] of data.files) {
    if(!/^(?:(?:dist|server)\/(?:[a-zA-Z0-9_-]+\/)*[\w-]+\.[\w-]+|package\.json)$/.test(name)|| paths.has(name)) throw Error('Bad update path')
    paths.add(name)
    const file=join(dir,name)
    mkdirSync(dirname(file),{recursive:true})
    writeFileSync(file,Buffer.from(base64,'base64'),{flag:'wx'})
  }
  if(['package.json','server/index.mjs','dist/foods.json','dist/index.html'].some(name=>!paths.has(name)) ||
      JSON.parse(readFileSync(join(dir,'package.json'))).version!==version) throw Error('Incomplete update')
  return dir
}
export async function install(current,dataDir,publicKey) {
  const next=await check(current)
  if(!next) throw Error('No new version')
  const bytes=await download(`https://github.com/${github}/releases/download/v${next}/${bundle}`,32*1024*1024)
  return unpack(bytes,next,publicKey,dataDir)
}
export function atomicWrite(target,value) {
  writeFileSync(target+'.tmp',value,{mode:0o600})
  renameSync(target+'.tmp',target)
}
