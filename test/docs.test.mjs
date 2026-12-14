import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

test('All language pages link to existing guides, headings and repository assets',()=>{
  const docs=readdirSync('docs').filter(name=>name.endsWith('.md')).map(name=>'docs/'+name)
  for(const suffix of ['','.en','.ja']){
    const home='README'+suffix+'.md'
    const text=readFileSync(home,'utf8')
    for(const page of ['deployment','user-guide','admin']) assert.ok(text.includes('docs/'+page+suffix+'.md'))
    const guide=readFileSync('docs/deployment'+suffix+'.md','utf8')
    assert.ok(guide.includes('git clone https://github.com/yaimerwp/shiyang-guide.git && cd shiyang-guide && docker compose up -d --build'))
    docs.push(home)
  }
  for(const file of docs){
    const text=readFileSync(file,'utf8')
    for(const [,href] of text.matchAll(/(?:\]\(|(?:href|src)=")([^")\n]+)/g)){
      if(/^https?:/.test(href)) continue
      const [url,hash]=href.split('#')
      // 首页目录既有相对路径，也有直接定位本页标题的锚点。
      const path=url?resolve(dirname(file),url):resolve(file)
      assert.ok(existsSync(path),file+' → '+href)
      if(hash){
        const headings=readFileSync(path,'utf8').split('\n').filter(line=>line.startsWith('#')).map(line=>line.replace(/^#+\s+/,'').trim().toLowerCase().replaceAll(' ','-'))
        assert.ok(headings.includes(hash),file+' → '+hash)
      }
    }
  }
})
