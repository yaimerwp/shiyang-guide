import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { areas, categories, guide, rank, enrich, normalize, levels, frequencies, flags, diversify, modes, isDrink, categoryCounts, passesFilters } from '../public/model.js'
import { stringTable } from '../public/i18n.js'
import { tips, packageGuide } from '../public/guide.js'
import { shelves } from '../public/model.js'
import { recipes, pantry, portions } from '../public/recipes.js'
const rows=JSON.parse(readFileSync('dist/foods.json')).rows.map(r=>enrich(r))
const find=name=>rows.find(r=>r.name[0]===name)
test('All records have distinct, stable names in three languages and valid illustrations',()=>{
  assert.ok(rows.length>=1400)
  assert.ok(rows.filter(isDrink).length>=300)
  assert.equal(new Set(rows.map(r=>r.id)).size,rows.length)
  for (let i=0;i<3;i++) assert.equal(new Set(rows.map(r=>r.name[i])).size,rows.length)
  const photos=new Set(rows.map(r=>r.photo))
  assert.equal(photos.size,350)
  for (const photo of photos) {
    const img=readFileSync('dist/photos/'+photo+'.webp')
    assert.equal(img.toString('ascii',8,12),'WEBP')
  }
  assert.equal(new Set(diversify(rows).slice(0,photos.size).map(r=>r.photo)).size,photos.size)
  for(const id in recipes) assert.ok(rows.some(r=>r.id===id))
})
test('Every locale covers all data-driven strings and tip templates',()=>{
  const compact=['any',...levels,'limitD'].map(level=>'short_'+level)
  for (const key of [...areas,...categories,...flags,...frequencies,...levels,...compact,'language',...Object.keys(modes),...Object.keys(modes).map(k=>'short_'+k)]) assert.ok(stringTable[key],key)
  for (const [key,values] of Object.entries(stringTable)) {
    assert.equal(values.length,3,key)
    assert.ok(values.every(v=>v.trim()),key)
  }
  for (const r of rows) for(const mode of Object.keys(modes)){
    const g=guide(r,mode)
    assert.ok(frequencies.includes(g.freq) && levels.includes(g.level))
    for(const line of tips(r,g,mode)) assert.equal(line.split('|').length,3)
  }
})
test('Recipes link to the catalog with localized steps and scalable ingredients',()=>{
  assert.equal(Object.keys(recipes).length,25)
  assert.deepEqual(portions(recipes[find('排骨汤').id][2],2).at(-1),['water',800,'ml'])
  for(const [id,[minutes,meal,items,steps]] of Object.entries(recipes)){
    assert.ok(rows.some(r=>r.id===id) && minutes>0 && stringTable[meal])
    assert.ok(steps.length>=3)
    for(const line of steps) assert.ok(line.split('|').length===3 && line.split('|').every(Boolean))
    for(const [key,n] of portions(items,3)) {
      assert.equal(pantry[key].split('|').length,3)
      assert.equal(n,items[key]*3)
    }
  }
})
test('Sidebar counts follow visibility, overlapping groups and saved items',()=>{
  const soup=find('排骨汤'), milk=find('纯牛奶')
  const sample=[soup,milk,{...find('珍珠奶茶'),hidden:true}]
  const keys=['all','soup','asia','milk','drinks']
  const ids=sample.slice(1).map(r=>r.id)
  assert.deepEqual(categoryCounts(sample,keys,ids,false,[]),{all:2,soup:1,asia:1,milk:1,drinks:1,favorites:1})
  assert.deepEqual(categoryCounts(sample,keys,ids,true,[]),{all:2,soup:0,asia:0,milk:1,drinks:1,favorites:1})
  assert.equal(categoryCounts(sample,keys,ids,false,['dairy']).drinks,0)
})
test('Filter preview combines the level, draft preference, tags and cuisine',()=>{
  const milk=find('纯牛奶')
  const f={cat:'drinks',type:'milk',area:milk.region,level:'regular',except:[]}
  assert.ok(passesFilters(milk,f,'general',[]))
  assert.ok(!passesFilters(milk,f,'lactose',[]))
  assert.ok(!passesFilters(milk,f,'general',[milk.id]))
  assert.ok(!passesFilters(milk,{...f,except:['dairy']},'general',[]))
  assert.ok(!passesFilters(milk,{...f,area:'sc'},'general',[]))
})
test('Groceries have localized labels, brand aliases, serving references and matching filters',()=>{
  const market=rows.filter(r=>r.shelf)
  assert.equal(market.length,325)
  assert.equal(market.filter(isDrink).length,158)
  for(const key of shelves) assert.ok(stringTable[key] && market.some(r=>r.shelf===key))
  const f={cat:'drinks',level:'any',shelf:'packed',except:[]}
  const latte=find('雀巢咖啡丝滑拿铁')
  for(const term of ['雀巢拿铁','雀巢咖啡','Nescafe latte','ネスカフェ']) assert.ok(rank(latte,normalize(term))<10)
  assert.ok(passesFilters(latte,f,'general',[]))
  assert.ok(!passesFilters(find('拿铁咖啡'),f,'general',[]))
  assert.ok(!passesFilters(latte,{...f,except:['caffeine']},'general',[]))
  assert.equal(packageGuide(latte)[0],'sugars')
  assert.equal(packageGuide(find('乐事原味薯片'))[0],'sodium')
  assert.equal(packageGuide(find('东鹏特饮'))[0],'caffeine')
  assert.equal(find('可口可乐零度无糖').tags.includes('sugar'),false)
  assert.ok(find('可口可乐原味').tags.includes('sugar'))
})
test('Names, aliases and normalized accents are searchable',()=>{
  for(const [name,q] of [['珍珠奶茶','boba'],['清蒸鲈鱼','スズキ'],['拿铁咖啡','caffe latte'],['清炒时蔬','青菜'],['白粥','おかゆ']]) assert.ok(rank(find(name),normalize(q))<10)
  assert.ok(rank(find('纯牛奶'),'牛奶')<rank(find('牛奶饼干'),'牛奶'))
  assert.equal(rank(find('水煮蛋'),'鸡蛋'),0)
})
test('Personal preferences and mandatory exclusions take priority',()=>{
  for(const r of rows) {
    const blocked=guide(r,'general',[r.id])
    assert.equal(blocked.level,'avoid')
    assert.equal(blocked.portion,0)
    assert.equal(blocked.freq,'none')
    if(r.tags.includes('raw')||r.cat==='alcohol') assert.equal(guide({...r,level:'regular',freq:'daily'}).portion,0)
  }
  assert.equal(guide(find('珍珠奶茶')).freq,'week')
  assert.equal(guide(find('番茄炒蛋'),'reflux').level,'limit')
  assert.equal(guide(find('无乳糖牛奶'),'lactose').level,'regular')
  assert.equal(guide(find('纯牛奶'),'lactose').level,'limit')
  assert.equal(guide(find('无糖气泡水'),'bloat').level,'limit')
})
