// 三列分别对应中文、英文、日文。食物的名称与页面文案使用相同顺序。
const dictionary = `
sample|排餐示例|Sample plan|献立例
similar|同类示意图|Illustration only|同類のイメージ
personalBlock|个人忌口|On your avoid list|自分の除外リスト
possible|配方可能引起不适|Possible triggers|体調に影響する可能性
unknown|未知|Unknown|不明
unverified|具体成分未知，请核对实际标签|Check the label for exact ingredients|詳細な原材料は表示で確認
loading|正在加载目录|Loading foods|食品を読み込み中
unavailable|该条目暂不可用|Food unavailable|この食品は表示できません
offline|后台设置暂未加载，当前显示基础目录，仅供查阅。|Custom settings unavailable. Showing the base catalog in read-only mode.|管理設定を読み込めないため、基本の図鑑を閲覧専用で表示しています。
recordConflict|其他页面已修改这条记录。已保留新记录，请核对后再操作。|Another tab changed this record. Review the latest entry and try again.|別のタブで変更されました。最新の内容を確認してください。
backup|备份与恢复|Backup & restore|バックアップと復元
exportFile|导出备份|Export backup|書き出す
importFile|选择备份文件|Choose backup|ファイルを選択
backupWarning|文件含个人记录，请妥善保管。导入前可以预览。|Keep this file private. Preview before restoring.|個人情報を含むため大切に保管してください。復元前に確認できます。
replaceWarning|恢复会替换当前浏览器内的全部记录，建议先导出。|Restoring replaces all local records. Export a copy first.|復元すると現在の記録が置き換わります。先に書き出してください。
restore|确认替换并恢复|Replace and restore|上書きして復元
invalidRecord|备份格式或内容有误，未更改记录。|Invalid backup. No records changed.|形式または内容が無効です。記録は変更されていません。
share|复制链接|Copy link|リンクをコピー
copied|链接已复制|Link copied|コピーしました
undo|撤销|Undo|元に戻す
undone|已撤销|Undone|元に戻しました
addedTo|已加入|Added to|追加しました
serving|每份|Per serving|1食あたり
servingSize|每份用量|Serving size|1食分の量
energyUnit|能量单位|Energy unit|エネルギー単位
shopping|本周购物清单|Weekly shopping list|週間買い物リスト
shoppingNote|每道菜每餐按 1 人份合计。没有菜谱的条目只列名称和餐数。|One serving per recipe per meal. Other foods show meal counts only.|1品1食につき1人分で合計。レシピがない食品は食数を表示します。
replaceMeal|换一组|Swap|入れ替え
previewDay|预览空白餐次|Review empty meals|空き枠を確認
brand|食养指南|Food Guide|食養ガイド
language|语言|Language|言語
browse|食物百科|Food guide|食べ物図鑑
calendar|饮食日历|Meal planner|食事カレンダー
routine|我的时间|My routine|スケジュール
favorites|我的收藏|Favorites|お気に入り
book|菜谱|Recipes|レシピ
recipeTitle|今日菜谱|Recipe collection|今日のレシピ
recipeSearch|搜索菜谱或食材|Search recipes or ingredients|料理名・食材で検索
quick|15 分钟内|15 min or less|15分以内
cookTime|分钟|min|分
recipeLink|查看做法|View recipe|レシピを見る
cookNow|做法|Recipe|作り方
backFood|返回详情|Back to details|詳細に戻る
ingredients|所需食材|Ingredients|材料
steps|烹饪步骤|Instructions|作り方
serves|人份|servings|人分
piece|个|pcs|個
less|减少一人份|One fewer serving|1人分減らす
plus|增加一人份|One more serving|1人分増やす
finish|已完成|Done|完了
tutorial|观看教学视频|Watch tutorial|動画を見る
videoLink|教学视频链接（可选）|Video URL (optional)|動画のURL（任意）
recipeNote|用量按人数换算，烹饪时间为估计值。|Quantities scale with servings. Times are estimates.|人数に応じて分量を換算します。調理時間は目安です。
noRecipe|未找到合适的菜谱|No matching recipes|該当するレシピがありません
title|今天要吃点什么？|What to eat today?|今日は何を食べる？
hint|搜索食物、菜品、饮品…|Food or drink…|料理・飲み物を検索…
searchFav|搜索我的收藏|Search favorites|お気に入りを検索
search|搜索|Search|検索
categories|食物分类|Categories|カテゴリー
all|全部食物|All foods|すべて
drinks|全部饮品|Drinks|飲み物
grain|主食谷物|Grains & staples|ご飯・パン・麺
veg|蔬菜菌菇|Veggies|野菜・きのこ
fruit|新鲜水果|Fruit|果物
meat|肉类蛋类|Meat & eggs|肉・卵
fish|水产海鲜|Seafood|魚介類
bean|豆类坚果|Beans & nuts|豆・ナッツ
soup|汤羹锅物|Soups & pots|スープ・鍋
snack|零食小吃|Snacks|軽食
market|商超食品|Groceries|市販食品
packed|商超包装|Packaged|市販品
otherFoods|其他|Other|その他
shelves|全部品类|All categories|全種類
allSnacks|全部零食|All snacks|全ての軽食
allRegions|全部地区|All regions|全地域
allLevels|全部等级|All levels|全ランク
crisps|薯片膨化|Crisps & puffs|ポテトチップス類
biscuits|饼干曲奇|Cookies|ビスケット
candy|糖果巧克力|Candy|チョコ・あめ
fruitNut|坚果果干|Nuts & fruit|ナッツ・果物
savory|肉干辣条|Savory snacks|おつまみ
bakery|糕点冰品|Cake & ice cream|菓子・アイス
breakfastBox|早餐谷物|Cereal & bars|シリアル類
instant|方便速食|Quick meals|即席食品
cans|罐头熟食|Canned & deli|缶詰・総菜
shopCoffee|商超咖啡|Store coffee|市販コーヒー
shopTea|包装茶饮|Packaged tea|市販のお茶
shopMilk|乳品豆乳|Milk & soy|乳製品・豆乳
shopSoda|汽水气泡水|Soft drinks|炭酸飲料
shopEnergy|运动功能|Sports & energy|スポーツ・エナジー
shopJuice|包装果汁|Juice drinks|市販ジュース
shopWater|瓶装水|Bottled water|ボトル水
labelRead|选购时看什么|What to check|選ぶポイント
packNote|按常见配方归类，地区、口味和规格可能不同。请核对手中的包装。|Based on typical recipes. Check your pack for the exact variety, market and size.|一般的な配合による分類です。地域や種類、容量によって異なるため手元の表示をご確認ください。
packSize|实际食用量|Amount used|飲食する量
labelBase|标签基准|Label basis|表示の基準量
perLabel|标注含量|Label value|表示量
sweet|烘焙甜品|Desserts|スイーツ
treats|零食甜品|Snacks & sweets|おやつ
asia|中华菜系|Chinese cuisine|中華料理
global|世界美食|World cuisine|世界の料理
coffee|咖啡|Coffee|コーヒー
water|水|Water|水
milk|奶类饮品|Milk & dairy|ミルク類
tea|茶饮|Tea|お茶
boba|奶茶|Milk tea|ミルクティー
juice|果蔬汁|Juices|ジュース
soda|汽水|Soda|炭酸飲料
alcohol|含酒精|Alcohol|アルコール
other|其他饮品|Other drinks|その他の飲料
region|全部菜系|All cuisines|全地域
world|通用|International|各国共通
cn|中式家常|Chinese|中国各地
sc|川渝菜|Sichuan & Chongqing|四川・重慶
gd|粤菜|Cantonese|広東
hn|湘菜|Hunan|湖南
js|苏菜|Jiangsu|江蘇
zj|浙菜|Zhejiang|浙江
sd|鲁菜|Shandong|山東
fj|闽菜|Fujian|福建
ah|徽菜|Anhui|安徽
north|北方菜|Northern China|華北・東北
nw|西北菜|Northwest China|中国西北
yun|云贵桂|Southwest China|中国南西
jp|日本料理|Japan|日本
kr|韩国料理|Korea|韓国
sea|东南亚|Southeast Asia|東南アジア
sa|南亚|South Asia|南アジア
eu|欧洲|Europe|ヨーロッパ
na|北美|North America|北米
la|拉美|Latin America|中南米
me|中东|Middle East|中東
af|非洲|Africa|アフリカ
oc|大洋洲|Oceania|オセアニア
any|全部|All|すべて
short_any|全部|All|全て
short_regular|可以|Often|通常
short_moderate|适量|Some|適量
short_limit|少吃|Less|少量
short_limitD|少喝|Less|少量
short_avoid|避免|Avoid|避ける
regular|可以吃|Regular|普段通り
moderate|适量吃|Moderate|控えめに
limit|少吃|Limit|少なめに
avoid|避免食用|Avoid|避ける
regularD|可以喝|Regular|普段通り
moderateD|适量喝|Moderate|控えめに
limitD|少喝|Limit|少なめに
avoidD|避免饮用|Avoid|避ける
waterOften|按需分次|As needed|こまめに
daily|每天 1 次|Once a day|1日1回
twice|每天 1–2 次|1–2 times a day|1日1〜2回
week3|每周 2–3 次|2–3 times a week|週2〜3回
week2|每周 1–2 次|1–2 times a week|週1〜2回
week|每周 1 次|Once a week|週1回
month|每月 1–2 次|1–2 times a month|月1〜2回
none|不安排|Skip|予定に入れない
frequency|频率示例|Example frequency|頻度の例
amount|每次参考量|Example serving|1回の量の目安
each|每次|Per serving|1回
filters|筛选|Filters|絞り込み
rating|建议等级|Guidance level|おすすめ度
short_general|日常|Default|通常
short_reflux|反酸|Reflux|胸やけ
short_bloat|胀气|Bloating|お腹の張り
short_lactose|乳糖|Lactose|乳糖
omit|排除|Hide|除外する項目
filterSafety|标签可能不全，有过敏或忌口请核对配料。|Tags may be incomplete. Check ingredients for allergens and restrictions.|タグには限りがあります。アレルギーや食事制限がある方は原材料をご確認ください。
nutrient|营养成分|Nutrient|栄養成分
calcTitle|包装换算|Label calculator|栄養表示の換算
regionLabel|菜系|Cuisine|地域
reset|重置|Reset|リセット
apply|查看结果|Show results|結果を見る
more|加载更多|Load more|もっと見る
top|回到顶部|Back to top|先頭へ
type|细分类别|Food type|種類
profile|饮食偏好|Dietary preferences|食事の設定
general|日常饮食|Everyday|普段の食事
reflux|关注反酸|Reflux triggers|胸やけに配慮
bloat|容易胀气|Gas & bloating|お腹の張り
lactose|关注乳糖|Lactose sensitivity|乳糖に配慮
profileNote|选中的模式会提示常见诱因。每个人反应不同，无需一律忌口。|These settings flag possible triggers. Tolerance varies by person.|起こりやすい症状に合わせて表示します。反応には個人差があります。
exclude|过滤含以下特征的条目|Hide entries tagged with|以下を除外
excluded|我的忌口|My exclusions|避けるもの
block|设为忌口|Avoid|避ける
unblock|移出忌口|Remove exclusion|除外を解除
blockNote|你已设置为忌口，不会加入推荐菜单。|You excluded this item from meal suggestions.|献立の候補から除外しました。
spicy|辛辣|Spicy|辛味
oily|油脂较多|Rich|脂質多め
fried|油炸煎制|Fried|揚げ・焼き物
salt|偏咸|Salty|塩分多め
sugar|游离糖|Free sugars|遊離糖
acid|偏酸|Acidic|酸味
raw|可能生食|May be raw|生食の可能性
gas|可能产气|May cause gas|ガスが出やすい
dairy|含乳|Dairy|乳成分
caffeine|咖啡因|Caffeine|カフェイン
fizzy|含气|Carbonated|炭酸
mint|薄荷|Mint|ミント
chocolate|巧克力|Chocolate|チョコ
processed|加工食品|Processed food|加工食品
how|怎么吃更合适|Serving tips|食べ方の工夫
howD|怎么喝更合适|Drink tips|飲み方の工夫
why|按常见配方估计|Typical recipe|一般的なレシピ
advice|份量和频率仅为普通成人的排餐示例，按实际配料、总摄入和个人感受调整。|Servings and timing are examples for adults. Adjust for ingredients, overall intake and tolerance.|量と頻度は成人の献立例です。原材料や一日の食事量、体調に合わせて調整してください。
safety|已知过敏或医嘱禁食的食物请勿食用。配料标签不完整，点餐前请核实。|Avoid known allergens and foods your clinician has ruled out. Tags are incomplete. Check ingredients before ordering.|アレルギーや医師の指示で禁止された食品は避けてください。タグは網羅的ではありません。原材料をご確認ください。
source|建议依据与说明|Sources & guidance|目安と出典
illustration|AI 同类示意图|AI category illustration|AIによる同類のイメージ
disclaimer|饮食建议仅供参考|General guidance|食事の目安
empty|没有找到匹配的食物|No matching foods|該当する食品がありません
clear|清除筛选|Clear filters|条件をクリア
noFav|还没有收藏的食物|No favorites yet|お気に入りはまだありません
addFav|加入收藏|Add to favorites|お気に入りに追加
delFav|取消收藏|Remove from favorites|お気に入りを解除
added|已收藏|Saved to favorites|追加しました
removed|已取消收藏|Removed from favorites|解除しました
plan|加入日历|Plan meal|予定に追加
day|日期|Date|日付
today|今天|Today|今日
prev|上个月|Previous month|前の月
next|下个月|Next month|次の月
pickMonth|选择月份|Choose month|年月を選択
festival|节日餐桌|Holiday pick|季節の一品
monthPlan|本月已安排|Days planned|今月の予定
dayUnit|天|days|日
meal|餐次|Meal|食事
breakfast|早餐|Breakfast|朝食
lunch|午餐|Lunch|昼食
dinner|晚餐|Dinner|夕食
extra|加餐|Snack|間食
ideas|推荐搭配|Meal ideas|おすすめの献立
makeDay|填充空白餐次|Fill empty meals|空の食事欄を埋める
addFood|添加食物|Add food|食品を追加
note|餐后感受|How did you feel?|食後の調子
ok|舒适|Comfortable|快適
heartburn|反酸|Heartburn|胸やけ
gasNote|腹胀|Bloated|膨満感
unsure|未记录|Not logged|未記録
saved|已保存|Saved|保存しました
pinned|已加入饮食日历|Added to meal planner|予定に追加しました
dupe|这个餐次已经有了|Already in this meal|追加済みです
schedule|日常时间表|Daily schedule|毎日の予定
addTime|添加时间|Add event|予定を追加
start|开始时间|Start|開始
end|结束时间（可选）|End (optional)|終了（任意）
event|事项|Event|予定
morning|起床|Wake up|起床
bed|休息|Bedtime|就寝
duplicate|复制|Copy|複製
personal|仅保存在此浏览器|Saved in this browser only|このブラウザにのみ保存
edit|编辑|Edit|編集
delete|删除|Delete|削除
confirm|确认删除？|Delete this entry?|削除しますか？
cancel|取消|Cancel|キャンセル
close|关闭|Close|閉じる
save|保存|Save|保存
home|浏览食物|Explore foods|食品を見る
account|用户菜单|User menu|ユーザーメニュー
guest|普通用户|User|一般ユーザー
admin|管理后台|Administration|管理画面
adminRole|管理员|Administrator|管理者
login|管理员登录|Admin sign-in|管理者ログイン
logout|切换为普通用户|Switch to user|一般ユーザーに戻る
password|管理密码|Administrator password|管理パスワード
sign|登录|Sign in|ログイン
invalid|登录失败或尝试过多，请稍后再试|Sign-in failed or too many attempts. Try again later.|ログインに失敗しました。しばらくしてからお試しください。
manage|食物管理|Manage foods|食品管理
maintenance|系统维护|Maintenance|システム管理
hidden|已隐藏|Hidden|非表示
hide|隐藏此条目|Hide this entry|この項目を非表示
recover|恢复原设置|Restore defaults|初期設定に戻す
default|按默认规则|Automatic|自動
checkUpdate|检查更新|Check for updates|更新を確認
upgrade|更新并重启|Update and restart|更新して再起動
restart|重启网站|Restart site|再起動
restarting|正在重启，请稍等…|Restarting…|再起動中…
confirmRestart|会短暂中断服务，确定继续吗？|This briefly interrupts service. Continue?|一時的にサービスを停止します。続けますか？
latest|已是最新版本|Up to date|最新です
busy|处理中…|Working…|処理中…
failed|操作未完成，请检查连接后重试|Could not complete this action. Check the connection and retry.|処理できませんでした。接続を確認して再試行してください。
retry|重试|Retry|再試行
back|返回|Back|戻る
recipe|做法|Method|作り方
otherChoice|也可以试试|You might also like|こちらもおすすめ
summary|本周已安排|Planned this week|今週の予定
times|次|times|回
labelCalc|按包装计算含量|Calculate from the label|表示から計算
per100|每 100|Per 100|100
total|合计|Total|合計
volume|实际份量|Serving size|実際の量
sugars|糖|Sugar|糖類
carbs|碳水化合物|Carbohydrates|炭水化物
protein|蛋白质|Protein|たんぱく質
fat|脂肪|Fat|脂質
energy|热量|Energy|エネルギー
sodium|钠|Sodium|ナトリウム
storageFail|浏览器无法保存，请检查可用空间或隐私设置。|Could not save. Check browser storage and privacy settings.|保存できません。空き容量または設定を確認してください。
`
const strings = Object.fromEntries(dictionary.trim().split('\n').map(line=>{
  const [key,...texts] = line.split('|')
  return [key,texts]
}))
export const langs = ['zh','en','ja']
export const labels = ['简体中文','English','日本語']
export const translate = (locale, key) => strings[key]?.[locale] ?? key
export const stringTable = strings
