export const drinkTypes = 'water milk tea coffee boba juice soda alcohol other'.split(' ')
export const snackShelves = ['crisps','biscuits','candy','fruitNut','savory','bakery','breakfastBox']
export const drinkShelves = ['shopCoffee','shopTea','shopMilk','shopSoda','shopEnergy','shopJuice','shopWater']
export const shelves = [...snackShelves,'instant','cans',...drinkShelves]
export const categories = ['grain','veg','fruit','meat','fish','bean','soup','snack','sweet', ...drinkTypes]
export const china = 'cn sc gd hn js zj sd fj ah north nw yun'.split(' ')
export const foreign = 'jp kr sea sa eu na la me af oc'.split(' ')
export const areas = ['world', ...china, ...foreign]
export const flags = 'spicy oily fried salt sugar acid raw gas dairy caffeine alcohol fizzy mint chocolate processed'.split(' ')
export const levels = ['regular','moderate','limit','avoid']
export const frequencies = ['waterOften','daily','twice','week3','week2','week','month','none']
export const isDrink = row => drinkTypes.includes(row.cat)
export const modes = {general:[], reflux:['acid','spicy','oily','fried','caffeine','chocolate','mint','alcohol'], bloat:['gas','fizzy','oily','fried'], lactose:['dairy']}
export const normalize = str => str.normalize('NFKD').replace(/[\u0300-\u036f\s・'-]/g,'').toLowerCase()
export function enrich(row, overrides = {}) {
  const change = overrides[row.id] || {}
  return {...row, ...change, terms:[...row.name, row.alias].map(normalize)}
}
// 数字均为一份的排餐示例，不将分类规则当作疾病诊断或安全阈值。
export function guide(row, mode='general', blocked=[]) {
  const has = (...xs) => xs.some(x => row.tags.includes(x))
  const triggers = modes[mode].filter(x => has(x) && !(mode === 'lactose' && row.name[0].includes('无乳糖')))
  const excluded = blocked.includes(row.id)
  const drink = isDrink(row)
  const skip = excluded || row.cat === 'alcohol' || has('raw')
  const heavy = has('fried','sugar','processed','alcohol') || (has('oily') && has('spicy','salt'))
  let level = heavy ? 'limit' : has('salt','spicy','oily','caffeine','fizzy','raw','chocolate') ? 'moderate' : 'regular'
  if (row.level) level = row.level
  if (triggers.length && level !== 'avoid') level = 'limit'
  if (skip) level = 'avoid'
  let freq = {grain:'daily',veg:'twice',fruit:'daily',bean:'week3',meat:'week3',fish:'week2',soup:'week2',water:'waterOften',milk:'daily'}[row.cat] || 'week2'
  if (level === 'moderate') freq = has('caffeine') && !has('sugar') ? 'daily' : 'week2'
  if (level === 'limit') freq = heavy && has('oily','fried','processed') ? 'month' : 'week'
  if (row.freq && !triggers.length) freq = row.freq
  if (level === 'avoid') freq = 'none'
  const unit = row.amount.endsWith('ml') ? 'ml' : 'g'
  const portion = level === 'avoid' ? 0 : parseInt(row.amount, 10)
  return {level, freq, portion, unit, excluded, triggers, drink}
}
export function inCategory(row, cat) {
  if (cat === 'all') return true
  if (cat === 'market') return !!row.shelf
  if (cat === 'drinks') return isDrink(row)
  if (cat === 'asia') return china.includes(row.region) && !isDrink(row)
  if (cat === 'global') return foreign.includes(row.region) && !isDrink(row)
  if (cat === 'treats') return ['sweet','snack'].includes(row.cat)
  return row.cat === cat
}
// 侧栏显示点进该分类能看到的数量。菜系和食材分类可以交叉，不能直接累加。
export function categoryCounts(rows, keys, favorites, savedOnly, except) {
  const saved = new Set(favorites)
  const counts = Object.fromEntries(keys.map(k=>[k,0]))
  counts.favorites=0
  for(const row of rows){
    if(row.hidden) continue
    const liked=saved.has(row.id)
    if(liked) counts.favorites++
    if(savedOnly) counts.all++
    if((savedOnly && !liked) || except.some(tag=>row.tags.includes(tag))) continue
    for(const k of keys) if(!(savedOnly && k==='all') && inCategory(row,k)) counts[k]++
  }
  return counts
}
// 筛选面板的实时计数与确认后的列表共用同一组判定。
export function passesFilters(row, {cat,area,type,except,level,shelf}, mode, blocked) {
  if(shelf && (shelf==='packed'?!row.shelf:shelf==='otherFoods'?!!row.shelf:row.shelf!==shelf)) return false
  return inCategory(row,cat) && (!area || row.region===area) && (!type || row.cat===type)
    && !except.some(f=>row.tags.includes(f)) && (level==='any' || guide(row,mode,blocked).level===level)
}
// 大类关键词优先显示常用基础款，仍保留含该词的菜品和别名。
const staples = new Map([
  ['牛奶 milk 牛乳','纯牛奶'],['咖啡 coffee コーヒー','美式咖啡'],['奶茶 milktea ミルクティー','珍珠奶茶'],
  ['酸奶 yogurt ヨーグルト','原味无糖酸奶'],['鸡蛋 egg 卵','水煮蛋'],['火锅 hotpot 鍋','清汤火锅 麻辣火锅'],
  ['主食 米饭 rice ご飯','白米饭'],['果汁 juice ジュース','橙汁'],['面条 noodles 麺','清汤面'],
  ['豆浆 soymilk 豆乳','无糖豆浆'],['包子 baozi','鲜肉包子'],['烤鱼','日式盐烤鲭鱼'],
  ['寿司 sushi すし','日式太卷寿司 三文鱼握寿司'],['粥 お粥 おかゆ congee','白粥 小米粥 南瓜小米粥']
].flatMap(([keywords,names])=>keywords.split(' ').map(q=>[normalize(q),names.split(' ')])))
export function rank(row, query) {
  if (!query) return 0
  const matches = row.terms.slice(0,3)
  if (matches.includes(query) || staples.get(query)?.includes(row.name[0])) return 0
  if (matches.some(name => name.startsWith(query))) return 1
  if (matches.some(name => name.includes(query))) return 2
  if(row.terms[3].includes(query)) return 3
  // 允许品牌名与口味之间省略系列名，例如“雀巢咖啡拿铁”。
  if(row.shelf && query.length>=3 && matches.some(name=>{
    let i=0
    for(const char of name) if(char===query[i]) i++
    return i===query.length
  })) return 3
  return 10
}
// 每轮每张示意图最多出现一次，先展示不同食物，再给出同类做法。
export function diversify(rows) {
  const seen = new Map()
  const rounds = []
  for (const row of rows) {
    const n = seen.get(row.photo) || 0
    ;(rounds[n] ||= []).push(row)
    seen.set(row.photo, n+1)
  }
  return rounds.flat()
}
