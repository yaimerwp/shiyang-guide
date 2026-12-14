import { areas, categories, drinkTypes, shelves, snackShelves, china, foreign, flags, frequencies, modes, levels, guide, normalize, enrich, categoryCounts, passesFilters, rank, diversify } from './model.js'
import { labels, langs, translate } from './i18n.js'
import { sources, reading, tips, packageGuide } from './guide.js'
import { recipes, pantry, portions } from './recipes.js'
import { isoDate, moveMonth, monthGrid } from './calendar.js'

const $ = selector => document.querySelector(selector)
const main = $('#content'), modal = $('dialog')
const safe = value => String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon = (name, size=20) => `<svg aria-hidden="true" class="icon" width="${size}" height="${size}"><use href="/icons.svg#${name}"/></svg>`
const localDay=(date=new Date())=>isoDate(date)
function shift(date, offset) {
  const d = new Date(date+'T12:00')
  d.setDate(d.getDate()+offset)
  return localDay(d)
}
const monday = day => shift(day,-((new Date(day+'T12:00').getDay()+6)%7))
const meals = ['breakfast','lunch','dinner','extra']
const icons = ['sunrise','sun','sunset','coffee']
const daily = ['07:00 morning','08:00 breakfast','12:00 lunch','15:30 extra','18:30 dinner','22:30 bed'].map(v=>{
  const [time,key] = v.split(' ')
  return {time,key}
})
const pref = {locale:0, favorites:[], blocked:[], planner:{}, events:daily, mode:'general', cooking:{}}
try {
  Object.assign(pref, JSON.parse(localStorage.getItem('shiyang-v1') || '{}'))
} catch { /* 隐私模式下仍可查询。 */ }
const t = key => translate(pref.locale,key)
const tr = str => str.split('|')[pref.locale]
const nameOf = r => r.name[pref.locale]
const info = r => guide(r,pref.mode,pref.blocked)
const byId = id => all.find(r=>r.id===id)
const byName = name => rows.find(r=>r.name[0]===name)
const nav = {browse:'book-open',book:'chef-hat',calendar:'calendar-days',routine:'clock'}
const sidebar = {all:-1,market:-2,grain:0,veg:1,fruit:4,meat:2,fish:3,bean:5,soup:6,milk:7,drinks:8,snack:9,sweet:10,asia:11,global:12}
const storePicks=['雀巢咖啡丝滑拿铁','乐事原味薯片','东方树叶茉莉花茶','奥利奥原味夹心饼干','可口可乐零度无糖','旺旺雪饼','伊利纯牛奶','康师傅红烧牛肉面','卫龙大面筋','星巴克星冰乐咖啡味（瓶装）','每日坚果（原味）','养乐多原味','旺仔牛奶（红罐）','三得利乌龙茶（无糖）','德芙丝滑牛奶巧克力','焦糖爆米花','三得利 BOSS 无糖黑咖啡','洽洽香瓜子','红牛维生素功能饮料','好丽友巧克力派','统一阿萨姆奶茶','三全猪肉白菜水饺（熟）','格力高百奇巧克力棒','宝矿力水特','糖水黄桃罐头','梦龙香草味冰淇淋']
const featured = ['南瓜小米粥','清蒸鲈鱼','番茄炒蛋','珍珠奶茶','蒸水蛋','西兰花','牛肉面','拿铁咖啡','香蕉','麻辣火锅','白切鸡','原味无糖酸奶','小笼包','日式太卷寿司','清炒时蔬','玛格丽特披萨','煎三文鱼','苹果','麻婆豆腐','燕麦粥','绿茶','宫保鸡丁','纯牛奶','虾仁炒饭','三文鱼握寿司','草莓','排骨汤','饺子','美式咖啡','橙汁','红烧肉']
const defaults = () => ({cat:'all',level:'any',q:'',area:'',type:'',shelf:'',except:[]})
let filters=defaults(), activeDay=localDay(), page='browse', menu='', draft=null
let savedOnly=false, recipeFilter='any', recipeQuery='', servingCount=1, activeRecipe=''
let raw=[], all=[], rows=[], result=[], loaded=0, session={}, version='', backend=false
let observer, toastTimer, dialogRestore, recipeOrigin, working=false
// 保留原生对话框的焦点管理，系统开启减弱动态效果时直接切换内容。
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
function reveal(el,from,duration=200) {
  if(!el || reducedMotion.matches) return
  el.animate([from,{transform:'none',opacity:1}],{duration,easing:'cubic-bezier(.2,.75,.22,1)'})
}
function announce(message) {
  $('#toast').textContent = message
  $('#toast').classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2300)
}
function persist() {
  try { localStorage.setItem('shiyang-v1', JSON.stringify(pref)) }
  catch { announce(t('storageFail')) }
}
async function api(path,body) {
  const res=await fetch('/api/'+path,{cache:'no-store', ...(body?{method:'POST',headers:{'Content-Type':'application/json','X-Shiyang':'1'},body:JSON.stringify(body)}:{})})
  if(!res.ok) throw Object.assign(Error(path),{status:res.status})
  return res.json()
}
function indexData() {
  const picks=new Map([...featured,...storePicks].map((name,i)=>[name,i]))
  const order=r=>picks.get(r.name[0])??100
  all = raw.map(row=>enrich(row,session.changes)).sort((a,b)=>order(a)-order(b))
  rows = all.filter(row=>!row.hidden)
}
async function init() {
  try {
    const [catalog,status]=await Promise.all([
      fetch('/foods.json').then(r=>r.json()),
      document.documentElement.hasAttribute('data-static')?null:api('status')
    ])
    raw=catalog.rows
    version=catalog.version
    backend=!!status?.changes
    session=status || {}
    indexData()
    render()
  } catch {
    main.innerHTML=`<section class="empty">${t('failed')}<button class="primary" data-act="retry">${t('retry')}</button></section>`
  }
}
function header() {
  document.documentElement.lang=langs[pref.locale]
  document.title=`${t('brand')} · ${t(page)}`
  const item = (act,k,i,active='')=>`<button data-act="${act}" data-id="${k}" class="${active}">${icon(i)}${t(k)}</button>`
  $('header').innerHTML=`<div class="bar wrap">
    <button class="brand" data-act="nav" data-id="browse"><img src="/mark.svg" alt="">${t('brand')}</button>
    <nav>${Object.entries(nav).map(([k,i])=>item('nav',k,i,k===page?'on':'')).join('')}</nav>
    <div class="account">
      <div class="popup language-popup"><button data-act="lang" aria-label="${labels[pref.locale]}" aria-expanded="${menu==='lang'}" class="lang">${icon('globe',19)}<span>${labels[pref.locale]}</span>${icon('chevron-down',15)}</button>
        ${menu==='lang'?`<div class="dropdown" aria-label="${t('language')}" role="group">${labels.map((l,i)=>`<button data-act="language" lang="${langs[i]}" aria-pressed="${pref.locale===i}" data-id="${i}">${l}${pref.locale===i?icon('check',16):''}</button>`).join('')}</div>`:''}
      </div>
      <div class="popup"><button data-act="user" aria-label="${t('account')}" aria-expanded="${menu==='user'}" class="user"><span>${icon(session.admin?'shield-check':'user-round',21)}</span>${icon('chevron-down',15)}</button>
        ${menu==='user'?`<div class="dropdown">
          <strong>${t(session.admin?'adminRole':'guest')}</strong>
          <button class="menu-language" data-act="lang">${icon('globe')}${t('language')}<span>${labels[pref.locale]}</span>${icon('chevron-right',16)}</button>
          ${item('filter','profile','sliders-horizontal')+item('excluded','excluded','circle-minus')+item('source','source','info')}
          ${backend?(session.admin?item('nav','admin','settings')+item('logout','logout','log-out'):item('login','login','lock-keyhole')):''}
        </div>`:''}
      </div>
    </div>
  </div>`
  $('#top').innerHTML=icon('chevron-up')
  $('#top').setAttribute('aria-label',t('top'))
}
function updateCounts() {
  const counts=categoryCounts(rows,Object.keys(sidebar),pref.favorites,savedOnly,filters.except)
  for(const el of main.querySelectorAll('aside [data-count]')) el.textContent=counts[el.dataset.count]
}
function render() {
  header()
  observer?.disconnect()
  if(page==='book') return cookbook()
  if(page==='calendar') return calendar()
  if(page==='routine') return routine()
  if(page==='admin' && session.admin) return admin()
  const fav=savedOnly
  main.className='wrap library'
  main.innerHTML=`<aside aria-label="${t('categories')}"><h2>${t('categories')}<button class="info" aria-label="${t('source')}" title="${t('source')}" data-act="source">${icon('info',17)}</button></h2>
    <button data-act="favorites" aria-pressed="${fav}" class="saved-filter ${fav?'on':''}">${icon('heart',21)}<span>${t('favorites')}</span><small data-count="favorites"></small></button>
    ${Object.entries(sidebar).map(([key,n])=>`<button data-act="cat" data-id="${key}" class="${filters.cat===key?'chosen':''}">${n<0?icon(key==='market'?'basket':'layout-grid',22):`<i class="foodicon pos${n}"></i>`}<span>${t(key)}</span><small data-count="${key}"></small></button>`).join('')}
  </aside><div class="catalog">
    <h1 class="sr-only">${t(fav?'favorites':'browse')}</h1>
    <form id="search" role="search">
      ${icon('search',21)}
      <input id="query" type="search" enterkeyhint="search" autocomplete="off" aria-label="${t(fav?'searchFav':'hint')}" placeholder="${t(fav?'searchFav':'title')}" value="${safe(filters.q)}" maxlength="100">
      <button type="button" data-act="clearQ" aria-label="${t('clear')}" ${filters.q?'':'hidden'}>${icon('x',16)}</button>
      <button class="primary">${t('search')}</button>
    </form>
    <div class="controls"></div>
    <div class="cards"></div>
    <footer></footer>
  </div>`
  controls()
  updateList()
  const current=$('aside .chosen')
  if(current.offsetTop+current.offsetHeight>$('aside').clientHeight) $('aside').scrollTop=current.offsetTop-80
}
function levelButton(level) {
  const isDrink=filters.cat==='drinks'||drinkTypes.includes(filters.cat)
  const key=level!=='any' && isDrink?level+'D':level
  const shortKey=level==='limit' && isDrink?'limitD':level
  const selected=filters.level===level
  return `<button class="${level} ${selected?'on':''}" data-act="level" data-id="${level}" aria-pressed="${selected}" aria-label="${t(key)}">${level==='any'?'':'<i></i>'}<span>${t(key)}</span><span class="compact">${t('short_'+shortKey)}</span></button>`
}
// 同一行承载品类、等级与其余筛选。长列表点开后用网格，避免横向滑动。
function quickGroup() {
  switch(filters.cat) {
    case 'global': return ['area','allRegions',foreign]
    case 'asia': return ['area','region',china]
    case 'drinks': return ['shelf','drinks',['packed','otherFoods',...drinkTypes]]
    case 'snack': return ['shelf','allSnacks',['packed','otherFoods',...snackShelves]]
    case 'market': return ['shelf','shelves',shelves]
    default: return ['area','region',areas]
  }
}
function controls() {
  updateCounts()
  const [field,title]=quickGroup()
  const grouped=['asia','global','drinks','snack','market'].includes(filters.cat)
  const chosen=filters[field] || (filters.cat==='drinks'?filters.type:'')
  const selected=[['mode',pref.mode==='general'?'':pref.mode],['type',filters.type],['area',filters.area],['shelf',filters.shelf],...filters.except.map(k=>['except',k])].filter(([key,k])=>k && !(grouped && key!=='except' && chosen===k))
  const count=selected.length
  const levelKey=filters.level==='any'?'allLevels':filters.level+(['drinks','milk'].includes(filters.cat)?'D':'')
  $('.controls').innerHTML=`<div class="browse-bar ${grouped?'grouped':''}">
    <div class="levels">${['any',...levels].map(levelButton).join('')}</div>
    <button class="region ${chosen?'filtered':''}" data-act="area" aria-haspopup="dialog"><span>${t(chosen||title)}</span>${icon('chevron-down',15)}</button>
    <button class="level-picker ${filters.level} ${filters.level==='any'?'':'filtered'}" data-act="levelPicker" aria-haspopup="dialog"><span>${t(levelKey)}</span>${icon('chevron-down',15)}</button>
    <button class="filter ${count?'filtered':''}" aria-label="${t('filters')}" data-act="filter">${icon('sliders-horizontal',17)}<span>${t('filters')}</span>${count?`<b>${count}</b>`:''}</button></div>
    ${count?`<div class="selected">${selected.map(([field,k])=>`<button data-act="removeFilter" data-id="${k}" data-key="${field}">${field==='except'?'− ':''}${t(k)}${icon('x',14)}</button>`).join('')}</div>`:''}`
}
function quickOptions(levelOnly=false) {
  const [field,title,keys]=levelOnly?['level','allLevels',levels]:quickGroup()
  const current=filters[field] || (filters.cat==='drinks'?filters.type:'')
  const list=[levelOnly?'any':'',...keys].map(k=>{
    const label=!k||k==='any'?title:levelOnly && ['drinks','milk'].includes(filters.cat)?k+'D':k
    return `<button data-act="quick" data-key="${field}" data-id="${k}" aria-pressed="${k===current}">${levelOnly&&k!=='any'?`<i class="${k}"></i>`:''}${t(label)}</button>`
  }).join('')
  show(t(levelOnly?'rating':title),`<div class="area-list ${levelOnly?'level-list':''}">${list}</div>`,'region-dialog')
}
function matches(row, query) {
  if (!query) return 0
  const score=rank(row,query)
  if (score<10) return score
  const words = [row.cat,row.region,...row.tags,...(row.shelf?['market','packed',row.shelf]:[])].map(k=>normalize(t(k)))
  return words.includes(query) ? 4 : 10
}
function filteredRows(criteria,mode) {
  const query=normalize(criteria.q)
  const saved=savedOnly?new Set(pref.favorites):null
  const buckets=[[],[],[],[],[]]
  for(const r of rows){
    if(saved && !saved.has(r.id)) continue
    if(!passesFilters(r,criteria,mode,pref.blocked)) continue
    const s=matches(r,query)
    if(s<10) buckets[s].push(r)
  }
  return buckets
}
function updateList() {
  observer?.disconnect()
  const groups=filteredRows(filters,pref.mode)
  // 选中零食或饮品时先混排常见商品和餐饮，避免货架食品沉到列表尾部。
  if(!filters.q && ['snack','drinks','milk'].includes(filters.cat)){
    const picks=new Set(storePicks)
    const first=groups[0].filter(r=>picks.has(r.name[0]))
    const rest=groups[0].filter(r=>!picks.has(r.name[0]))
    groups[0]=first.flatMap((r,i)=>[r,...rest.slice(i,i+1)]).concat(rest.slice(first.length))
  }
  result=groups.flatMap(diversify)
  loaded=0
  $('.cards').innerHTML=''
  if(!result.length){
    const noFav=savedOnly && !rows.some(r=>pref.favorites.includes(r.id))
    $('.cards').innerHTML=`<div class="empty">${icon(noFav?'heart':'search',38)}<h2>${t(noFav?'noFav':'empty')}</h2><button class="primary" data-act="${noFav?'home':'clear'}">${t(noFav?'home':'clear')}</button></div>`
  }
  $('footer').innerHTML=`<button class="subtle" data-act="more">${t('more')}</button><button class="footnote" data-act="source">${icon('info',15)} ${t('disclaimer')} · ${t('source')}</button>`
  observer=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting && loaded<result.length) appendCards()
  },{rootMargin:'280px'})
  appendCards()
  reveal($('.cards'),{opacity:.55,transform:'translateY(5px)'},175)
}
function badge(g) {
  return `<span class="badge ${g.level}">${icon({regular:'circle-check',moderate:'circle-minus',limit:'circle-alert',avoid:'circle-x'}[g.level],15)}${t(g.level+(g.drink?'D':''))}</span>`
}
const portion = g => `${g.portion} ${g.unit}`
function heart(row) {
  const liked=pref.favorites.includes(row.id)
  return `<button class="heart ${liked?'liked':''}" data-act="heart" aria-pressed="${liked}" aria-label="${t(liked?'delFav':'addFav')} ${safe(nameOf(row))}" data-id="${row.id}">${icon('heart',19)}</button>`
}
function card(row) {
  const g=info(row)
  const cook=recipes[row.name[0]]?`<button class="cook-shortcut" data-act="cook" data-id="${row.id}" aria-label="${t('recipeLink')} · ${safe(nameOf(row))}">${icon('chef-hat',16)}${t('cookNow')}</button>`:''
  return `<article><button class="detail" data-act="detail" data-id="${row.id}">
    <div class="shot"><img loading="lazy" src="/photos/${row.photo}.webp" alt="" width="295" height="192">${row.shelf?`<span class="pack-label">${icon('basket',14)}${t(row.shelf)}</span>`:''}</div>
    <div class="caption"><div class="pair"><h3>${safe(nameOf(row))}</h3>${badge(g)}</div>
    <div class="meta">${icon('clock',15)}${t(g.freq)}<i></i>${portion(g)}${pref.locale===0?' / 次':''}</div></div></button>${cook}${heart(row)}</article>`
}
function appendCards() {
  const more=$('[data-act="more"]')
  observer.unobserve(more)
  const part=result.slice(loaded,loaded+28)
  $('.cards').insertAdjacentHTML('beforeend',part.map(card).join(''))
  loaded+=part.length
  more.hidden=loaded>=result.length
  if(!more.hidden) observer.observe(more)
}
function close() {
  if(modal.open) modal.close()
  document.body.classList.remove('dialog-open')
}
function show(title,content,kind='') {
  const swap=modal.open
  if(!swap) dialogRestore=document.activeElement
  modal.className=kind
  modal.innerHTML=`<div class="modal-heading"><h2 id="modalTitle">${safe(title)}</h2><button class="square" data-act="close" aria-label="${t('close')}">${icon('x')}</button></div>${content}`
  document.body.classList.add('dialog-open')
  if(!modal.open) modal.showModal()
  else modal.querySelector('[data-act="close"]').focus({preventScroll:true})
  modal.scrollTop=0
  const sheet=kind && matchMedia('(max-width:760px)').matches
  if(swap) reveal(modal.children[1],{opacity:.25,transform:`translateX(${kind.includes('recipe-dialog')?14:-10}px)`})
  else reveal(modal,{opacity:.2,transform:sheet?'translateY(50px)':'translateY(8px) scale(.975)'},245)
}
modal.addEventListener('close',()=>{
  if(modal.open) return
  document.body.classList.remove('dialog-open')
  dialogRestore?.focus({preventScroll:true})
})
modal.addEventListener('click',e=>{
  const rect=modal.getBoundingClientRect()
  if(e.target===modal && (e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom)) close()
})
function options(keys,key,empty) {
  return (empty?`<option value="">${t(empty)}</option>`:'')+keys.map(k=>`<option value="${k}" ${key===k?'selected':''}>${t(k)}</option>`).join('')
}
const select = (name,list)=>`<div class="select"><select name="${name}">${list}</select>${icon('chevron-down',17)}</div>`
// 只有提交才改变筛选。细分类别与左栏同一层级时，同步高亮左栏。
function readFilters(form) {
  const values=new FormData(form)
  const next={...filters,area:values.get('area')||'',type:values.get('type')||'',shelf:values.get('shelf')||'',except:values.getAll('except')}
  if(next.cat==='snack') next.type=''
  else if(categories.includes(next.cat)){
    next.cat=next.type in sidebar?next.type:'all'
    if(next.cat!=='all') next.type=''
  }
  return {next,mode:values.get('mode')}
}
function previewFilters(form) {
  const {next,mode}=readFilters(form)
  const count=filteredRows(next,mode).reduce((n,group)=>n+group.length,0)
  form.querySelector('output').textContent=count
}
function filterDialog() {
  const regions=filters.cat==='asia'?china:filters.cat==='global'?foreign:areas
  const types=filters.cat==='drinks'?drinkTypes:['asia','global'].includes(filters.cat)?categories.filter(c=>!drinkTypes.includes(c)):categories
  const current=categories.includes(filters.cat)?filters.cat:filters.type
  const byShelf=['snack','drinks','market'].includes(filters.cat)
  const choices=filters.cat==='market'?shelves:['packed','otherFoods',...(filters.cat==='snack'?snackShelves:[])]
  const extra=byShelf?`<label>${t('shelves')}${select('shelf',options(choices,filters.shelf,'any'))}</label>`:`<label>${t('regionLabel')}${select('area',options(regions,filters.area,'region'))}</label>`
  const chips=(list,field,current,multiple=false)=>`<div class="chips ${field}">${list.map(k=>`<label><input type="${multiple?'checkbox':'radio'}" name="${field}" value="${k}" aria-label="${t(k)}" ${(multiple?current.includes(k):current===k)?'checked':''}><span>${t(multiple?k:'short_'+k)}</span></label>`).join('')}</div>`
  show(t('filters'),`<form id="filters" class="stack">
    <fieldset><legend>${t('profile')}</legend>${chips(Object.keys(modes),'mode',pref.mode)}</fieldset>
    <div class="two">${filters.cat==='snack'?'':`<label>${t('type')}${select('type',options(types,current,'any'))}</label>`}${extra}</div>
    <fieldset><legend>${t('omit')}</legend>${chips(flags,'except',filters.except,true)}</fieldset>
    <p class="muted">${t('filterSafety')}</p>
    <div class="actions fixed"><button type="button" class="subtle" data-act="reset">${icon('rotate-ccw',16)}${t('reset')}</button>
      <button class="primary">${t('apply')}<output aria-live="polite"></output></button></div>
    </form>`,'filter-dialog')
  previewFilters($('#filters'))
}
function calculator(g,row) {
  const nutrients=['sugars','sodium','caffeine','carbs','protein','fat','energy']
  const focus=row.shelf?packageGuide(row)[0]:'sugars'
  return `<section class="calculator" aria-label="${t('labelCalc')}">
    <div class="pair"><h3>${t('calcTitle')}</h3><output aria-live="polite">${t('total')} —</output></div>
    <div class="calc-fields ${row.shelf?'pack-fields':''}">
      <label>${t('nutrient')}${select('nutrient',options(nutrients,focus))}</label>
      ${row.shelf?`<label>${t('labelBase')}<span class="number"><input type="number" id="basis" inputmode="decimal" min="0.01" max="10000" step="any" value="100"><span>${g.unit}</span></span></label>`:''}
      <label>${row.shelf?t('perLabel'):t('per100')+' '+g.unit}<span class="number"><input type="number" inputmode="decimal" min="0" max="100000" step="any" id="per" placeholder="—"><span id="unit">${['caffeine','sodium'].includes(focus)?'mg':'g'}</span></span></label>
      <label>${t(row.shelf?'packSize':'volume')}<span class="number"><input type="number" inputmode="decimal" min="0.01" max="10000" step="any" value="${g.portion}" id="size"><span>${g.unit}</span></span></label>
    </div></section>`
}
function calculate() {
  const nutrient=$('[name="nutrient"]').value
  const unit={energy:'kcal',sodium:'mg',caffeine:'mg'}[nutrient]||'g'
  $('#unit').textContent=unit
  const n=$('#per'), s=$('#size'), basis=$('#basis')
  const valid=[n,s,basis].every(el=>!el || el.value && el.validity.valid)
  const sum=valid?n.valueAsNumber*s.valueAsNumber/(basis?.valueAsNumber??100):null
  $('.calculator output').textContent=t('total')+' '+(valid?(sum>0 && sum<.01?'<0.01':Number(sum.toFixed(2)))+' '+unit:'—')
}
function detail(row) {
  const g=info(row)
  const recipe=recipes[row.name[0]]
  const currentMonday=monday(localDay())
  const frequent=Object.entries(pref.planner).filter(([date])=>date>=currentMonday&&date<=shift(currentMonday,6)).flatMap(([,day])=>Object.values(day)).filter(m=>m.ids?.includes(row.id)).length
  const suggested=diversify(rows.filter(r=>r.id!==row.id && r.photo!==row.photo && (g.drink?drinkTypes.includes(r.cat):r.cat===row.cat) && info(r).level==='regular' && !filters.except.some(f=>r.tags.includes(f)))).slice(0,3)
  show(nameOf(row),`<div class="food-body">
    <div class="food-cover">
      <div class="local-photo"><img src="/photos/${row.photo}.webp" alt="${t('illustration')}">${heart(row)}<small>${t('illustration')}</small></div>
      ${recipe?`<button class="open-recipe" data-act="cook" data-id="${row.id}">${icon('chef-hat')}${t('recipeLink')}<span>${recipe[0]} ${t('cookTime')}</span>${icon('chevron-right',17)}</button>`:''}
    </div>
    <div class="food-info">
      <div class="pair">${badge(g)}<span class="muted">${row.shelf?t('market')+' · '+t(row.shelf):t(row.cat)+' · '+t(row.region)}</span></div>
      <div class="facts"><div>${t('frequency')}<b>${t(g.freq)}</b></div><div>${t('amount')}<b>${portion(g)}</b></div></div>
      ${frequent?`<p class="muted">${t('summary')} ${frequent} ${t('times')}</p>`:''}
      ${row.tags.length?`<div class="tags">${row.tags.map(k=>`<span class="${g.triggers.includes(k)?'warn':''}">${t(k)}</span>`).join('')}</div>`:''}
      <div class="suggestion"><h3>${t(row.shelf?'labelRead':g.drink?'howD':'how')}</h3>
      ${g.excluded?`<p>${t('blockNote')}</p>`:tips(row,g,pref.mode).map(line=>`<p>${tr(line)}</p>`).join('')}</div>
      ${g.portion?calculator(g,row):''}
    </div>
    ${suggested.length?`<div class="alternatives"><h3>${t('otherChoice')}</h3><div class="inline">${suggested.map(r=>`<button data-act="detail" data-id="${r.id}">${safe(nameOf(r))}</button>`).join('')}</div></div>`:''}
    <div class="food-footnote"><p class="muted">${row.shelf?t('packNote'):''}${t('advice')} ${t('safety')}</p><button class="link" data-act="source">${icon('info',16)}${t('source')}</button></div>
    </div><div class="actions fixed">
      <button data-act="block" data-id="${row.id}" class="subtle">${icon('circle-minus',18)}${t(g.excluded?'unblock':'block')}</button>
      ${g.level==='avoid'?'':`<button data-act="plan" data-id="${row.id}" class="primary">${icon('calendar-plus',18)}${t('plan')}</button>`}
    </div>`,'food-dialog')
}
function showSource() {
  show(t('source'),`<div class="reading">${reading.map(x=>`<p>${tr(x)}</p>`).join('')}<p>${t('safety')}</p>
    ${sources.map(([org,label,url])=>`<a target="_blank" rel="noreferrer" href="${url}">${org} · ${tr(label)} ${icon('external-link',15)}</a>`).join('')}</div>`)
}
// 日历以本地日期作为键，避免 UTC 跨日。个人记录不发往管理接口。
const mealData = (day,key) => pref.planner[day]?.[key] || {ids:[],note:'unsure'}
function setMeal(day,key,value) {
  pref.planner[day] ||= {}
  pref.planner[day][key]=value
  persist()
}
function selectDay(day) {
  const changed=day.slice(0,7)!==activeDay.slice(0,7)
  activeDay=day
  calendar()
  const selected=$('.dates .chosen')
  selected?.focus({preventScroll:true})
  if(changed) reveal($('.dates'),{transform:'translateY(7px)',opacity:.4})
  else reveal(selected,{transform:'scale(.93)'},165)
  reveal($('.day-plan'),{transform:'translateY(4px)',opacity:.55})
}
function calendar() {
  const cells=monthGrid(activeDay)
  const today=localDay(), current=cells.find(c=>c.key===activeDay)
  const locale=langs[pref.locale]
  const format=(date,fmt)=>new Intl.DateTimeFormat(locale,fmt).format(date)
  const title=format(current.date,{month:'long',year:'numeric'})
  const dayTitle=format(current.date,{month:'short',day:'numeric',weekday:'short'})
  const weekdays=cells.slice(0,7).map(c=>`<span>${format(c.date,{weekday:pref.locale===1?'short':'narrow'})}</span>`).join('')
  let planned=0
  const dates=cells.map(({key,date,outside,events})=>{
    const filled=meals.filter(m=>mealData(key,m).ids.length)
    if(!outside && filled.length) planned++
    const tag=events[0]
    const label=[format(date,{dateStyle:'full'}),...events.map(e=>tr(e.label)),...filled.map(t)].join(' · ')
    const tooFar=key<'1900-01-01' || key>'2100-12-31'
    return `<button data-act="day" data-id="${key}" class="${outside?'outside':''} ${tag?.tone||''} ${key===activeDay?'chosen':''}" aria-label="${label}" aria-pressed="${key===activeDay}" ${key===today?'aria-current="date"':''} ${tooFar?'disabled':''}>
      <b>${date.getDate()}</b>${tag?`<span>${tr(tag.label)}</span>`:''}
      <i class="meal-dots">${filled.map(m=>`<i class="${m}"></i>`).join('')}</i></button>`
  }).join('')
  const holidayList=cells.flatMap(c=>c.events.map(e=>`<button class="${e.tone}" data-act="day" data-id="${c.key}"><b>${c.date.getDate()}</b>${tr(e.label)}</button>`)).join('')
  const holidayFoods=current.events.map(e=>byName(e.food)).filter(r=>r && info(r).level!=='avoid')
  const mealCards=meals.map((key,i)=>{
    const meal=mealData(activeDay,key)
    const foods=meal.ids.map(byId).filter(Boolean)
    return `<section class="meal ${key}">
      <button class="meal-add" data-act="pick" data-id="${key}" aria-label="${t('addFood')} · ${t(key)}">
        <span>${icon(icons[i],19)}</span>${t(key)}<span>${icon('plus',18)}</span></button>
      ${foods.map(r=>`<div class="small-row">${mini(r)}<button class="square" aria-label="${t('delete')} · ${safe(nameOf(r))}" data-act="removeMeal" data-key="${key}" data-id="${r.id}">${icon('x',16)}</button></div>`).join('')}
      ${foods.length?`<div class="note"><label>${t('note')}${select(key,options(['unsure','ok','heartburn','gasNote'],meal.note))}</label></div>`:''}
    </section>`
  }).join('')
  main.className='wrap personal planner'
  main.innerHTML=`<div class="section-title"><h1>${t('calendar')}</h1><small>${t('personal')}</small></div>
    <div class="month-layout">
      <section class="month-card">
        <div class="period">
          <label class="month-select">${title}${icon('chevron-down',17)}<input type="month" id="pickMonth" aria-label="${t('pickMonth')}" value="${activeDay.slice(0,7)}" min="1900-01" max="2100-12"></label>
          <button data-act="move" data-id="-1" class="square" aria-label="${t('prev')}" ${activeDay.startsWith('1900-01')?'disabled':''}>${icon('chevron-left')}</button>
          <button data-act="day" data-id="${today}" class="today">${t('today')}</button>
          <button data-act="move" data-id="1" class="square" aria-label="${t('next')}" ${activeDay.startsWith('2100-12')?'disabled':''}>${icon('chevron-right')}</button>
        </div>
        <div class="weekdays">${weekdays}</div><div class="dates">${dates}</div>
        <div class="month-summary">${meals.map(m=>`<span class="${m}"><i></i>${t(m)}</span>`).join('')}
          <b>${t('monthPlan')} ${planned} ${pref.locale===1 && planned===1?'day':t('dayUnit')}</b></div>
        ${holidayList?`<div class="holidays">${holidayList}</div>`:''}
      </section>
      <section class="day-plan">
        <div class="pair"><h2 aria-live="polite">${dayTitle}</h2><button class="link" data-act="fill">${icon('chef-hat',17)}${t('makeDay')}</button></div>
        ${current.events.length?`<div class="festival ${current.events[0].tone}"><b>${current.events.map(e=>tr(e.label)).join(' · ')}</b>
          ${holidayFoods.map(r=>`<button data-act="detail" data-id="${r.id}">${t('festival')} · ${safe(nameOf(r))}${icon('chevron-right',15)}</button>`).join('')}</div>`:''}
        <div class="meals">${mealCards}</div>
      </section>
    </div><p class="muted">${t('advice')} ${t('safety')}</p>`
}
function mini(row,action='detail') {
  const g=info(row)
  return `<button data-act="${action}" data-id="${row.id}" class="mini"><img src="/photos/${row.photo}.webp" alt=""><span>${safe(nameOf(row))}<small>${row.hidden?t('hidden'):g.level==='avoid'?t('avoid'):portion(g)}</small></span></button>`
}
function plan(row) {
  if(!row || info(row).level==='avoid') return
  show(t('plan'),`<form class="stack" id="plan" data-id="${row.id}">${mini(row)}
    <label>${t('day')}<input type="date" name="day" required value="${activeDay}" min="1900-01-01" max="2100-12-31"></label>
      <label>${t('meal')}${select('meal',options(meals,draft||recipes[row.name[0]]?.[1]||'lunch'))}</label>
    <button class="primary">${t('save')}</button></form>`)
}
function addMeal(row,key,day) {
  if(!row || info(row).level==='avoid') return
  const data=mealData(day,key)
  const dupe=data.ids.includes(row.id)
  if(!dupe) setMeal(day,key,{...data,ids:[...data.ids,row.id]})
  activeDay=day
  close()
  if(page==='calendar') calendar()
  announce(t(dupe?'dupe':'pinned'))
}
function fillDay() {
  // 轮换包含主食、蛋白质和蔬菜的搭配，跳过空缺食材及自定义忌口。
  const sets = [
    ['南瓜小米粥 水煮蛋 香蕉','燕麦粥 纯牛奶 苹果','白馒头 蒸水蛋 纯牛奶','蒸红薯 无糖豆浆 水煮蛋'],
    ['白米饭 清蒸鲈鱼 清炒时蔬','杂粮饭 白切鸡 西兰花','白米饭 番茄炒蛋 嫩豆腐','糙米饭 鸡胸肉 蒸南瓜'],
    ['清汤面 蒸水蛋 菠菜','白米饭 清蒸鳕鱼 清炒时蔬','杂粮饭 鸡胸肉 小白菜','白米饭 嫩豆腐 胡萝卜'],
    ['香蕉','原味无糖酸奶','蓝莓','核桃仁']
  ]
  const allowed=r=>r && info(r).level==='regular' && !filters.except.some(f=>r.tags.includes(f))
  let added=false
  meals.forEach((key,i)=>{
    if(mealData(activeDay,key).ids.length) return
    const seed=Math.round(Date.parse(activeDay)/86400000)
    for(let n=0;n<4;n++) {
      const foods=sets[i][(Math.abs(seed)+n)%4].split(' ').map(byName)
      if(!foods.every(allowed)) continue
      setMeal(activeDay,key,{ids:foods.map(r=>r.id),note:'unsure'})
      added=true
      break
    }
  })
  calendar()
  announce(added?t('saved'):tr('没有合适的空白餐次|No eligible empty meal slots|追加できる空き枠がありません'))
}
function picker(key) {
  draft=key
  show(t('addFood')+' · '+t(key),`<input class="wide" aria-label="${t('search')}" id="find" placeholder="${t('hint')}" autocomplete="off"><div class="picker"></div>`)
  pickResults('')
  $('#find').focus()
}
function pickResults(value) {
  const q=normalize(value)
  const options=rows.filter(r=>matches(r,q)<10 && info(r).level!=='avoid' && !mealData(activeDay,draft).ids.includes(r.id) && !filters.except.some(k=>r.tags.includes(k)))
  options.sort((a,b)=>matches(a,q)-matches(b,q)||Number(pref.favorites.includes(b.id))-Number(pref.favorites.includes(a.id)))
  $('.picker').innerHTML=options.slice(0,36).map(r=>mini(r,'choose')).join('')||`<p>${t('empty')}</p>`
}
function routine() {
  main.className='wrap personal routine'
  main.innerHTML=`<div class="section-title"><div><h1>${t('routine')}</h1><p class="muted">${t('personal')}</p></div>
    <button class="primary" data-act="event">${icon('plus',17)}${t('addTime')}</button></div>
    <section class="timeline">${pref.events.map((e,i)=>`<div class="event"><time>${safe(e.time)}${e.end?' – '+safe(e.end):''}</time>
      <span>${icon(({morning:'sunrise',breakfast:'coffee',lunch:'sun',dinner:'sunset',extra:'apple',bed:'moon'})[e.key]||'clock')}</span>
      <b>${safe(e.text||t(e.key))}</b><button class="square" aria-label="${t('edit')}" data-act="event" data-id="${i}">${icon('pencil',18)}</button>
      <button class="square" aria-label="${t('delete')}" data-act="removeEvent" data-id="${i}">${icon('trash-2',18)}</button>
    </div>`).join('')||`<button class="empty-meal" data-act="event">${icon('plus')}${t('addTime')}</button>`}</section>`
}
function editEvent(id) {
  const e=pref.events[id]
  show(t(e?'edit':'addTime'),`<form class="stack" id="event" data-id="${id}">
    <label>${t('event')}<input name="text" maxlength="48" required value="${safe(e?.text|| (e?t(e.key):''))}"></label>
    <div class="two"><label>${t('start')}<input type="time" required name="time" value="${safe(e?.time)}"></label>
    <label>${t('end')}<input name="end" type="time" value="${safe(e?.end)}"></label></div>
    <button class="primary">${t('save')}</button></form>`)
}
function login() {
  show(t('login'),`<form id="login" class="stack"><label>${t('password')}<input type="password" name="password" required maxlength="256" autocomplete="current-password"></label>
    <p class="muted">${tr('首次启动后在服务器数据目录查看 initial-admin.txt，或使用部署时指定的管理密码。|See initial-admin.txt in the server data folder or use the configured password.|サーバーのデータフォルダー内の initial-admin.txt または設定済みのパスワードを使用してください。')}</p>
    <p role="alert"></p><button class="primary">${t('sign')}</button></form>`)
}
function admin() {
  main.className='wrap personal'
  main.innerHTML=`<div class="section-title"><h1>${t('admin')}</h1><button class="subtle" data-act="logout">${icon('log-out',17)}${t('logout')}</button></div>
    <section class="settings"><h2>${t('maintenance')} <small>v${safe(version)}</small></h2>
    <div class="inline"><button data-act="check">${icon('refresh-cw',17)}${t('checkUpdate')}</button><button data-act="restart">${icon('power',17)}${t('restart')}</button><span id="update" role="status"></span></div></section>
    <section class="settings"><h2>${t('manage')} <small>${rows.length} / ${all.length}</small></h2>
    <input id="manage" class="wide" placeholder="${t('hint')}" aria-label="${t('search')}">
    <div id="managed"></div></section>`
  manage('')
}
function manage(value) {
  const q=normalize(value)
  const match=all.filter(r=>matches(r,q)<10).sort((a,b)=>matches(a,q)-matches(b,q)||Number(!!session.changes[b.id])-Number(!!session.changes[a.id]))
  $('#managed').innerHTML=match.slice(0,50).map(r=>`<div class="small-row">${mini(r,'editRow')}${badge(info(r))}<button class="square" data-act="editRow" data-id="${r.id}" aria-label="${t('edit')}">${icon('pencil',17)}</button></div>`).join('')||t('empty')
}
function editRow(row) {
  const o=session.changes[row.id]||{}
  const protectedFood=row.tags.includes('raw') || row.cat==='alcohol'
  show(nameOf(row),`<form id="change" data-id="${row.id}" class="stack">
    ${protectedFood?'':`<label>${t('amount')} (${info(row).unit})<input type="number" name="amount" min="1" max="2000" required value="${parseInt(row.amount,10)}"></label>
    <label>${t('rating')}${select('level',options(levels,o.level,'default'))}</label>
    <label>${t('frequency')}${select('freq',options(frequencies.filter(k=>k!=='none'),o.freq,'default'))}</label>`}
    ${recipes[row.name[0]]?`<label>${t('videoLink')}<input type="url" placeholder="https://" pattern="https://.+" maxlength="500" name="video" value="${safe(o.video)}"></label>`:''}
    <label class="checkbox"><input type="checkbox" name="hidden" ${row.hidden?'checked':''}>${t('hide')}</label>
    <div class="actions"><button type="button" data-act="recover" data-id="${row.id}" class="subtle">${t('recover')}</button><button class="primary">${t('save')}</button></div></form>`)
}
async function modify(id,data) {
  const query=$('#manage').value
  session=await api('change',{id,...data})
  indexData()
  close()
  admin()
  $('#manage').value=query
  manage(query)
  announce(t('saved'))
}
async function restart(action) {
  if(!confirm(t('confirmRestart'))) return
  const before=session.instance
  $('#update').textContent=t('busy')
  await api(action,{})
  $('#update').textContent=t('restarting')
  for(let i=0;i<35;i++){
    await new Promise(r=>setTimeout(r,1000))
    try {
      const next=await api('status')
      if(next.instance!==before) return location.reload()
    } catch { /* 等待应用重新监听端口 */ }
  }
  throw Error('restart')
}
function navigate(target) {
  close()
  page=target
  filters=defaults()
  savedOnly=false
  recipeFilter='any'
  recipeQuery=''
  draft=null
  render()
  window.scrollTo(0,0)
}
function refreshResults() {
  if(!$('.controls')) return render()
  controls()
  updateList()
}
function changeQuery(value) {
  filters.q=value
  $('#query').value=value
  $('[data-act="clearQ"]').hidden=!value
  updateList()
}
function toggle(list,id) {
  const idx=list.indexOf(id)
  if(idx===-1) list.push(id)
  else list.splice(idx,1)
  persist()
  return idx===-1
}
async function act(button) {
  const {act:a,id='',key}=button.dataset
  const row=byId(id)
  if(a==='user'||a==='lang') {
    menu=menu===a?'':a
    header()
    if(menu==='lang') $('.language-popup [aria-pressed="true"]')?.focus({preventScroll:true})
    return
  }
  if(menu){ menu=''; header() }
  switch(a) {
    case 'retry': return init()
    case 'nav': return navigate(id)
    case 'favorites':
      savedOnly=!savedOnly
      filters=defaults()
      window.scrollTo(0,0)
      return render()
    case 'bookFilter': recipeFilter=id; return updateRecipes()
    case 'bookReset': recipeFilter='any'; recipeQuery=''; return cookbook()
    case 'cook':
      // 从详情进入做法时保留换算输入和阅读位置；从卡片直达时不创建返回记录。
      recipeOrigin=button.closest('.food-cover')?{scroll:modal.scrollTop,calc:$('.calculator')}:null
      return openRecipe(row)
    case 'backFood':
      detail(row)
      if(recipeOrigin?.calc) $('.calculator')?.replaceWith(recipeOrigin.calc)
      modal.scrollTop=recipeOrigin?.scroll||0
      $('.food-cover .open-recipe')?.focus({preventScroll:true})
      recipeOrigin=null
      return
    case 'portion': {
      servingCount=Math.min(8,Math.max(1,servingCount+Number(id)))
      return updateIngredients()
    }
    case 'step': {
      pref.cooking[id] ||= []
      toggle(pref.cooking[id],Number(key))
      updateSteps()
      return $('#steps').children[Number(key)].focus({preventScroll:true})
    }
    case 'restartSteps': pref.cooking[id]=[]; persist(); return updateSteps()
    case 'home': return navigate('browse')
    case 'language': pref.locale=Number(id); persist(); return render()
    case 'top': return window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'})
    case 'clear': filters=defaults(); return render()
    case 'clearQ': changeQuery(''); return $('#query').focus()
    case 'cat':
      if(id==='all' && savedOnly){savedOnly=false; filters=defaults(); return render()}
      filters={...defaults(),cat:id,except:filters.except}
      $('aside .chosen')?.classList.remove('chosen')
      button.classList.add('chosen')
      $('#query').value=''
      $('[data-act="clearQ"]').hidden=true
      window.scrollTo(0,0)
      return refreshResults()
    case 'level': filters.level=id; return refreshResults()
    case 'filter': return filterDialog()
    case 'area': return quickOptions()
    case 'levelPicker': return quickOptions(true)
    case 'quick':
      if(key==='shelf'){
        filters.shelf=drinkTypes.includes(id)?'':id
        if(filters.cat==='drinks' || filters.cat==='market') filters.type=drinkTypes.includes(id)?id:''
      }else filters[key]=id
      close()
      return refreshResults()
    case 'removeFilter':
      if(key==='mode'){pref.mode='general';persist()}
      if(key==='type') filters.type=''
      if(key==='area') filters.area=''
      if(key==='shelf') filters.shelf=''
      if(key==='except') filters.except=filters.except.filter(k=>k!==id)
      return refreshResults()
    case 'reset':
      pref.mode='general'
      persist()
      filters={...defaults(),q:filters.q,cat:filters.cat,level:filters.level}
      close()
      return page==='browse'?refreshResults():navigate('browse')
    case 'more': return appendCards()
    case 'heart': {
      const liked=toggle(pref.favorites,id)
      for(const el of document.querySelectorAll(`.heart[data-id="${id}"]`)){
        el.setAttribute('aria-pressed',liked)
        el.setAttribute('aria-label',t(liked?'delFav':'addFav')+' '+nameOf(row))
        el.classList.toggle('liked',liked)
        if(liked) reveal(el.firstElementChild,{transform:'scale(.6)'},230)
      }
      if(page==='browse') updateCounts()
      if(page==='browse' && savedOnly) updateList()
      if(page==='book' && recipeFilter==='favorites') updateRecipes()
      if(!modal.open) announce(t(liked?'added':'removed'))
      break
    }
    case 'block':
      toggle(pref.blocked,id)
      detail(row)
      return render()
    case 'excluded': return show(t('excluded'),pref.blocked.map(byId).filter(Boolean).map(r=>mini(r)).join('')||`<p>${t('empty')}</p>`)
    case 'detail': return detail(row)
    case 'close': return close()
    case 'source': return showSource()
    case 'plan': return plan(row)
    case 'day': return selectDay(id)
    case 'move': return selectDay(moveMonth(activeDay,Number(id)))
    case 'pick': return picker(id)
    case 'choose': return addMeal(row,draft,activeDay)
    case 'fill': return fillDay()
    case 'removeMeal': {
      const current=mealData(activeDay,key)
      current.ids=current.ids.filter(v=>v!==id)
      if(!current.ids.length) current.note='unsure'
      setMeal(activeDay,key,current)
      return calendar()
    }
    case 'event': return editEvent(id)
    case 'removeEvent':
      if(confirm(t('confirm'))) {pref.events.splice(Number(id),1);persist();routine()}
      break
    case 'login': return login()
    case 'logout': session=await api('logout',{}); indexData(); return navigate('browse')
    case 'editRow': return editRow(row)
    case 'recover': return modify(id,{reset:true})
    case 'check': {
      $('#update').textContent=t('busy')
      const {next}=await api('check',{})
      $('#update').innerHTML=next?`<button class="primary" data-act="upgrade">${t('upgrade')} v${safe(next)}</button>`:t('latest')
      break
    }
    case 'upgrade': case 'restart': return restart(a)
  }
}
async function submit(form) {
  const values=new FormData(form)
  const data=Object.fromEntries(values)
  const id=form.dataset.id
  switch(form.id) {
    case 'search':
      changeQuery($('#query').value.trim())
      $('#query').blur()
      window.scrollTo(0,0)
      break
    case 'filters': {
      const {next,mode}=readFilters(form)
      const same=page==='browse' && next.cat===filters.cat
      pref.mode=mode
      filters=next
      persist()
      close()
      page='browse'
      window.scrollTo(0,0)
      return same?refreshResults():render()
    }
    case 'plan': return addMeal(byId(id),data.meal,data.day)
    case 'event': {
      const e=pref.events[id]
      if(!data.text.trim()) return form.elements.text.focus()
      if(e?.key && t(e.key)===data.text){data.key=e.key;delete data.text}
      if(e) pref.events[id]=data
      else pref.events.push(data)
      pref.events.sort((a,b)=>a.time.localeCompare(b.time))
      persist()
      close()
      return routine()
    }
    case 'login':
      try {
        session=await api('login',data)
        indexData()
        navigate('admin')
      } catch {
        $('#login [role="alert"]').textContent=t('invalid')
      }
      break
    case 'change': return modify(id,{...data,hidden:values.has('hidden')})
  }
}
async function run(task,button) {
  if(working) return
  working=true
  if(button) button.setAttribute('aria-busy','true')
  try {await task()} catch(err) {
    if(err.status===401 && session.admin) { session.admin=false; navigate('browse'); login() }
    else if(modal.open) modal.insertAdjacentHTML('beforeend',`<p role="alert">${t('failed')}</p>`)
    else if($('#update')) $('#update').textContent=t('failed')
    else announce(t('failed'))
  } finally {working=false;button?.removeAttribute('aria-busy')}
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-act]')
  if(button) run(()=>act(button),button)
  else if(menu) {menu='';header()}
})
document.addEventListener('input',e=>{
  const target=e.target
  if(target.id==='query' && !e.isComposing) changeQuery(target.value)
  if(target.id==='find') pickResults(target.value)
  if(target.id==='manage') manage(target.value)
  if(target.id==='recipeQuery') {recipeQuery=target.value; updateRecipes()}
  if(target.closest('.calculator')){
    if(target.name==='nutrient') $('#per').value=''
    calculate()
  }
})
document.addEventListener('compositionend',e=>{
  if(e.target.id==='query') changeQuery(e.target.value)
})
document.addEventListener('change',e=>{
  if(e.target.id==='pickMonth' && e.target.value && e.target.validity.valid) return selectDay(e.target.value+'-01')
  if(e.target.form?.id==='filters') previewFilters(e.target.form)
  if(e.target.closest('.note')){
    const key=e.target.name
    setMeal(activeDay,key,{...mealData(activeDay,key),note:e.target.value})
    announce(t('saved'))
  }
})
document.addEventListener('submit',e=>{
  e.preventDefault()
  run(()=>submit(e.target),e.submitter)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu){menu='';header()}
})
document.addEventListener('scroll',()=>{$('#top').hidden=scrollY<480},{passive:true})
init()
// 菜谱与百科共用条目标识和收藏。烹饪进度仅保存在此浏览器。
function cookbook() {
  main.className='wrap cookbook'
  main.innerHTML=`<section class="book-head"><h1>${t('recipeTitle')}</h1>
    <div class="recipe-search">${icon('search',20)}<input id="recipeQuery" type="search" autocomplete="off" maxlength="100" aria-label="${t('recipeSearch')}" placeholder="${t('recipeSearch')}" value="${safe(recipeQuery)}"></div>
    </section><div class="recipe-filters"></div><div class="cards recipe-cards"></div>`
  updateRecipes()
}
function updateRecipes() {
  $('.recipe-filters').innerHTML=['any', ...meals,'quick','favorites'].map(key=>
    `<button data-act="bookFilter" data-id="${key}" aria-pressed="${recipeFilter===key}">${key==='favorites'?icon('heart',17):''}${t(key)}</button>`).join('')
  const query=normalize(recipeQuery)
  const cards=[]
  for(const [name,[minutes,meal,items,steps]] of Object.entries(recipes)) {
    const row=byName(name)
    if(!row) continue
    if(recipeFilter==='quick' && minutes>15) continue
    if(recipeFilter==='favorites' && !pref.favorites.includes(row.id)) continue
    if(meals.includes(recipeFilter) && recipeFilter!==meal) continue
    if(query && matches(row,query)===10 && !Object.keys(items).some(k=>normalize(pantry[k]).includes(query))) continue
    const complete=pref.cooking[row.id]?.length||0
    const progress=complete?`<span class="progress-label">${icon('circle-check',15)} ${complete}/${steps.length}</span>`:''
    cards.push(`<article><button class="detail" data-act="cook" data-id="${row.id}">
      <div class="shot"><img loading="lazy" src="/photos/${row.photo}.webp" alt="">${progress}</div>
      <div class="caption"><div class="pair"><h3>${safe(nameOf(row))}</h3>${badge(info(row))}</div>
      <div class="meta">${icon('clock',16)}${minutes} ${t('cookTime')}<i></i>${t(meal)}</div></div>
      </button>${heart(row)}</article>`)
  }
  $('.recipe-cards').innerHTML=cards.join('')||`<div class="empty">${icon('chef-hat',38)}<h2>${t('noRecipe')}</h2><button class="primary" data-act="bookReset">${t('clear')}</button></div>`
}
function openRecipe(row) {
  const [minutes,meal]=recipes[row.name[0]]
  if(activeRecipe!==row.id) servingCount=1
  activeRecipe=row.id
  const g=info(row)
  const video=row.video && row.video.startsWith('https://')?`<a class="open-recipe" href="${safe(row.video)}" target="_blank" rel="noopener noreferrer">${icon('external-link',17)}${t('tutorial')}</a>`:''
  show(nameOf(row),`<div class="recipe-body">
    <div class="recipe-side">
      <div class="local-photo"><img src="/photos/${row.photo}.webp" alt="${t('illustration')}">${heart(row)}<small>${t('illustration')}</small></div>
      <div class="pair"><div class="meta">${icon('clock',17)}${minutes} ${t('cookTime')}<i></i>${t(meal)}</div>${badge(g)}</div>
      ${video}
      <p class="muted">${t('recipeNote')}</p>
    </div>
    <div class="directions">
      <div class="pair"><h3>${t('ingredients')}</h3>
        <div class="stepper"><button data-act="portion" data-id="-1" aria-label="${t('less')}">${icon('minus',17)}</button>
        <output id="servings"></output><button data-act="portion" data-id="1" aria-label="${t('plus')}">${icon('plus',17)}</button></div>
      </div>
      <div id="ingredients"></div>
      <div class="pair"><h3>${t('steps')} <small id="progress"></small></h3>
        <button class="link" data-act="restartSteps" data-id="${row.id}">${icon('rotate-ccw',15)}${t('reset')}</button>
      </div>
      <div id="steps"></div><p class="muted">${t(g.excluded?'blockNote':'safety')}</p>
    </div>
    </div><div class="actions fixed"><button data-act="${recipeOrigin?'backFood':'detail'}" data-id="${row.id}" class="subtle">${icon(recipeOrigin?'chevron-left':'book-open',18)}${t(recipeOrigin?'backFood':'browse')}</button>
    ${g.level==='avoid'?'':`<button data-act="plan" data-id="${row.id}" class="primary">${icon('calendar-plus',18)}${t('plan')}</button>`}</div>`,'food-dialog recipe-dialog')
  updateIngredients()
  updateSteps()
}
function updateIngredients() {
  const items=recipes[byId(activeRecipe).name[0]][2]
  const suffix=pref.locale===1 && servingCount===1?'serving':t('serves')
  $('#servings').textContent=servingCount+' '+suffix
  $('[data-act="portion"][data-id="-1"]').disabled=servingCount===1
  $('[data-act="portion"][data-id="1"]').disabled=servingCount===8
  $('#ingredients').innerHTML=portions(items,servingCount).map(([key,n,unit])=>
    `<div class="pair"><span>${tr(pantry[key])}</span><b>${n} ${unit==='piece'?(pref.locale===1 && n===1?'pc':t('piece')):unit}</b></div>`
  ).join('')
}
function updateSteps() {
  const steps=recipes[byId(activeRecipe).name[0]][3]
  const completed=pref.cooking[activeRecipe]||[]
  $('#progress').textContent=`${completed.length}/${steps.length}`
  $('#steps').innerHTML=steps.map((step,i)=>{
    const done=completed.includes(i)
    return `<button aria-pressed="${done}" data-act="step" data-key="${i}" data-id="${activeRecipe}"><b>${done?icon('check',17):i+1}</b><span>${safe(tr(step))}</span></button>`
  }).join('')
  // 仅刷新当前菜谱卡片的进度，避免勾选步骤时重建整个列表。
  const shot=main.querySelector(`.recipe-cards [data-id="${activeRecipe}"] .shot`)
  if(shot){
    shot.querySelector('.progress-label')?.remove()
    if(completed.length) shot.insertAdjacentHTML('beforeend',`<span class="progress-label">${icon('circle-check',15)} ${completed.length}/${steps.length}</span>`)
  }
}
