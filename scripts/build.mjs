import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { categories, areas, flags, shelves } from '../public/model.js'
import pkg from '../package.json' with { type: 'json' }

const rows = []
const names = new Set()
for (const file of ['basic', 'chinese', 'world', 'drinks', 'market']) {
  const source = readFileSync(`catalog/${file}.txt`, 'utf8').trim()
  for (const line of source.split(/\r?\n/)) {
    const cells = line.split('|')
    const [zh, en, ja, cat, region, amount, features, photo, alias, shelf] = cells
    const tags = features?.split(' ').filter(Boolean)
    if (cells.length !== (file==='market'?10:9) || (file==='market' && !shelves.includes(shelf))
        || !zh || !en || !ja || names.has(zh) || !categories.includes(cat)
        || !areas.includes(region) || !/^\d{1,4}(ml|g)$/.test(amount) || tags.some(t => !flags.includes(t))
        || !/^[bcwdp]\d{2,3}$/.test(photo) || !existsSync(`public/photos/${photo}.webp`)) {
      throw Error(`Invalid or duplicate row in ${file}: ${line}`)
    }
    names.add(zh)
    // 稳定编号独立于文件排序与翻译，防止版本升级后收藏串号。
    const id = createHash('sha256').update(zh).digest('hex').slice(0, 14)
    rows.push({id, name:[zh, en, ja], cat, region, amount, tags, photo, alias, shelf})
  }
}
mkdirSync('dist', { recursive: true })
cpSync('public', 'dist', { recursive: true })
if(process.argv.includes('--static')) {
  const html=readFileSync('public/index.html','utf8').replace('<html lang=', '<html data-static lang=')
  writeFileSync('dist/index.html',html)
}
writeFileSync('dist/foods.json', JSON.stringify({ version:pkg.version, rows }))
console.log(`Shiyang ${pkg.version} • ${rows.length} foods and drinks • ${new Set(rows.map(r=>r.photo)).size} photos`)
