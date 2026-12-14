import { festivalDates } from './festival-dates.js'

// 仅标出节日当天，调休和放假安排依当地公告。节日同日时保留所有标签。
const traditional=[
  ['春节|Lunar New Year|春節','饺子'],
  ['元宵节|Lantern Festival|元宵節','黑芝麻汤圆'],
  ['清明节|Qingming|清明節','清炒时蔬'],
  ['端午节|Dragon Boat|端午節','鲜肉粽'],
  ['七夕|Qixi|七夕（旧暦）','草莓'],
  ['中秋节|Mid-Autumn|中秋節','莲蓉月饼'],
  ['重阳节|Double Ninth|重陽節','蒸南瓜'],
  ['冬至|Winter solstice|冬至','饺子']
]
const fixed=[
  [1,1,'元旦|New Year’s Day|元日','南瓜小米粥','new'],
  [2,14,'情人节|Valentine’s Day|バレンタイン','黑巧克力','west'],
  [5,1,'劳动节|May Day|メーデー','番茄炒蛋','new'],
  [10,1,'国庆节|China National Day|中国国慶節','清蒸鲈鱼','east'],
  [10,31,'万圣夜|Halloween|ハロウィン','南瓜小米粥','west'],
  [12,24,'平安夜|Christmas Eve|クリスマスイブ','苹果','west'],
  [12,25,'圣诞节|Christmas|クリスマス','法式香草烤鸡','west'],
  [12,31,'跨年夜|New Year’s Eve|大晦日','排骨汤','new']
]
const cache=new Map()
export function holidays(year){
  if(cache.has(year)) return cache.get(year)
  const events=new Map()
  function add(m,d,label,food,tone='east') {
    const key=isoDate(new Date(year,m-1,d))
    if(!events.has(key)) events.set(key,[])
    events.get(key).push({label,food,tone})
  }
  for(const entry of fixed) add(...entry)
  const dates=festivalDates[year-1900]?.split(' ')||[]
  dates.forEach((md,i)=>{
    const m=Number(md.slice(0,2)), d=Number(md.slice(2))
    add(m,d,...traditional[i])
    if(!i) add(m,d-1,'除夕|Lunar New Year’s Eve|春節の大晦日','猪肉白菜饺子')
  })
  // 公历复活节采用 Meeus/Jones/Butcher 算法。感恩节按美国的十一月第四个星期四。
  const a=year%19, b=Math.floor(year/100), c=year%100
  const f=Math.floor((b+8)/25), g=Math.floor((b-f+1)/3)
  const h=(19*a+b-Math.floor(b/4)-g+15)%30
  const l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7
  const k=h+l-7*Math.floor((a+11*h+22*l)/451)+114
  add(Math.floor(k/31),k%31+1,'复活节|Easter|復活祭','水煮蛋','west')
  add(11,22+(4-new Date(year,10,1).getDay()+7)%7,'感恩节（美）|US Thanksgiving|米国感謝祭','美式苹果派','west')
  cache.set(year,events)
  return events
}
// 用本地日期生成月格，避免跨时区时日历与记录错开。
export function isoDate(date) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-')
}
export function moveMonth(day,offset) {
  const [year,month,d]=day.split('-').map(Number)
  const last=new Date(year,month+offset,0)
  if(last.getFullYear()<1900 || last.getFullYear()>2100) return day
  last.setDate(Math.min(d,last.getDate()))
  return isoDate(last)
}
export function monthGrid(day) {
  const [year,month]=day.split('-').map(Number)
  const first=new Date(year,month-1,1)
  const offset=(first.getDay()+6)%7
  const count=new Date(year,month,0).getDate()
  return Array.from({length:Math.ceil((offset+count)/7)*7},(_,i)=>{
    const date=new Date(year,month-1,i-offset+1)
    const key=isoDate(date)
    const outside=date.getMonth()!==month-1
    const events=outside?[]:holidays(year).get(key)||[]
    return {key,date,outside,events}
  })
}
