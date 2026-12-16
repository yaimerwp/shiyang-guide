import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {decode,initial,mergeRecords,parseBackup} from '../public/records.js'
import {shoppingList} from '../public/recipes.js'
const {rows}=JSON.parse(readFileSync('dist/foods.json'))
const food=name=>rows.find(r=>r.name[0]===name).id
const tea=food('珍珠奶茶'), porridge=food('南瓜小米粥')
const day='2026-12-16'
const meal=(...ids)=>({ids,note:'unsure'})
test('Legacy IDs and v1 records survive migration, including edited routine times',()=>{
  assert.equal(tea,'76bfc0638386e5')
  const base=decode({events:[{text:'A',time:'08:15',end:''}],favorites:[tea]},true)
  assert.equal(base.events[0].text,'A')
  const edited=structuredClone(base)
  edited.events[0].time='10:00'
  const current=structuredClone(base)
  current.favorites.push(porridge)
  const saved=mergeRecords(base,edited,current)
  assert.equal(saved.events[0].time,'10:00')
  assert.deepEqual(saved.favorites,[tea,porridge])
})
test('Independent edits merge by record and conflicting replacements fail closed',()=>{
  const base=initial(), a=initial(), b=initial()
  a.events[0].time='06:15'
  a.planner[day]={lunch:meal(porridge)}
  a.cooking[porridge]=[0]
  b.events[1].time='09:00'
  b.planner[day]={dinner:meal(tea)}
  b.cooking[porridge]=[1]
  b.favorites=[tea]
  const saved=mergeRecords(base,b,a)
  assert.deepEqual(saved.cooking[porridge],[0,1])
  assert.deepEqual(saved.events.slice(0,2).map(e=>e.time),['06:15','09:00'])
  assert.deepEqual(saved.planner[day],{lunch:meal(porridge),dinner:meal(tea)})
  assert.throws(()=>mergeRecords(base,b,a,true),/recordConflict/)
  b.planner[day].lunch=meal(tea)
  assert.throws(()=>mergeRecords(base,b,a),/recordConflict/)
  delete b.planner[day].lunch
  b.events.shift()
  assert.throws(()=>mergeRecords(base,b,a),/recordConflict/)
})
test('Backup validation rejects malformed dates, unsafe fields, bad enums or duplicate IDs',()=>{
  const source=initial()
  source.planner[day]={dinner:meal(tea)}
  source.checked['2026-12-14']=['item-egg']
  const parse=data=>parseBackup(JSON.stringify({format:'shiyang-backup',version:1,data}))
  assert.deepEqual(parse(source),source)
  for(const bad of [{locale:3},{mode:'constructor'},{events:[{}]},{favorites:[tea,tea]},{cooking:{constructor:[0]}},{planner:{'2026-02-30':{}}},{planner:{[day]:{lunch:{ids:[],note:'invalid'}}}}]){
    assert.throws(()=>parse({...source,...bad}))
  }
  assert.throws(()=>parseBackup('{}'))
})
test('Weekly list sums recipe quantities and counts other meals, excluding adjacent weeks',()=>{
  const plan={'2026-12-14':{breakfast:meal(porridge,tea)},'2026-12-20':{dinner:meal(porridge,tea)},'2026-12-21':{lunch:meal(tea)}}
  const list=shoppingList(plan,'2026-12-14','2026-12-20',id=>rows.find(r=>r.id===id))
  assert.equal(list.find(i=>i.item==='millet').n,50)
  assert.equal(list.find(i=>i.food?.id===tea).n,2)
})
