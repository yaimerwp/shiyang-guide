// 依据适用一般成年人的公开资料。只列举配方特点与可选替换，不作诊疗推断。
export const sources = [
 ['NIDDK', '胃炎与饮食|Diet and gastritis|胃炎と食事','https://www.niddk.nih.gov/health-information/digestive-diseases/gastritis-gastropathy/eating-diet-nutrition'],
 ['NIDDK', '反流的常见诱因|Common reflux triggers|逆流の誘因','https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/eating-diet-nutrition'],
 ['NIDDK', '胀气与饮食记录|Bloating and food diaries|膨満感と食事記録','https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/eating-diet-nutrition'],
 ['WHO', '健康饮食、盐与游离糖|Healthy diet, salt and free sugars|健康的な食事と塩分・遊離糖','https://www.who.int/news-room/fact-sheets/detail/healthy-diet'],
 ['WHO', '酒精风险|Alcohol risks|飲酒のリスク','https://www.who.int/europe/multi-media/item/there-is-no-safe-level-of-alcohol-consumption--what-does-the-science-say'],
 ['FDA', '食物过敏|Food allergies|食物アレルギー','https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know'],
 ['CDC', '生食风险|Safer food choices|食中毒の予防','https://www.cdc.gov/food-safety/foods/safer-food-choices.html'],
 ['NIDDK','消化道出血|GI bleeding|消化管出血','https://www.niddk.nih.gov/health-information/digestive-diseases/gastrointestinal-bleeding/symptoms-causes']
]
export const reading = [
 '世界卫生组织建议成年人每天摄入的钠少于 2,000 毫克，约相当于 5 克盐。游离糖宜低于全天能量的 10%，以 2,000 千卡为例约为 50 克。|WHO advises adults to keep sodium below 2,000 mg a day, equivalent to about 5 g of salt. Keep free sugars under 10% of energy, or about 50 g for a 2,000 kcal day.|WHO は成人のナトリウム摂取量を1日2,000mg未満（食塩約5g）、遊離糖を総エネルギーの10%未満（2,000kcalで約50g）とするよう推奨しています。',
 '按常见配方和烹调方式，参考油脂、盐、糖和可能诱发不适的成分分级。大多数胃炎没有统一的禁食清单。饮食不能代替诊断与治疗。|Ratings reflect typical preparation, fat, salt, sugar and possible triggers. Most cases of gastritis have no universal food ban. Diet cannot replace medical care.|一般的な作り方、脂質、塩分、糖分や症状の誘因から分類しています。多くの胃炎に共通の禁止食品はありません。食事だけで診療に代えることはできません。',
 '数字用于举例搭配，不是研究给出的逐道菜上限，也不要求把同一类食物的次数累加。酒类默认不安排。出现不适时，记录份量和症状再与医生讨论。|Amounts are menu examples, not clinical limits or targets to add up. Alcohol is excluded by default. Track symptoms and portions to discuss with a clinician.|数値は献立の一例であり、医学的な上限や合算する目標ではありません。酒類は原則除外しています。気になる症状や食べた量を記録して受診時に相談しましょう。',
 '如有呕血、柏油样黑便或晕厥，请立即寻求急救。|Seek emergency care for vomiting blood, black tarry stools or fainting.|吐血、タール状の黒い便、失神があれば直ちに救急受診してください。'
]
const advice = {
  alcohol:'酒精没有已知的无风险摄入量。聚餐时可以选择无酒精、无额外加糖的饮品。|There is no known risk-free level of drinking. Choose an alcohol-free drink without added sugars.|飲酒にリスクのない量は確認されていません。砂糖無添加のノンアルコール飲料を選べます。',
  raw:'可能含未熟透的食材。改选彻底加热的版本，尤其是孕妇、老人和免疫力较低者。|Some ingredients may be raw. Choose thoroughly cooked alternatives, especially during pregnancy, in older age or with weakened immunity.|生の食材が含まれることがあります。特に妊娠中、高齢の方、免疫力が低下している方は十分加熱したものを選んでください。',
  boba:'点小杯，选不额外加糖，奶盖、珍珠和糖浆可减量或去掉。茶底可能含咖啡因。|Choose a small cup with no extra sugar. Skip or reduce cream, tapioca pearls and syrup. The tea base may contain caffeine.|小さいサイズで砂糖を追加せず、クリームやタピオカ、シロップを控えめに。茶葉にはカフェインが含まれることがあります。',
  spicy:'辣椒或辣油可能让部分人反酸。试试清汤底，辣酱另外放。|Chili can trigger reflux for some. Choose mild broth and serve hot sauce separately.|唐辛子で胸やけが起きる方は、あっさりしたスープを選び、辛い調味料は別添えに。',
  salty:'酱汁另放，少蘸一点。汤面可以少喝汤，其他菜搭配清淡些。|Keep salty sauces on the side. Leave some broth and pair with lightly seasoned sides.|たれは別添えにして、麺のスープは残し、副菜は薄味にしましょう。',
  oily:'油脂较多，大份可以分食。若容易反酸，可改选蒸煮做法。|Share rich portions. If fat triggers reflux, choose a steamed or poached version.|脂の多い料理は取り分けて。胸やけが起きやすい場合は蒸す・ゆでる調理法も選べます。',
  caffeine:'咖啡因可能诱发反酸。若喝后不适，可以换低因或无咖啡因饮品。|Caffeine may trigger reflux. If it bothers you, try a decaf or caffeine-free option.|カフェインで胸やけが起こる場合は、低カフェインやノンカフェインの飲み物を試しましょう。',
  gas:'部分人吃后容易胀气。可从小份开始，慢慢吃，记下自己的感受。|May cause gas in some people. Start small, eat slowly and note your response.|ガスがたまりやすい方は少量から始め、ゆっくり食べて体調を記録しましょう。',
  dairy:'若乳糖让你腹胀，可考虑无乳糖款。牛奶蛋白过敏者仍应避开含乳制品。|For lactose-related bloating consider lactose-free options. Milk allergy still requires avoiding milk protein.|乳糖でお腹が張る場合は乳糖ゼロ製品も選べます。牛乳アレルギーの方は乳たんぱく質を避けてください。',
  fizzy:'气泡可能使腹胀更明显。如果不舒服，可换成不含气的水。|Carbonation can worsen bloating. Try still water if needed.|炭酸でお腹が張る場合は、炭酸の入っていない水に替えてみましょう。',
  acid:'偏酸的食物可能诱发反酸。按自己的实际感受调整，避免睡前大餐。|Acidic foods may trigger reflux. Adjust to your tolerance and avoid large late meals.|酸味で胸やけが起きる場合は量を調整し、就寝前の食べ過ぎを避けましょう。',
  sugar:'留意全天的游离糖。包装上的总糖还可能包含乳糖等天然糖，不能直接等同于游离糖。|Consider free sugars across the day. Total sugars on a label can include naturally occurring lactose and are not identical to free sugars.|一日の遊離糖の量に注意しましょう。表示の糖類には乳糖なども含まれ、遊離糖とは異なります。',
  juice:'优先吃完整水果。即使没有额外加糖，果汁中的糖也计入游离糖。|Prefer whole fruit. Even unsweetened juice contributes free sugars.|できれば果物を丸ごと。無加糖の果汁にも遊離糖が含まれます。',
  grain:'作为一餐的主食，搭配蔬菜和蛋白质食物。吃到舒适即可。|Pair your staple with vegetables and protein. Stop when comfortably full.|主食と一緒に野菜やたんぱく質をとり、無理のない量にしましょう。',
  veg:'洗净后按个人喜好烹调，少放油盐。喜欢柔软口感可以蒸煮。|Wash well and cook with a little oil and salt. Steam for a softer texture.|よく洗い、油や塩は控えめに。柔らかめがお好みなら蒸してみましょう。',
  fruit:'洗净后取一小份，换着种类吃。尽量保留完整果肉。|Wash and serve a small portion. Vary your fruit and keep the flesh intact.|よく洗って少しずつ。種類を替えながら果肉ごと食べましょう。',
  protein:'优先蒸、煮或少油烹饪，彻底做熟。配一份蔬菜和主食。|Steam, poach or use a little oil. Cook thoroughly and pair with vegetables and grains.|蒸す、ゆでるなどして中心まで火を通し、野菜や主食を添えましょう。',
  drink:'按口渴程度分次慢饮，日常补水以白水为主。如需限水请遵医嘱。|Sip to thirst, mostly plain water. Follow any fluid limits from your clinician.|喉の渇きに合わせて少しずつ。普段は水を中心にし、水分制限は医師の指示に従いましょう。',
  base:'按实际配料调整搭配，先取小份，慢慢吃，留意餐后感觉。|Check the ingredients and start with a small portion. Eat slowly and notice how you feel.|材料を確認し、少しずつゆっくり食べて、食後の調子をみましょう。',
  reflux:'如果夜间常有反流，可尝试在躺下前至少 3 小时吃完饭。|For nighttime reflux, try finishing meals at least 3 hours before lying down.|夜間に逆流がある場合は、横になる3時間前までに食事を終えてみましょう。'
}
export function tips(row, g, mode) {
  if (g.excluded) return []
  if (row.cat === 'alcohol') return [advice.alcohol]
  const keys = ['raw',row.cat === 'boba' ? 'boba' : '',row.cat === 'juice' ? 'juice' : '', ...g.triggers, ...row.tags]
  const selected = []
  for (let k of keys) {
    if (['raw','boba','juice'].includes(k) && !row.tags.includes(k) && row.cat !== k) continue
    if (k === 'salt') k = 'salty'
    if (k === 'fried') k = 'oily'
    if (advice[k] && !selected.includes(k)) selected.push(k)
  }
  const fallback = g.drink ? 'drink' : ['fish','meat'].includes(row.cat) ? 'protein' : advice[row.cat] ? row.cat : 'base'
  if (!selected.length) selected.push(fallback)
  if (mode === 'reflux') selected.splice(1,0,'reflux')
  return selected.slice(0, 2).map(k=>advice[k])
}
export const recipes = {
  南瓜小米粥:'小米淘净入水煮开，放入去皮南瓜丁。小火煮到米粒开花、南瓜软糯，搅匀即可。|Rinse millet and bring to a boil in water. Add diced peeled pumpkin and simmer until both are soft. Stir to serve.|洗った粟を水から煮て、皮をむいたかぼちゃの角切りを加えます。柔らかくなるまで弱火で煮て混ぜます。',
  清蒸鲈鱼:'处理好的鱼铺上姜丝，水开后上锅蒸至中心熟透，去刺，少量生抽调味。|Steam cleaned bass with ginger until thoroughly cooked. Remove bones and finish with a little soy sauce.|下処理した魚に細切りの生姜をのせ、中心まで蒸し、骨を除いて少量の醤油を添えます。',
  蒸水蛋:'鸡蛋打散，加入约 1.5 倍温水，过筛后盖盘，小火蒸至中心凝固、完全熟透。|Beat eggs with about 1½ parts warm water. Strain, cover and steam gently until fully set and cooked through.|卵に約1.5倍のぬるま湯を加え、こしてふたをし、中心まで固まるよう弱火で蒸します。',
  番茄炒蛋:'番茄切块，鸡蛋打散。少油炒熟鸡蛋，另将番茄炒出汁，混合后少量盐调味。|Chop tomatoes and beat eggs. Scramble the eggs until cooked through. Soften tomatoes separately, combine and season lightly.|トマトを切り、溶き卵を少量の油でしっかり炒めます。トマトを別に炒め、合わせて薄く味付けします。',
  清炒时蔬:'青菜洗净，梗叶分开。锅中少油，先炒菜梗后下叶片，加一勺水焖熟。|Wash and separate leaves from stems. Cook stems first in a little oil. Add leaves and a spoonful of water, then cover until tender.|青菜を洗って茎と葉に分けます。少量の油で茎から炒め、葉と水を少し加えて蒸し煮にします。',
  燕麦粥:'原味燕麦加入水，按包装时间煮软，出锅后加切片香蕉，不另加糖。|Cook plain oats in water according to the pack. Add sliced banana without extra sugar.|オーツ麦を表示通り水で柔らかく煮て、砂糖を足さずにバナナを添えます。'
}
