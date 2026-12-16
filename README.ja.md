<p align="center"><a href="README.md">简体中文</a>　·　<a href="README.en.md">English</a>　·　<strong>日本語</strong></p>

<p align="center">
  <img src="docs/assets/shiyang.webp" width="100%" alt="食養ガイド · Shiyang Guide">
</p>

<p align="center"><strong>胃の調子を気にしながら、食品選びや献立作りに使える三か国語の食事ガイドです。</strong></p>
<p align="center">全 1,755 件　·　うち飲み物 480 件　·　レシピ 25 品</p>

<p align="center">
  <a href="https://food-guide.yaimerwp.chatgpt.site/"><img src="docs/assets/demo-ja.svg" width="140" alt="試してみる"></a>&nbsp;&nbsp;<a href="docs/deployment.ja.md"><img src="docs/assets/deploy-ja.svg" width="140" alt="導入ガイド"></a>
</p>

<p align="center"><a href="#食養ガイドについて">食養ガイドについて</a>　·　<a href="#目安と出典">目安と出典</a>　·　<a href="docs/user-guide.ja.md">使い方</a>　·　<a href="docs/admin.ja.md">管理画面</a>　·　<a href="docs/maintenance.md">開発・保守（中文）</a></p>

## 食養ガイドについて

**食養ガイド** は、成人向けの食べ物図鑑と献立カレンダーをまとめたアプリです。胃の調子が気になるときも、外食や買い物、家族の食事を考えるときも、よく使われる材料や量、頻度の目安を確認して、料理をカレンダーに追加できます。

<table>
  <tr>
    <td width="33%" valign="top">
      <img src="public/photos/b01.webp" width="100%" alt="かぼちゃと粟のおかゆ"><br>
      <strong>朝食の量を決める</strong><br>
      1回の量と頻度の例を見て、自分に合う量に調整します。
    </td>
    <td width="33%" valign="top">
      <img src="public/photos/p26.webp" width="100%" alt="ボトル入りのラテ"><br>
      <strong>お店で選ぶ</strong><br>
      「ネスカフェ」で検索し、表示から1本分の糖類を計算します。
    </td>
    <td width="33%" valign="top">
      <img src="public/photos/c12.webp" width="100%" alt="豚スペアリブのスープ"><br>
      <strong>二人分の夕食を作る</strong><br>
      材料を2人分に換算し、終わった手順に印を付けます。
    </td>
  </tr>
</table>

### 料理を探して献立を立てる

- **食べ物図鑑**　日本語、中国語、英語で検索できます。食材、中華料理の地域、世界の料理、食べ方の目安で絞り込み、お気に入りや避けるものを登録できます。
- **市販食品**　お菓子、即席食品、缶詰、お茶、コーヒー、乳製品など325件を収録。手元の表示を入力して、糖類やナトリウム、カフェインなど7項目を実際に食べる量に換算できます。
- **レシピと月間カレンダー**　材料を1〜8人分に調整できます。季節の行事に合わせた料理を選べます。朝食、昼食、夕食、間食を4色の点で示し、献立の空欄を埋めたり、候補を1食ずつ入れ替えたり、週間買い物リストを作ったりできます。食後の調子や予定も記録できます。

### 利用と導入

[オンライン版](https://food-guide.yaimerwp.chatgpt.site/)は登録不要でスマートフォン、タブレット、パソコンで使えます。お気に入り、除外項目、設定、調理の進み具合、献立、予定は現在のブラウザのこのサイトに保存されます。端末間では同期されず、サイトデータを消去すると記録も消えます。アイコンから **バックアップと復元** を開くと書き出しや復元前の確認ができます。

[Docker Compose のコマンド一つで導入](docs/deployment.ja.md)できます。画面、API、SQLite が一つのコンテナで動作します。[管理画面](docs/admin.ja.md)では量、頻度、目安の変更、項目の非表示、動画リンクの登録、署名付き更新の確認、再起動ができます。

## 目安と出典

**4段階の読み方**　🟢 普段通り　🟡 控えめに　🟠 少なめに　🔴 避ける

一般的な調理法や糖、塩分、脂質、カフェインなどの特徴と、利用者の設定を組み合わせて表示します。例えば無糖のラテでも、胸やけの設定を選ぶとカフェインに応じて表示が変わります。酒類、生食の可能性がある食品、ご自身で除外した食品は献立に入りません。

**量と頻度の考え方**　各料理の量と回数は、本プロジェクトが成人の献立例として設定しています。資料は一般的な食事の原則や症状のきっかけを示しています。体の反応には個人差があり、「週1〜2回」という目安から個人の安全な上限を判断することはできません。

> [!IMPORTANT]
> このガイドは診断や治療の代わりにはなりません。医師の指示に従い、既知のアレルゲンを避けてください。タグには限りがあるため、購入や注文の前に原材料を確認してください。350枚のAI生成画像は同類の食品のイメージです。実際の包装、量、配合は商品をご確認ください。

**参考資料**　[NIDDK 胃炎と食事](https://www.niddk.nih.gov/health-information/digestive-diseases/gastritis-gastropathy/eating-diet-nutrition) · [逆流](https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/eating-diet-nutrition) · [お腹の張り](https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/eating-diet-nutrition) · [WHO 健康的な食事](https://www.who.int/news-room/fact-sheets/detail/healthy-diet) · [FDA 栄養表示](https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label) · [食物アレルギー](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) · [CDC 食品の安全](https://www.cdc.gov/food-safety/foods/safer-food-choices.html) · [調理温度](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)

---

<p align="center"><a href="docs/user-guide.ja.md">使い方</a>　·　<a href="docs/deployment.ja.md">Docker 導入</a>　·　<a href="docs/admin.ja.md">管理画面</a>　·　<a href="https://github.com/yaimerwp/shiyang-guide/releases">リリース</a></p>
