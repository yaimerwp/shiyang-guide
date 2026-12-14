# 食养指南 · Shiyang Guide

[打开食养指南](https://food-guide.yaimerwp.chatgpt.site) · 用中文、English、日本語查食物，了解常见做法、单次份量和排餐频率。按手边的食材选一道菜，跟着步骤做，给一周安排三餐。

![南瓜小米粥与鸡蛋](public/garden.webp)

## 一条命令启动

在已安装 Docker 和 Compose 的电脑上，进入仓库目录运行

```sh
docker compose up -d --build
```

打开 [本机食养指南](http://127.0.0.1:8787/)。首次构建会拉取 Node 24 Alpine 基础镜像。一个容器提供前端、接口和 SQLite，无需安装 MySQL、Redis 或额外的 Node 依赖。默认仅监听本机。

也可以在已有 Git 和 Docker 的终端从零启动

```sh
git clone https://github.com/yaimerwp/shiyang-guide.git && cd shiyang-guide && docker compose up -d --build
```

## 可以做什么

- **食物百科**收录 1,430 条，包含 100 种基础食物、639 道中华餐饮、369 道世界料理与 322 款饮品。支持三语名称、常用别名与部分当地语言搜索。
- **饮食建议**展示等级、每次份量、频率示例、烹饪或点单提示。可按反酸、胀气或乳糖敏感调整提示，过滤不想看到的配方特征，或将某道菜设为忌口。
- **包装计算**按实际份量和每 100 克或毫升的标签换算糖、钠、咖啡因、蛋白质、碳水化合物、脂肪和热量。包装中缺失的数值需向厂商核实。
- **我的收藏**在百科分类栏的第一项，可以按食物类别继续筛选。菜谱和百科共用收藏状态。手机上点右上角头像切换语言，平板与电脑在顶栏切换。
- **菜谱**提供 24 道三语食谱，可按食材、餐次、15 分钟内或收藏筛选。切换 1–8 人份会换算每项食材用量，做完一步即可勾选。进度保存在当前浏览器里。
- **饮食日历**按周查看早餐、午餐、晚餐与加餐，可以从食物详情或菜谱加入，支持一键补齐所选日期的空白餐次。可逐餐标记餐后感受。
- **我的时间**支持添加、编辑、删除日程，按开始时间排序。收藏、日历、偏好和时间表只保存在当前浏览器下的当前站点，清除站点数据会丢失这些记录。
- **管理后台**可检索条目、调整份量与频率、修改建议等级、添加菜谱的教学视频链接、隐藏和恢复条目，还能检查新版本和重启应用。普通访客无须注册。

## 管理与部署

点击右上角头像，选择「管理员登录」。没有设置密码时，首次启动会在数据目录生成随机管理密码。仅在自己控制的终端读取，勿在公开讨论里粘贴。

```sh
docker compose exec guide cat /data/initial-admin.txt
```

可以参照 [.env.example](.env.example) 设置 `.env`，随后执行 `docker compose up -d`。应用接受 12 至 256 个字符的管理密码。修改后旧会话失效。手动指定的密码优先于初始密码，移除环境变量会保留数据库中的现有密码。

| 配置 | 默认行为 |
| --- | --- |
| `BIND_ADDRESS` | `127.0.0.1`，如需局域网访问可改为 `0.0.0.0` |
| `PORT` | 宿主机端口 `8787` |
| `PUBLIC_ORIGIN` | 反向代理时填写完整外部源，如 `https://food.example.org`，不要带路径 |
| `ADMIN_PASSWORD` | 为空时首次启动随机生成 |
| `HTTPS_PROXY` | 按需填写容器能访问的代理地址，供版本检查与下载使用 |

公网部署时通过 HTTPS 反向代理访问，设置 `PUBLIC_ORIGIN` 并保留原始 Host。应用部署在域名根路径。独立数据卷 `guide-data` 挂载到 `/data`，包含后台配置、账号、会话和已下载的应用版本。备份时先停止容器，完整保留数据卷，恢复后再启动。请妥善保管备份。`docker compose down -v` 会删除数据卷。

管理入口点击「检查更新」后，网站只接受本仓库发布且签名匹配的应用包。安装成功后自动重启，启动失败回退到前一个应用版本。更新不需要 Docker 套接字。运行时、容器基础镜像或启动器变更仍需更新源码与镜像。详见[维护说明](docs/maintenance.md)。

## 本地开发

需要 Node.js 24 或更高版本。以下命令使用内置模块，不用执行 `npm install`。

```sh
npm test
npm start
```

本地默认使用 `data/` 和 `127.0.0.1:8787`。可用 `DATA_DIR`、`HOST`、`PORT` 调整。静态托管使用 `node scripts/build.mjs --static`，将生成的 `dist/` 部署到域名根目录。静态版提供查询、偏好和个人规划，管理后台与在线更新需要运行服务端。

## 饮食依据和局限

这是普通成年人的饮食参考。分级来自常见配方特征，具体份量和次数是菜单示例，没有把某一道菜的频率当作临床安全上限。酒精和可能生食的做法默认不排入菜单，可以改选充分加热的做法。配方、过敏原和个人反应存在差异。已知过敏或医生要求禁食时，请遵循专业建议，点单前核实配料。

饮食与胃部症状可参考 [NIDDK 胃炎与饮食](https://www.niddk.nih.gov/health-information/digestive-diseases/gastritis-gastropathy/eating-diet-nutrition)、[反流](https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/eating-diet-nutrition)、[胀气](https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/eating-diet-nutrition)和 [WHO 健康饮食](https://www.who.int/news-room/fact-sheets/detail/healthy-diet)。食物安全参考 [FDA 过敏原](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) 与 [CDC 食品安全](https://www.cdc.gov/food-safety/foods/safer-food-choices.html)。

300 张本地 AI 摄影风格示意图由同类食物共用，不代表特定商户的商品、配料或实物份量。另有分类图标与首页插画，详见[生成提示词](docs/image-prompts.md)。线性图标沿用 [Lucide 许可](public/LUCIDE-LICENSE.txt)。

## English

A self-hosted food guide with 1,430 entries, including 322 drinks. Search in Chinese, English or Japanese. Scale any of 24 recipes for 1–8 servings, check off steps and plan meals. Your favorites and cooking progress stay in your browser. Run `docker compose up -d --build` and open [the guide](http://127.0.0.1:8787/). The portion and frequency examples are general guidance for adults. Confirm ingredients and individual restrictions with a healthcare professional.

## 日本語

1,430 件の食品・料理・飲み物を中国語・英語・日本語で検索できます。24 品のレシピは 1〜8 人分に調整できます。調理の進み具合や献立、お気に入りはブラウザに保存されます。`docker compose up -d --build` で起動し、[ガイドを開きます](http://127.0.0.1:8787/)。量と頻度は成人向けの一例です。アレルギーや食事制限については原材料を確認し、医師の指示に従ってください。
