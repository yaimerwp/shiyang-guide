// 每份食材独立计量。计时只作备餐估算，熟度按步骤判断。
export const pantry = {
  millet:'小米|Millet|粟', pumpkin:'去皮南瓜|Peeled pumpkin|かぼちゃ（皮なし）',water:'水|Water|水',
  egg:'鸡蛋|Egg|卵',oil:'植物油|Cooking oil|植物油',soy:'生抽|Soy sauce|醤油',
  scallion:'葱花|Sliced scallions|刻みねぎ',ginger:'姜丝|Shredded ginger|千切り生姜',tomato:'番茄|Tomato|トマト',
  bass:'鲈鱼净肉|Sea bass fillet|スズキの切り身', cod:'鳕鱼净肉|Cod fillet|たらの切り身', greens:'小白菜|Bok choy|青梗菜',
  oat:'原味燕麦片|Rolled oats|オーツ麦',banana:'香蕉果肉|Peeled banana|バナナ',milk:'巴氏杀菌牛奶|Pasteurized milk|殺菌牛乳',
  broth:'低盐高汤|Low-salt stock|減塩スープ',rice:'新鲜熟米饭|Freshly cooked rice|炊きたてのご飯',
  chicken:'去皮鸡胸肉|Skinless chicken breast|皮なし鶏むね肉',salmon:'三文鱼柳|Salmon fillet|生鮭の切り身',
  ribs:'小块猪排骨|Pork ribs, cut into short pieces|豚スペアリブ（カット済み）',corn:'带芯甜玉米|Corn on the cob|芯付きとうもろこし',
  udon:'熟乌冬面|Cooked udon|ゆでうどん',carrot:'胡萝卜|Carrot|にんじん',pasta:'干意面|Dried spaghetti|乾燥スパゲッティ',
  basil:'罗勒叶|Basil|バジル',onion:'洋葱|Onion|玉ねぎ',shrimp:'去壳虾仁|Peeled shrimp|むきえび',
  broccoli:'西兰花|Broccoli|ブロッコリー',noodle:'干挂面|Dried noodles|乾麺',
  cucumber:'黄瓜|Cucumber|きゅうり',feta:'巴氏杀菌菲达奶酪|Pasteurized feta|殺菌乳のフェタチーズ',sweet:'红薯|Sweet potato|さつまいも',
  lentil:'去皮黄扁豆|Split yellow lentils|皮なし黄レンズ豆',cumin:'孜然粒|Cumin seeds|クミンシード',turmeric:'姜黄粉|Turmeric|ターメリック',
  spinach:'菠菜|Spinach|ほうれん草',mushroom:'鲜香菇|Shiitake|生しいたけ',paste:'韩式辣酱|Gochujang|コチュジャン',tea:'红茶叶|Black tea leaves|紅茶の茶葉',
  yogurt:'原味无糖酸奶|Plain yogurt|プレーンヨーグルト',
  berry:'草莓|Strawberries|いちご'
}
// 固定 ID 连接同一道菜的百科、收藏与日历。外部视频只在有链接时显示。
export const recipes = {
  // 南瓜小米粥
  '715c1190c24cdf':[35,'breakfast',{millet:25,pumpkin:60,water:240},[
    '小米淘洗干净。南瓜去皮去籽，切成约 1 厘米的小丁。|Rinse the millet. Peel and seed the pumpkin, then cut into 1 cm cubes.|粟を洗い、かぼちゃの皮と種を取り、1cm角に切ります。',
    '水烧开后放入小米，搅拌几下，转小火煮约 15 分钟。|Add millet to boiling water, stir and simmer for about 15 minutes.|沸騰した湯に粟を入れ、混ぜて弱火で約15分煮ます。',
    '加入南瓜再煮约 15 分钟，轻压几块南瓜，让粥自然变稠。|Simmer with the pumpkin for about 15 minutes until tender. Mash a few cubes to thicken.|かぼちゃを加えて柔らかくなるまで約15分煮て、少しつぶしてとろみをつけます。'
  ]],
  // 排骨汤
  'ad6f85bed71640':[65,'dinner',{ribs:120,corn:80,ginger:3,water:400},[
    '玉米切成小段，姜切丝。将排骨放入小锅，倒入冷水。|Cut the corn into rounds and shred the ginger. Place the ribs in a small pot with the cold water.|とうもろこしを輪切りにし、生姜を千切りにします。小鍋にスペアリブと分量の水を入れます。',
    '中火煮开，撇去浮沫。放入姜丝，盖上锅盖留一条缝，小火炖约 35 分钟。|Bring to a boil over medium heat and skim off the foam. Add the ginger, cover partially and simmer for about 35 minutes.|中火で沸かし、アクを取ります。生姜を加え、ふたを少しずらして弱火で約35分煮ます。',
    '加入玉米，再炖约 20 分钟，直至排骨熟透、肉质软嫩。汤少时补些热水。|Add the corn and simmer for about 20 more minutes, until the pork is fully cooked and tender. Top up with hot water as needed.|とうもろこしを加え、肉の中心まで火が通って柔らかくなるまで、さらに約20分煮ます。煮詰まったらお湯を足します。',
    '撇去表面浮油，连玉米和排骨一起盛出。|Skim the fat from the surface and serve the broth with the ribs and corn.|表面の余分な脂を取り、とうもろこしと肉をスープと一緒に盛り付けます。'
  ]],
  // 清蒸鲈鱼
  '5011c602c4e930':[20,'dinner',{bass:120,ginger:4,scallion:3,soy:4},[
    '鱼肉去刺擦干，切成厚度相近的块，平铺在耐热盘中。|Remove bones, pat dry and arrange evenly thick pieces in a heatproof dish.|骨を取り、水分を拭いて厚さをそろえ、耐熱皿に並べます。',
    '铺上姜丝。蒸锅上汽后放入鱼盘，盖好锅盖。|Scatter ginger over the fish. Place in a steaming pot and cover.|生姜をのせ、蒸気の上がった蒸し器に入れてふたをします。',
    '蒸至最厚处中心达到 63°C，撒葱花，淋少许生抽。|Steam until the thickest part reaches 63°C. Finish with scallions and soy sauce.|一番厚い部分の中心が63°Cになるまで蒸し、ねぎと醤油を添えます。'
  ]],
  // 蒸水蛋
  'd3899aa1c94386':[15,'breakfast',{egg:1,water:75,soy:2,scallion:2},[
    '鸡蛋打散，加入温水，搅匀后用细筛滤掉泡沫。|Beat the egg with lukewarm water. Strain out the foam.|卵を溶き、ぬるま湯を加えて混ぜ、ざるでこします。',
    '倒入浅碗，盖上小碟。上汽后转小火蒸。|Pour into a shallow bowl, cover with a saucer and steam gently.|浅い器に入れ、小皿でふたをして弱火で蒸します。',
    '等中心完全凝固并达到 71°C，淋生抽，点缀葱花。|When fully set and 71°C in the center, add soy sauce and scallions.|中心が固まり71°Cに達したら、醤油とねぎを添えます。'
  ]],
  // 番茄炒蛋
  'e87830279f6788':[12,'lunch',{tomato:120,egg:1,oil:4,scallion:3},[
    '番茄洗净切小块。鸡蛋打散，葱切细。|Wash and chop the tomato. Beat the egg and slice the scallion.|トマトを洗って切り、卵を溶いてねぎを刻みます。',
    '锅中放一半油，将鸡蛋炒至完全凝固，先盛出。|Use half the oil to scramble the egg until fully set. Transfer to a plate.|油の半量で卵をしっかり炒め、一度取り出します。',
    '余油炒番茄至出汁，倒回鸡蛋翻匀，撒葱花。|Cook tomato in the remaining oil until juicy. Return egg to pan, mix and add scallion.|残りの油でトマトを炒め、汁が出たら卵を戻して混ぜ、ねぎを散らします。'
  ]],
  // 燕麦粥
  'd3bd15f65ffd4a':[10,'breakfast',{oat:35,water:160,banana:50},[
    '燕麦片和水放入小锅，边搅拌边加热。|Combine oats and water in a small pot, stirring as it heats.|小鍋にオーツ麦と水を入れ、混ぜながら加熱します。',
    '转小火，按包装标注的时间煮到燕麦变软。|Simmer until tender, following the cooking time on the pack.|弱火にして、表示時間を目安に柔らかく煮ます。',
    '关火后加入香蕉片，压碎一半搅匀。|Take off the heat, add banana slices and mash half into the oats.|火を止めてバナナをのせ、半分をつぶして混ぜます。'
  ]],
  // 日式亲子丼
  'dcfbdb8b93c3c9':[20,'lunch',{rice:120,chicken:75,egg:1,onion:25,broth:60,soy:4},[
    '洋葱切丝，鸡肉另用一块砧板切成小丁。|Slice onion. Dice the chicken on a separate cutting board.|玉ねぎを薄切りにし、別のまな板で鶏肉を小さく切ります。',
    '高汤中加入洋葱、生抽和鸡肉，煮至鸡肉中心达到 74°C。|Simmer the onion, soy sauce and chicken in stock until the chicken reaches 74°C.|だしに玉ねぎ、醤油、鶏肉を入れ、鶏肉の中心が74°Cになるまで煮ます。',
    '均匀淋上蛋液，盖好煮到完全凝固，再盛到米饭上。|Pour in beaten egg, cover until completely set, then spoon over hot rice.|溶き卵を回し入れ、ふたをしてしっかり火を通し、ご飯にのせます。'
  ]],
  // 清炒时蔬
  '48b2fdf8e28157':[10,'dinner',{greens:160,oil:4,water:15},[
    '青菜逐片洗净，分开菜梗和叶片，切成小段。|Wash each leaf. Separate stems from leaves and cut both into short pieces.|青菜を洗い、茎と葉に分けて切ります。',
    '热锅加少许油，先炒菜梗至边缘略透明。|Heat oil and cook stems until translucent around the edges.|フライパンに油を熱し、茎のふちが透き通るまで炒めます。',
    '放入叶片，加水盖锅焖熟，开盖翻匀。|Add leaves and water. Cover until tender, then toss.|葉と水を加えてふたをし、柔らかくなったら混ぜます。'
  ]],
  // 煎三文鱼
  'd06f1b639c4e0d':[15,'dinner',{salmon:110,oil:3,ginger:3},[
    '三文鱼去刺，擦干表面，姜切细丝。|Remove pin bones, pat the salmon dry and shred the ginger.|鮭の骨を抜き、水気を拭きます。生姜は細切りにします。',
    '锅底薄刷油，鱼皮朝下，中小火慢煎至鱼皮定形。|Lightly oil a pan. Cook skin side down over medium-low heat until the skin firms.|薄く油をひき、皮目から弱めの中火で焼きます。',
    '轻轻翻面，放入姜丝，煎至最厚处中心达到 63°C。|Turn gently, add ginger and cook to 63°C at the thickest part.|そっと返して生姜を加え、厚い部分の中心が63°Cになるまで焼きます。'
  ]],
  // 番茄鸡蛋汤
  'd9324750e3af39':[12,'dinner',{tomato:80,egg:1,water:180,oil:2,scallion:2},[
    '番茄洗净切丁，鸡蛋在碗里搅散。|Wash and dice tomato. Beat the egg in a bowl.|トマトを洗って角切りにし、卵を溶きます。',
    '少油炒软番茄，加水煮沸，再小火煮约 3 分钟。|Soften tomato in oil. Add water, bring to a boil and simmer for 3 minutes.|油でトマトを炒め、水を加え沸いたら弱火で約3分煮ます。',
    '沿锅边细细淋入蛋液，煮至蛋花完全凝固，撒上葱花。|Slowly pour in the egg. Simmer until fully set, then add scallions.|溶き卵を細く流し入れ、完全に固まったらねぎを添えます。'
  ]],
  // 清汤乌冬面
  '88fb98e8f25d6e':[12,'lunch',{udon:160,broth:180,soy:4,scallion:3},[
    '按包装说明加热乌冬面，拨散面条后沥水。|Heat udon as directed on the package. Separate strands and drain.|表示通りにうどんをゆで、ほぐして水を切ります。',
    '高汤煮沸后加入少量生抽，再放入面条。|Bring stock to the boil, season with a little soy sauce and add the noodles.|だしを沸かし、醤油少々とうどんを加えます。',
    '面条热透后盛入碗中，撒葱花，汤量按需添加。|Once hot throughout, serve with scallions and as much broth as desired.|しっかり温まったら器に盛り、ねぎと好みの量のつゆを加えます。'
  ]],
  // 意式番茄意面
  'c1f61b628b4a75':[25,'lunch',{pasta:75,tomato:140,oil:5,basil:3},[
    '番茄洗净切丁，罗勒冲洗后沥干。|Wash and dice the tomato. Rinse and dry basil leaves.|トマトを洗い角切りにし、バジルは洗って水を切ります。',
    '按包装时间煮意面，留一点煮面水备用。|Cook spaghetti according to the pack. Reserve a little pasta water.|パスタは表示通りにゆで、ゆで汁を少量とっておきます。',
    '锅中加油，把番茄煮成酱，拌入面条、少量面汤和罗勒叶。|Simmer tomato in oil until saucy. Toss with pasta, a splash of cooking water and basil.|油とトマトを煮詰め、麺とゆで汁少々、バジルを合わせます。'
  ]],
  // 西兰花炒虾仁
  'f8f0bf8975f130':[18,'dinner',{broccoli:85,shrimp:65,ginger:3,oil:4},[
    '西兰花洗净切小朵，焯水至接近喜欢的软度。|Rinse broccoli, cut into florets and blanch until almost tender.|ブロッコリーを洗って小房に分け、少し硬めにゆでます。',
    '虾仁去虾线擦干，锅里下油和姜丝，放入虾仁炒匀。|Devein and pat dry the shrimp. Heat oil with ginger and stir-fry the shrimp.|えびは背わたを取り水気を拭き、油と生姜で炒めます。',
    '加入西兰花翻炒，确认虾肉中心完全变白、不透明后出锅。|Toss in the broccoli. Cook until the shrimp are pearly and opaque throughout.|ブロッコリーを加え、えびの中心まで白く不透明になるまで炒めます。'
  ]],
  // 鸡丝粥
  '06a708d78fa6d7':[25,'breakfast',{rice:80,chicken:50,water:240,ginger:3,scallion:2},[
    '米饭加水煮开，小火慢煮，偶尔搅动锅底。|Bring rice and water to a boil. Simmer gently, stirring occasionally.|ご飯と水を煮立て、時々混ぜながら弱火で煮ます。',
    '另锅用姜丝和水煮鸡胸，中心达到 74°C 后用干净的叉子撕成细丝。|Poach chicken with ginger in a separate pan to 74°C. Shred with clean forks.|別鍋で鶏肉と生姜をゆで、中心が74°Cになったら清潔なフォークでほぐします。',
    '米粒软烂后加入鸡丝，再煮开，撒葱花。|Stir chicken into the softened rice, bring back to a simmer and add scallions.|お粥に鶏肉を入れ、もう一度煮立ててねぎを散らします。'
  ]],
  // 清蒸鳕鱼
  '06b54be126b174':[18,'dinner',{cod:100,ginger:3,scallion:2,soy:3},[
    '鱼肉在冰箱冷藏室彻底解冻，吸干水分，检查鱼刺。|Thaw in the fridge first. Pat dry and check for bones.|冷蔵庫で解凍しておき、水分を拭いて骨を確認します。',
    '姜丝铺在盘底，放鳕鱼，蒸锅水沸后上锅。|Lay ginger under the cod on a plate and place in a hot steamer.|皿に生姜を敷き、たらをのせ、蒸気の上がった蒸し器に入れます。',
    '中心温度达到 63°C 后取出，淋少量酱油和葱花。|Steam to a center temperature of 63°C. Top with soy sauce and scallions.|中心が63°Cに達したら取り出し、醤油とねぎを添えます。'
  ]],
  // 希腊乡村沙拉
  '91fd0d6fed1169':[10,'lunch',{cucumber:65,tomato:65,feta:20,oil:4},[
    '番茄和黄瓜用流动水洗净，擦干后切成大小相近的块。|Wash tomato and cucumber under running water. Dry and cut into similar chunks.|トマトときゅうりを流水で洗い、水分を拭いて同じ大きさに切ります。',
    '放入碗中，用少量油轻轻拌匀。|Place vegetables in a bowl and toss gently with oil.|ボウルに入れ、少量の油でそっと和えます。',
    '撒上掰碎的菲达奶酪，现拌现吃，无需再额外加盐。|Crumble feta on top and serve immediately without extra salt.|フェタチーズを崩してのせ、塩は足さずにすぐいただきます。'
  ]],
  // 虾仁炒饭
  '5b0babb1bed169':[15,'lunch',{rice:120,shrimp:45,egg:1,carrot:30,oil:5},[
    '新煮的米饭用饭勺拨散，胡萝卜洗净切小丁，鸡蛋打散。|Fluff freshly cooked rice. Wash and dice carrot, then beat the egg.|炊きたてのご飯をほぐし、にんじんは洗って細かく切り、卵を溶きます。',
    '少油炒熟鸡蛋盛出。下胡萝卜和虾仁，炒到虾肉中心白而不透明。|Scramble egg in a little oil until firm and set aside. Cook carrot and shrimp until shrimp are opaque throughout.|卵にしっかり火を通して取り出し、にんじんとえびを中心が不透明になるまで炒めます。',
    '加入米饭和鸡蛋，翻炒至整锅热透，马上盛出。|Fold in rice and egg. Stir-fry until piping hot throughout and serve promptly.|ご飯と卵を加え、全体が熱くなるまで炒めてすぐに盛ります。'
  ]],
  // 鸡胸肉
  '51f14137547888':[22,'dinner',{chicken:110,ginger:5,scallion:3,soy:3},[
    '将鸡胸肉厚的部位片开，让整块厚度均匀。|Butterfly the thick end of the chicken for even cooking.|鶏むね肉の厚い部分を開いて厚さをそろえます。',
    '锅中水加姜丝煮开，放入鸡肉，保持微沸。|Bring water and ginger to a boil, add chicken and keep at a gentle simmer.|生姜入りの湯を沸かし、鶏肉を入れて静かに煮ます。',
    '中心达到 74°C 后取出，换干净的砧板切片，撒葱花、淋生抽。|Cook to 74°C in the center. Slice on a clean board and top with scallions and soy sauce.|中心が74°Cになったら取り出し、清潔なまな板で切り、ねぎと醤油を添えます。'
  ]],
  // 清汤面
  '59897c03d544db':[15,'breakfast',{noodle:65,greens:60,broth:180,scallion:3},[
    '小白菜洗净切段，高汤单独加热。|Rinse and cut the bok choy. Heat the stock separately.|青梗菜を洗って切り、別鍋でだしを温めます。',
    '挂面按包装时间煮软。捞出后将青菜入锅煮熟。|Boil noodles as directed, lift them out, then cook the greens until tender.|乾麺を表示通りにゆでて取り出し、青菜を柔らかく煮ます。',
    '碗里放面和青菜，浇热汤，撒上葱花。|Place noodles and greens in a bowl. Ladle in stock and add scallions.|器に麺と青菜を盛り、熱いだしを注いでねぎをのせます。'
  ]],
  // 蒸红薯
  '35f570025998ed':[30,'extra',{sweet:130},[
    '红薯洗净，去除破损部分，切成厚度接近的小块。|Scrub the sweet potato, trim blemishes and cut into equal pieces.|さつまいもを洗い、傷んだ部分を除いて同じ厚さに切ります。',
    '蒸锅加水，水开后将红薯平铺在蒸屉里。|Bring the steamer to a boil. Arrange pieces in a single layer.|蒸気が上がったら、重ならないように並べます。',
    '蒸到筷子能轻松穿过中心，稍放凉后再吃。|Steam until a skewer goes through the center easily. Let cool slightly.|竹串が中心まで軽く通るまで蒸し、少し冷まします。'
  ]],
  // 印度黄扁豆咖喱
  '93cf3e5cf15e4e':[35,'lunch',{lentil:50,water:240,turmeric:0.5,cumin:1,oil:3},[
    '黄扁豆用清水冲净，加水和姜黄粉煮开。|Rinse lentils, add water and turmeric and bring to the boil.|レンズ豆を洗い、水とターメリックを加えて沸かします。',
    '按包装说明煮熟至绵软，水少时补些热水。|Follow pack instructions and cook until thoroughly soft. Add hot water as needed.|表示通りに十分柔らかく煮ます。必要に応じて湯を足します。',
    '小锅中用油将孜然粒炒香，拌入扁豆，轻压到喜欢的稠度。|Warm cumin in oil until fragrant. Stir into the lentils and mash to taste.|油でクミンを炒め、香りが出たら豆に混ぜ、好みのとろみにします。'
  ]],
  // 韩式野菜拌饭
  '4494c16aeef43c':[20,'lunch',{rice:130,spinach:55,carrot:40,mushroom:45,oil:4,paste:4},[
    '蔬菜洗净。胡萝卜和香菇切丝，菠菜切段。|Wash vegetables. Cut carrot and shiitake into strips and chop spinach.|野菜を洗い、にんじんとしいたけを細切りにし、ほうれん草を切ります。',
    '菠菜焯熟沥水，香菇和胡萝卜分别用少量油炒熟。|Blanch and drain spinach. Cook mushrooms and carrot separately in a little oil.|ほうれん草はゆでて水気を切り、しいたけとにんじんは別々に炒めます。',
    '米饭上分区铺好蔬菜，辣酱放在小碟中，按耐受程度蘸取。|Arrange vegetables over rice. Serve chili paste on the side and use only if tolerated.|ご飯に野菜を彩りよくのせ、コチュジャンは別添えにして体調に合わせます。'
  ]],
  // 无糖鲜奶茶
  '3c9f9bd756ee25':[8,'extra',{tea:2,water:120,milk:90},[
    '红茶放入滤网，注入刚烧开的水。|Put tea in a strainer and pour over freshly boiled water.|茶こしに紅茶を入れ、沸かしたての湯を注ぎます。',
    '浸泡约 2 分钟后移去茶叶，喜欢清淡口味可缩短时间。|Steep for about 2 minutes, or less for a lighter flavor, then remove the leaves.|約2分、軽めなら短めに蒸らし、茶葉を取り出します。',
    '倒入巴氏杀菌牛奶搅匀，不另加糖。牛奶本身含有乳糖。|Stir in pasteurized milk without adding sugar. Milk naturally contains lactose.|殺菌牛乳を混ぜます。砂糖は加えませんが、牛乳には乳糖が含まれます。'
  ]],
  // 蒸南瓜
  '36bb2955a56394':[20,'extra',{pumpkin:140},[
    '南瓜去皮去籽，切成约 2 厘米厚的块。|Peel and deseed pumpkin and cut into 2 cm pieces.|かぼちゃの皮と種を取り、厚さ2cmほどに切ります。',
    '平铺在浅盘里，等水开后放入蒸锅。|Spread on a shallow plate and put into a hot steamer.|浅い皿に並べ、蒸気が上がった蒸し器に入れます。',
    '蒸至中心一压就软，取出沥去积水即可。|Steam until the center yields easily. Drain any liquid before serving.|中心まで柔らかく蒸し、たまった水を切ります。'
  ]],
  // 草莓酸奶昔
  'd38055eb31b64a':[6,'extra',{berry:65,yogurt:85},[
    '草莓用流动水仔细洗净，再摘去果蒂。|Rinse strawberries well under running water, then hull.|いちごは流水でよく洗ってからへたを取ります。',
    '把草莓切小块，与无糖酸奶一起放入搅拌杯。|Chop the berries and put into a blender with plain yogurt.|小さく切り、プレーンヨーグルトと一緒にミキサーへ入れます。',
    '搅打至顺滑后倒入小杯，现做现喝。|Blend until smooth. Pour into a small glass and serve immediately.|滑らかになるまで混ぜ、小さなグラスに注いですぐに飲みます。'
  ]]
}
export const unitOf = key=>key==='egg'?'piece':['water','oil','broth','soy','milk'].includes(key)?'ml':'g'
export function portions(items,count){
  return Object.entries(items).map(([key,n])=>[key,Math.round(n*count*10)/10,unitOf(key)])
}
// 菜谱按一人份汇总，非菜谱只统计安排次数，避免把参考量当作采购净重。
export function shoppingList(planner,start,end,lookup){
  const totals=new Map()
  for(const [day,slots] of Object.entries(planner)){
    if(day<start || day>end) continue
    for(const {ids} of Object.values(slots)) for(const id of ids){
      const food=lookup(id)
      if(!food || food.hidden) continue
      const recipe=recipes[food.id]
      if(recipe){
        for(const [item,n,unit] of portions(recipe[2],1)){
          const key='item-'+item
          const sum=(totals.get(key)?.n||0)+n
          totals.set(key,{key,item,n:Math.round(sum*10)/10,unit})
        }
      }else{
        const key='food-'+id
        totals.set(key,{key,food,n:(totals.get(key)?.n||0)+1,unit:'meal'})
      }
    }
  }
  return [...totals.values()]
}
