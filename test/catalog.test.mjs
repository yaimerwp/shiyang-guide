import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { areas, categories, guide, rank, enrich, normalize, levels, frequencies, flags, diversify, modes, isDrink } from '../public/model.js'
import { stringTable } from '../public/i18n.js'
import { tips } from '../public/guide.js'
import { recipes, pantry, portions } from '../public/recipes.js'
const rows=JSON.parse(readFileSync('dist/foods.json')).rows.map(r=>enrich(r))
const find=name=>rows.find(r=>r.name[0]===name)
test('All records have distinct, stable names in three languages and valid illustrations',()=>{
  assert.ok(rows.length>=1400)
  assert.ok(rows.filter(isDrink).length>=300)
  assert.equal(new Set(rows.map(r=>r.id)).size,rows.length)
  for (let i=0;i<3;i++) assert.equal(new Set(rows.map(r=>r.name[i])).size,rows.length)
  const photos=new Set(rows.map(r=>r.photo))
  assert.equal(photos.size,300)
  for (const photo of photos) {
    const img=readFileSync('dist/photos/'+photo+'.webp')
    assert.equal(img.toString('ascii',8,12),'WEBP')
  }
  assert.equal(new Set(diversify(rows).slice(0,photos.size).map(r=>r.photo)).size,photos.size)
  for(const name in recipes) assert.ok(find(name))
})
test('Every locale covers all data-driven strings and tip templates',()=>{
  const compact=['any',...levels,'limitD'].map(level=>'short_'+level)
  for (const key of [...areas,...categories,...flags,...frequencies,...levels,...compact,'language',...Object.keys(modes)]) assert.ok(stringTable[key],key)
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
  assert.equal(Object.keys(recipes).length,24)
  for(const [name,[minutes,meal,items,steps]] of Object.entries(recipes)){
    assert.ok(find(name) && minutes>0 && stringTable[meal])
    assert.ok(steps.length>=3)
    for(const line of steps) assert.ok(line.split('|').length===3 && line.split('|').every(Boolean))
    for(const [key,n] of portions(items,3)) {
      assert.equal(pantry[key].split('|').length,3)
      assert.equal(n,items[key]*3)
    }
  }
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
