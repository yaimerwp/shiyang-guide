import { fork } from 'node:child_process'
import { mkdirSync, readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join, resolve, basename } from 'node:path'
import { atomicWrite, newer } from './server/update.mjs'
import base from './package.json' with { type:'json' }

const home=fileURLToPath(new URL('.',import.meta.url))
const data=resolve(process.env.DATA_DIR || 'data')
const pointer=join(data,'active')
mkdirSync(data,{recursive:true,mode:0o700})
let active=home,child,stopping=false
const validDir=dir=>/^release-[a-zA-Z0-9]{6}$/.test(dir)
if(existsSync(pointer)){
  const dir=readFileSync(pointer,'utf8').trim()
  if(validDir(dir)) {
    try {
      const target=join(data,dir)
      const {version}=JSON.parse(readFileSync(join(target,'package.json')))
      if(newer(version,base.version)) active=target
    } catch { console.warn('Using built-in version') }
  }
}
// 子进程监听成功才写入活动版本。失败则重新启动上一版，部署目录始终只读。
function launch(target,previous=home) {
  let next,ready=false
  const app=fork(join(target,'server/index.mjs'),[],{
    cwd:target,env:{...process.env,DATA_DIR:data,BASE_DIR:home},stdio:['ignore','inherit','inherit','ipc']
  })
  child=app
  const timer=setTimeout(()=>app.kill('SIGKILL'),20000)
  app.on('message',msg=>{
    if(msg==='ready'){
      clearTimeout(timer)
      ready=true
      active=target
      if(target!==home || existsSync(pointer)) atomicWrite(pointer,target===home?'':basename(target))
    } else if(msg.type==='restart' && ready){
      next=msg.dir && validDir(msg.dir)?join(data,msg.dir):active
      app.send('drain')
    }
  })
  app.on('exit',code=>{
    clearTimeout(timer)
    if(stopping) return
    if(next) return launch(next,active)
    if(!ready && target!==previous){
      console.error('Update failed to start. Reverting.')
      return launch(previous)
    }
    process.exitCode=code||1
  })
}
for(const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>{
  stopping=true
  child?.kill('SIGTERM')
})
launch(active)
