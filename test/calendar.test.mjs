import test from 'node:test'
import assert from 'node:assert/strict'
import { monthGrid, moveMonth, holidays } from '../public/calendar.js'

test('Month grids run Monday to Sunday and clamp leap days and date limits',()=>{
  for(const day of ['1900-01-01','2024-02-29','2026-11-30','2027-02-06','2100-12-31']){
    const cells=monthGrid(day)
    assert.equal(cells.length%7,0)
    assert.equal(cells[0].date.getDay(),1)
    assert.equal(cells.at(-1).date.getDay(),0)
    assert.ok(cells.some(d=>d.key===day && !d.outside))
    assert.equal(new Set(cells.map(c=>c.key)).size,cells.length)
  }
  assert.equal(moveMonth('2024-01-31',1),'2024-02-29')
  assert.equal(moveMonth('2026-03-31',-1),'2026-02-28')
  assert.equal(moveMonth('2026-12-30',1),'2027-01-30')
  assert.equal(moveMonth('1900-01-01',-1),'1900-01-01')
  assert.equal(moveMonth('2100-12-31',1),'2100-12-31')
})
test('Calendar keeps multiple holidays, including Qingming and Easter on the same date',()=>{
  const names=day=>holidays(+day.slice(0,4)).get(day).map(e=>e.label.split('|')[0])
  assert.deepEqual(names('2026-04-05'),['清明节','复活节'])
  assert.deepEqual(names('2026-06-19'),['端午节'])
  assert.deepEqual(names('2026-09-25'),['中秋节'])
  assert.deepEqual(names('2026-11-26'),['感恩节（美）'])
  assert.deepEqual(names('2026-12-25'),['圣诞节'])
  assert.deepEqual(names('2027-02-05'),['除夕'])
  assert.deepEqual(names('2027-02-06'),['春节'])
  for(let y=1900;y<=2100;y++){
    const days=holidays(y)
    assert.equal([...days.values()].flat().length,19)
    for(const values of days.values()) for(const e of values) assert.equal(e.label.split('|').length,3)
  }
})
