[项目首页](../README.md)　/　[部署指南](deployment.md)　/　[前台使用](user-guide.md)　/　[后台管理](admin.md)

# 开发与维护

## 本地开发和静态部署

需要 Node.js 24 或更高版本。应用使用内置模块，可以直接运行。

```sh
npm test
npm start
```

默认使用 `data/` 和 [127.0.0.1:8787](http://127.0.0.1:8787/)。可用 `DATA_DIR`、`HOST`、`PORT` 调整。静态托管执行 `node scripts/build.mjs --static`，将 `dist/` 部署到域名根目录。静态版保留查询、个人规划、筛选和菜谱。后台和在线更新需要运行服务端。

## 数据和图片

`catalog/` 下的 UTF-8 文本每行一条，前十个字段使用竖线分隔。

```text
固定ID|中文名|English|日本語|分类|地区|份量|特征|图片编号|检索别名
```

分类、地区、标签与频率在 [model.js](../public/model.js) 定义。常见配方只标注已知特征，空字段不代表无过敏原。份量使用整数克或毫升。图片位于 `public/photos/`，编号与文件名一致。1.3 起首列固定为 14 位小写十六进制 ID，已保留所有旧编号。新增食物可用 `node -p "require('node:crypto').randomBytes(7).toString('hex')"` 生成，改名或移动条目时保留原 ID。改中文名后同步检查首页推荐、搜索别名、节日推荐和自动填餐中的名称引用。

商超条目在 [market.txt](../catalog/market.txt)，第十一列使用 `shelves` 中的货架分类。建议份量与等级按同类配方估计。标签值由访客从实物抄录，默认不填。换算按「标签标注含量 × 实际食用量 ÷ 标签基准量」，分子与分母使用同一种重量或体积单位。商品示例可参考[雀巢](https://www.nestle.com.cn/media/pressreleases/20210304-nestle-launches-new-ready-to-drink-product-sakura-souffle-smoovlatte-in-china)、[农夫山泉](https://www.nongfuspring.com/mobile/goods/detail-all.html?id=1&pid=2)、[雪碧](https://www.coca-cola.com/cn/zh/brands/sprite)、[芬达](https://www.coca-cola.com/cn/zh/brands/fanta)和[亿滋](https://www.mondelezinternational.com/china/)。产品名供检索，不代表与品牌存在合作关系，实际配方和在售情况请向厂商确认。

目前有 100 种基础食物、639 道中华餐饮、369 道世界料理、322 条常规饮品和 325 条商超记录。商超记录含 158 条饮品。总数为 1,755，其中饮品 480 条。分类数允许交叉。350 张同类示意图及封面详见[生成提示词](image-prompts.md)。线性图标沿用 [Lucide 许可](../public/LUCIDE-LICENSE.txt)。

发布前执行 `npm test`。新增图片或修改总数时需同步更新测试、说明和三语文案。抽查过的地区菜式参考包括[日本农林水产省](https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/6156/index.html)、[西班牙旅游局](https://www.spain.info/en/recipe/paella/)与[联合国教科文组织](https://ich.unesco.org/en/RL/ceebu-jn-the-culinary-art-of-senegal-01748)。

## 月历和节日

[月历](../public/calendar.js)按本地自然日排餐，周一为每周首日。中国传统节日采用 [lunar-javascript 1.7.4](https://github.com/6tail/lunar-javascript) 离线计算的 1900–2100 年公历日期，运行时无外部依赖。[日期表](../public/festival-dates.js)按春节、元宵、清明、端午、七夕、中秋、重阳、冬至的顺序存储，每年一行。除夕取春节前一天。复活节以西方公历算法计算，感恩节按美国日期。不同节日可以在同一天出现。

核对数据可查[香港天文台年历](https://www.hko.gov.hk/en/gts/astron2026/almanac2026_index.htm)、[2027 年节假日资料](https://www.labour.gov.hk/chs/news/latest_holidays2027.htm)、[美国联邦节日](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/)和[西方复活节日期](https://www.usccb.org/resources/2026cal.pdf)。节日用来提供当日菜品灵感，未纳入各地调休安排。

## 菜谱与教学视频

[recipes.js](../public/recipes.js) 以百科的固定 ID 关联食谱，行首注释保留菜名方便检索。每道菜依次填写预计分钟数、餐次、单人份食材用量和三语步骤。原材料名称保存在 `pantry` 中，公制单位与按个计数的食材分别显示。调整步骤顺序时要考虑已有勾选进度。

在自托管版的「食物管理」中搜索已有菜谱的菜名，点铅笔图标，填写「教学视频链接」并保存。仅接受不带账号密码的 HTTPS 网址。访客打开菜谱后可点击「观看教学视频」，由新标签页打开原视频。留空或清空链接会隐藏按钮。默认不附视频，网站不托管视频文件，管理端保存的链接仅在当前部署生效。具体操作见[后台管理](admin.md)。

## 本地存档与浏览器验收

[records.js](../public/records.js) 沿用 `shiyang-v1`，以读取时的快照为基线，对每个收藏、忌口、步骤、日期餐次、作息 ID 和购物勾选分别合并。保存时在 Web Locks 锁内读最新值，整批以一次本地写入提交。缺少 Web Locks 时使用 IndexedDB 同一对象仓库的读写事务排队。同一餐次或作息的冲突会中止本次提交。旧版页面仍使用旧逻辑，升级后请刷新所有标签页。自托管端状态接口失败时显示只读基础目录，重试会重新检查后台配置。

浏览器验收可另装 Playwright。先启动待测站点，再运行以下命令，将 URL 替换成静态版或自托管版地址。测试使用隔离的浏览器上下文。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node scripts/browser-check.mjs http://127.0.0.1:8787/
```

## 应用更新

部署采用与 [ZFile 内置数据库](https://docs.zfile.vip/config/config-db/)相似的数据持久化思路。前端和后端由同一个 Node.js 应用提供，启动器管理应用子进程。检查更新使用 [GitHub Releases API](https://docs.github.com/en/rest/releases)，需要能连接 GitHub API 和 Release 文件下载服务。日常浏览不依赖这些网络连接。

1. 后台读取最新正式版的语义化标签 `vX.Y.Z`，仅向更高版本升级。
2. 从固定仓库下载 `shiyang.signed`，前 64 字节为 Ed25519 签名，其余为压缩包。先用基础安装中的公钥验证签名，再校验版本、格式、文件范围和体积。
3. 应用将新文件写入独立版本目录。启动器排空旧进程的请求，启动新版本。自 v1.1.1 起，更新包用签名清单引用首版就有的图片，启动时逐张核对基础安装中的 SHA-256。缺图、校验失败或 20 秒内无法启动都会回退。新进程报告就绪后原子替换 `active` 文件，已下载的目录留作检查。
4. 回退只切换应用。升级前应备份数据卷，数据库改动需要向前兼容。若需手动恢复内置应用，可在停服后将卷内的 `active` 改名再启动。已在基础镜像内更新至相同或更高版本时，优先运行镜像内的程序。

## 发布者流程

- 更新 `package.json` 版本并测试。从干净的发布目录运行 `npm run release`。生成的 `.work/shiyang.signed` 只含运行所需的前端、后端、版本信息与公钥。对应 GitHub Release 使用同版号标签并上传签名包。
- 发布私钥默认保存在发布者用户目录的 `.config/shiyang-guide/release.key`，也可以通过 `SIGN_KEY_FILE` 提供。不要提交、上传或打包私钥。请另行加密备份。
- `scripts/base-media.sha256` 记录 v1.0.0 的 302 张原始图片，请保留为固定基准。新增或修改过的图片由打包器自动收进签名包。首次 Docker 构建包含全部图片。自定义基础图片的部署请从源码更新并重建镜像。
- 派生项目应修改更新仓库地址并换用自己的 Ed25519 密钥对。变更信任公钥或启动器需重新构建基础镜像，不能只通过后台替换公钥。
- 原始发行包与当前容器配置彼此独立。常规环境升级使用 `git pull --ff-only` 后执行 `docker compose up -d --build`。检查服务可访问 `/health`。
