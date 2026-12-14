// 依据适用一般成年人的公开资料。只列举配方特点与可选替换，不作诊疗推断。
export const sources = [
 ['FDA','营养标签与份量|Reading a nutrition label|栄養表示と分量','https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label'],
 ['FoodSafety.gov','烹饪中心温度|Internal cooking temperatures|中心温度','https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures'],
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
  soup:'汤和配菜分开盛，先尝汤底再调味。浮油多时可以撇去一层。|Serve the broth separately and taste before seasoning. Skim off excess oil if needed.|スープと具を取り分け、味見をしてから調味します。浮いた脂はお好みで取り除きましょう。',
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
// 货架商品只给核对方法，不根据品牌或口味猜测包装上的实测值。
const labelTips={
  coffee:'先看糖和咖啡因，再对照整瓶容量。只有碳水化合物数值时，糖含量仍然未知。|Check sugar and caffeine against the bottle size. A carbohydrate value alone does not tell you the sugar content.|糖類とカフェインをボトルの容量と照合します。炭水化物の値だけでは糖類の量は分かりません。',
  plain:'无糖也可能含咖啡因。按整瓶核算，标签没有列明的数值请留空。|Unsweetened drinks can still contain caffeine. Check the whole bottle and leave unlisted values blank.|無糖でもカフェインを含むことがあります。1本分を確認し、表示のない値は空欄にしてください。',
  caffeine:'先看一罐有几份，再核对咖啡因和糖。未标含量时，不能按零计算。|Check servings per can, then caffeine and sugar. Missing values are unknown.|1缶の食数を確認してからカフェインと糖類を見ます。表示がなくてもゼロとは限りません。',
  salty:'比较同等重量的钠和脂肪。先分出要吃的量，整袋可能有好几份。|Compare sodium and fat at the same weight. Portion out what you’ll eat, as one bag may contain several servings.|同じ重量でナトリウムと脂質を比較。1袋に数食分入っていることがあるので食べる分だけ取り分けます。',
  instant:'核对标注的是干重还是冲调后重量，调料包是否计入。比较钠时使用同一口径。|Check whether the label covers dry or prepared food and includes seasonings. Compare sodium on the same basis.|乾燥時か調理後か、調味料を含むかを確認。同じ条件でナトリウムを比較します。',
  nuts:'看配料里是否有糖浆、盐或调味粉，核对坚果种类及过敏原。按实际吃下的净重换算。|Check for syrups, salt, flavorings and nut allergens. Calculate using the edible weight.|シロップ、塩、調味料、ナッツの種類やアレルゲンを確認し、食べる部分の重量で計算します。',
  snack:'看每份有几块，再核对实际吃了几份。无蔗糖产品也要留意其他糖、脂肪和能量。|Check pieces per serving and how many you ate. Products without sucrose can still contain other sugars and fat.|1食分の個数と実際に食べる数を確認。ショ糖不使用でも他の糖や脂質を含む場合があります。',
  drink:'先分清每份与每 100 毫升，再看整瓶喝下多少糖。只有碳水数值时，糖一栏请留空。|Check the serving basis before calculating sugar per bottle. If only carbs are shown, leave sugar blank.|1食分か100ml当たりかを確認して1本の糖類を計算。炭水化物しか分からなければ糖類は空欄にします。',
  dairy:'先看是乳品还是植物饮品，再核对蛋白质、糖和过敏原。总糖可能包含乳糖。|Check whether the product is dairy or plant-based, then review protein, sugars and allergens. Total sugars may include lactose.|乳製品か植物性飲料かを確認し、たんぱく質と糖類、アレルゲンを確認。糖類に乳糖が含まれる場合があります。',
  water:'核对配料表和净含量。调味水、椰子水与普通饮用水的配料和含糖量可能不同。|Check ingredients and volume. Flavored waters and coconut water can differ from plain water in sugar content.|原材料と内容量を確認。フレーバー水やココナッツウォーターは水と糖の量が異なる場合があります。',
  soda:'无糖和原味要分开看。再核对是否含有咖啡因、甜味剂和二氧化碳。|Check regular and zero-sugar versions separately, including caffeine, sweeteners and carbonation.|通常品と無糖タイプを区別し、カフェイン、甘味料、炭酸も確認します。'
}
export function packageGuide(row){
  const has=k=>row.tags.includes(k)
  if(['crisps','savory','cans'].includes(row.shelf)) return ['sodium',labelTips.salty]
  if(row.shelf==='instant') return ['sodium',labelTips.instant]
  if(row.shelf==='fruitNut') return [has('salt')?'sodium':has('sugar')?'sugars':'fat',labelTips.nuts]
  if(row.shelf==='shopSoda') return ['sugars',labelTips.soda]
  if(row.shelf==='shopMilk') return [has('sugar')?'sugars':'protein',labelTips.dairy]
  if(row.shelf==='shopWater') return ['sodium',labelTips.water]
  if(row.shelf==='shopEnergy' && has('caffeine')) return ['caffeine',labelTips.caffeine]
  if(has('caffeine')) return has('sugar')?['sugars',labelTips.coffee]:['caffeine',labelTips.plain]
  if(row.shelf.startsWith('shop')) return [has('sugar')?'sugars':'sodium',labelTips.drink]
  return [has('sugar')?'sugars':'carbs',labelTips.snack]
}
export function tips(row, g, mode) {
  if (g.excluded) return []
  if (row.shelf) return [packageGuide(row)[1]]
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
