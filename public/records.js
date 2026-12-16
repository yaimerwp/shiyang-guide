// 保留旧存档键。比较上次读到的值和本次编辑，只合并发生变化的条目。
export const storageKey='shiyang-v1'
export const meals=['breakfast','lunch','dinner','extra']
const daily=['07:00 morning','08:00 breakfast','12:00 lunch','15:30 extra','18:30 dinner','22:30 bed'].map(v=>{
  const [time,key]=v.split(' ')
  return {time,key,id:key}
})
export const initial=()=>({locale:0,favorites:[],blocked:[],planner:{},events:structuredClone(daily),mode:'general',cooking:{},checked:{}})
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const record=x=>!!x && typeof x==='object' && !Array.isArray(x)
const validId=id=>typeof id==='string' && /^[a-f0-9]{14}$/.test(id)
const validTime=time=>typeof time==='string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time)
const validDate=d=>/^((19|20)\d\d|2100)-\d\d-\d\d$/.test(d) && new Date(d+'T12:00Z').toISOString().slice(0,10)===d
function requireValid(ok){
  if(!ok) throw Error('invalidRecord')
}
function list(values,check){
  requireValid(Array.isArray(values) && values.every(check) && new Set(values).size===values.length)
  return [...values]
}
// 白名单重建导入内容，保留暂时不在当前版本目录里的合法 ID。
export function decode(data,legacy=false){
  requireValid(record(data))
  const result=initial()
  const source=legacy?{...result,...data}:data
  const {locale,mode,events,planner,cooking,checked}=source
  requireValid([0,1,2].includes(locale) && ['general','reflux','bloat','lactose'].includes(mode))
  requireValid(Array.isArray(events) && record(planner) && record(cooking) && record(checked))
  result.locale=locale
  result.mode=mode
  for(const key of ['favorites','blocked']) result[key]=list(source[key],validId)
  result.events=events.map(({id,key,time,end,text},i)=>{
    if(legacy && id===undefined) id='legacy-'+i
    requireValid(typeof id==='string' && /^[a-zA-Z0-9-]{1,64}$/.test(id) && validTime(time) && (!end || validTime(end)))
    if(key!==undefined) requireValid(daily.some(e=>e.key===key))
    else requireValid(typeof text==='string' && text.trim() && text.length<=48)
    return {id,time,...(end?{end}:{}),...(key?{key}:{text})}
  })
  requireValid(new Set(result.events.map(e=>e.id)).size===events.length)
  for(const [day,slots] of Object.entries(planner)){
    requireValid(validDate(day) && record(slots))
    result.planner[day]={}
    for(const [slot,{ids,note}] of Object.entries(slots)){
      requireValid(meals.includes(slot) && ['unsure','ok','heartburn','gasNote'].includes(note))
      result.planner[day][slot]={ids:list(ids,validId),note}
    }
  }
  for(const [id,steps] of Object.entries(cooking)){
    requireValid(validId(id))
    result.cooking[id]=list(steps,n=>Number.isInteger(n) && n>=0 && n<100)
  }
  for(const [week,items] of Object.entries(checked)){
    requireValid(validDate(week))
    result.checked[week]=list(items,key=>typeof key==='string' && /^(food|item)-[a-zA-Z0-9]+$/.test(key))
  }
  return result
}
export function readRecords(){
  const data=localStorage.getItem(storageKey)
  return data===null?initial():decode(JSON.parse(data),true)
}
function entries(data){
  const map=new Map([['locale',data.locale],['mode',data.mode]])
  for(const field of ['favorites','blocked']) for(const id of data[field]) map.set(field+'/'+id,true)
  for(const event of data.events) map.set('events/'+event.id,event)
  for(const [day,slots] of Object.entries(data.planner)){
    for(const [slot,value] of Object.entries(slots)) map.set('planner/'+day+'/'+slot,value)
  }
  for(const field of ['cooking','checked']){
    for(const [id,values] of Object.entries(data[field])) for(const value of values) map.set(field+'/'+id+'/'+value,true)
  }
  return map
}
function conflict(){throw Error('recordConflict')}
export function mergeRecords(base,edited,current,restore=false){
  if(restore){
    if(!equal(base,current)) conflict()
    return decode(edited)
  }
  const before=entries(base), next=entries(edited), merged=entries(current)
  for(const key of new Set([...before.keys(),...next.keys()])){
    if(equal(before.get(key),next.get(key)) || equal(merged.get(key),next.get(key))) continue
    if(!equal(merged.get(key),before.get(key))) conflict()
    if(next.has(key)) merged.set(key,next.get(key))
    else merged.delete(key)
  }
  const out=initial()
  out.events=[]
  for(const [path,value] of merged){
    const [field,id,key]=path.split('/')
    if(!id) out[field]=value
    else if(field==='events') out.events.push(value)
    else if(field==='planner') (out.planner[id]??={})[key]=value
    else if(key) (out[field][id]??=[]).push(field==='cooking'?Number(key):key)
    else out[field].push(id)
  }
  out.events.sort((a,b)=>a.time.localeCompare(b.time))
  return decode(out)
}
// Web Locks 串行化同源标签页。局域网 HTTP 无 Web Locks 时借助同一读写事务排队。
async function exclusive(write){
  if(navigator.locks) return navigator.locks.request(storageKey,write)
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('shiyang-lock',1)
    open.onupgradeneeded=()=>open.result.createObjectStore('queue')
    open.onerror=()=>reject(open.error)
    open.onsuccess=()=>{
      const db=open.result
      const tx=db.transaction('queue','readwrite')
      tx.onabort=()=>reject(tx.error)
      tx.objectStore('queue').get(0).onsuccess=()=>{
        try{resolve(write())}catch(err){reject(err)}
      }
      db.close()
    }
  })
}
export function commit(base,edited,restore=false){
  return exclusive(()=>{
    const current=readRecords()
    const merged=mergeRecords(base,edited,current,restore)
    // 多餐填充或恢复也只做一次原子替换，配额不足时原存档保持不变。
    if(!equal(merged,current)) localStorage.setItem(storageKey,JSON.stringify(merged))
    return merged
  })
}
export function parseBackup(text){
  const file=JSON.parse(text)
  requireValid(file?.format==='shiyang-backup' && file.version===1)
  return decode(file.data)
}
