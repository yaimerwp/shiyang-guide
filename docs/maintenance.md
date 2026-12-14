# 维护说明

## 数据和图片

`catalog/` 下的 UTF-8 文本每行一条，九个字段使用竖线分隔。

```text
中文名|English|日本語|分类|地区|份量|特征|图片编号|检索别名
```

分类、地区、标签与频率在 [model.js](../public/model.js) 定义。常见配方只标注已知特征，空字段不代表无过敏原。份量使用整数克或毫升。图片位于 `public/photos/`，编号与文件名一致。中文名的散列作为条目标识符，修改中文名需要同时考虑已有收藏、日历和管理配置的迁移。

发布前执行 `npm test`。新增图片或修改总数时需同步更新测试、说明和三语文案。抽查过的地区菜式参考包括[日本农林水产省](https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/6156/index.html)、[西班牙旅游局](https://www.spain.info/en/recipe/paella/)与[联合国教科文组织](https://ich.unesco.org/en/RL/ceebu-jn-the-culinary-art-of-senegal-01748)。

## 应用更新

部署采用与 [ZFile 内置数据库](https://docs.zfile.vip/config/config-db/)相似的数据持久化思路。前端和后端由同一个 Node.js 应用提供，启动器管理应用子进程。检查更新使用 [GitHub Releases API](https://docs.github.com/en/rest/releases)，需要能连接 GitHub API 和 Release 文件下载服务。日常浏览不依赖这些网络连接。

1. 后台读取最新正式版的语义化标签 `vX.Y.Z`，仅向更高版本升级。
2. 从固定仓库下载 `shiyang.signed`，前 64 字节为 Ed25519 签名，其余为压缩包。先用基础安装中的公钥验证签名，再校验版本、格式、文件范围和体积。
3. 应用将新文件写入独立版本目录。启动器排空旧进程的请求，启动新版本。新进程报告就绪后原子替换 `active` 文件。20 秒内没有成功启动会回退，已下载的目录留作检查。
4. 回退只切换应用。升级前应备份数据卷，数据库改动需要向前兼容。若需手动恢复内置应用，可在停服后将卷内的 `active` 改名再启动。已在基础镜像内更新至相同或更高版本时，优先运行镜像内的程序。

## 发布者流程

- 更新 `package.json` 版本并测试。从干净的发布目录运行 `npm run release`。生成的 `.work/shiyang.signed` 只含运行所需的前端、后端、版本信息与公钥。对应 GitHub Release 使用同版号标签并上传签名包。
- 发布私钥默认保存在发布者用户目录的 `.config/shiyang-guide/release.key`，也可以通过 `SIGN_KEY_FILE` 提供。不要提交、上传或打包私钥。请另行加密备份。
- 派生项目应修改更新仓库地址并换用自己的 Ed25519 密钥对。变更信任公钥或启动器需重新构建基础镜像，不能只通过后台替换公钥。
- 原始发行包与当前容器配置彼此独立。常规环境升级使用 `git pull --ff-only` 后执行 `docker compose up -d --build`。检查服务可访问 `/health`。
