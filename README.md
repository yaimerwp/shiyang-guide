<p align="center"><strong>简体中文</strong>　·　<a href="README.en.md">English</a>　·　<a href="README.ja.md">日本語</a></p>

<p align="center">
  <img src="docs/assets/shiyang.webp" width="100%" alt="食养指南 · Shiyang Guide">
</p>

<p align="center"><strong>一本关注胃部感受的日常饮食百科，帮你选食物、读包装、安排三餐。</strong></p>
<p align="center">共收录 1,755 条　·　含 480 款饮品　·　25 道分步菜谱</p>

<p align="center">
  <a href="https://food-guide.yaimerwp.chatgpt.site/"><img src="docs/assets/demo-zh.svg" width="140" alt="在线体验"></a>&nbsp;&nbsp;<a href="docs/deployment.md"><img src="docs/assets/deploy-zh.svg" width="140" alt="一键部署"></a>
</p>

<p align="center"><a href="#系统介绍">系统介绍</a>　·　<a href="#建议依据与使用范围">建议依据与使用范围</a>　·　<a href="docs/user-guide.md">前台使用</a>　·　<a href="docs/admin.md">后台管理</a>　·　<a href="docs/maintenance.md">开发与维护</a></p>

## 系统介绍

**食养指南** 是一款支持中文、英语和日语的饮食查询与排餐工具。外出点菜时，可以查常见做法和配料特征。在家做饭时，可以按人数换算食材，把菜谱放进月历。每餐过后还能记下自己的感受，回看哪些吃法更适合自己。

<table>
  <tr>
    <td width="33%" valign="top">
      <img src="public/photos/b01.webp" width="100%" alt="南瓜小米粥"><br>
      <strong>早饭吃多少</strong><br>
      查南瓜小米粥，看每次份量和频率示例。
    </td>
    <td width="33%" valign="top">
      <img src="public/photos/p26.webp" width="100%" alt="瓶装拿铁"><br>
      <strong>逛超市怎么选</strong><br>
      搜「雀巢拿铁」，按瓶身标签算整瓶含糖量。
    </td>
    <td width="33%" valign="top">
      <img src="public/photos/c12.webp" width="100%" alt="玉米排骨汤"><br>
      <strong>晚餐怎么做</strong><br>
      点开排骨汤的「做法」，换算两人份，逐步勾选。
    </td>
  </tr>
</table>

### 从查食物到排三餐

- **食物百科**　按食材、中华菜系、世界料理或食用等级筛选。百科和菜谱共用收藏。设为忌口的食物会自动从排餐候选中移除。
- **商超食品**　325 条包装食品与饮品涵盖零食、速食、罐头、瓶装茶、咖啡和乳品。输入包装标注值和实际份量，可换算糖、钠、咖啡因等七项含量。
- **菜谱与月历**　菜谱支持 1–8 人份。点中西节日看当日菜品，四色圆点区分早餐、午餐、晚餐和加餐。可以补齐当天空白餐次，逐餐替换预览中的搭配，生成可勾选的每周购物清单，记录餐后感受，在「我的时间」里安排作息。

### 使用与部署

[在线体验](https://food-guide.yaimerwp.chatgpt.site/)无需注册，适配手机、平板和电脑。收藏、忌口、饮食偏好、菜谱进度、日历和作息只保存在当前浏览器的当前站点。换设备不会自动同步，清除站点数据会删除这些记录。可在头像下的 **备份与恢复** 导出或预览并恢复备份。

[自行部署](docs/deployment.md)用一条 Docker Compose 命令启动。前端、接口和 SQLite 在同一容器中运行，无需外置数据库。[管理后台](docs/admin.md)可调整份量、频率和等级，隐藏条目、添加教学视频链接，也支持检查签名更新和重启。

## 建议依据与使用范围

**四档提示怎么读**　🟢 可以吃　🟡 适量吃　🟠 少吃　🔴 避免食用

系统根据常见做法、糖、盐、油脂和咖啡因等配方特征分级，再结合你对反酸、胀气和乳糖的关注调整提示。比如同一杯无糖拿铁，切到「反酸」后，系统会因为咖啡因提示少喝。含酒精饮品、可能生食的条目和个人忌口默认不参与排餐。

**份量与频率从哪里来**　单品显示的克数和次数是本项目的成人菜单示例。公开资料提供一般饮食原则和常见诱因，个人反应会有差异。比如「每周 1–2 次」只能用来安排菜单，不能据此判断某个人的安全上限。

> [!IMPORTANT]
> 饮食指南不能代替诊断或治疗。请遵循医嘱，避开已知过敏原。标签可能不全，点餐或购买前请核对实际配料。350 张 AI 同类示意图用于辨认食物，具体包装、份量和配方以实物为准。

**参考资料**　[NIDDK 胃炎与饮食](https://www.niddk.nih.gov/health-information/digestive-diseases/gastritis-gastropathy/eating-diet-nutrition) · [反流诱因](https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/eating-diet-nutrition) · [胀气与饮食记录](https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/eating-diet-nutrition) · [WHO 健康饮食](https://www.who.int/news-room/fact-sheets/detail/healthy-diet) · [FDA 食品标签](https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label) · [食物过敏](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) · [CDC 食品安全](https://www.cdc.gov/food-safety/foods/safer-food-choices.html) · [烹饪温度](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)

---

<p align="center"><a href="docs/user-guide.md">前台使用指南</a>　·　<a href="docs/deployment.md">Docker 部署</a>　·　<a href="docs/admin.md">后台管理</a>　·　<a href="https://github.com/yaimerwp/shiyang-guide/releases">版本记录</a></p>
