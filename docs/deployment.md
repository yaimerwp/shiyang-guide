[项目首页](../README.md)　/　**部署指南**　/　[前台使用](user-guide.md)　/　[后台管理](admin.md)

**简体中文**　·　[English](deployment.en.md)　·　[日本語](deployment.ja.md)

# 用 Docker 部署食养指南

一个容器提供网页、接口和 SQLite。只需要 Git、Docker 和 Docker Compose v2。首次构建需要联网下载 Node 24 Alpine 镜像。

## 第一次安装

在打算存放项目的目录打开终端，用 Bash、zsh 或 PowerShell 7 运行这一行。

```sh
git clone https://github.com/yaimerwp/shiyang-guide.git && cd shiyang-guide && docker compose up -d --build
```

打开 [本机食养指南](http://127.0.0.1:8787/)，或查看 [服务状态](http://127.0.0.1:8787/health)。接下来可以[登录管理员](admin.md)或[先查一道菜](user-guide.md)。

## 已有源码

在包含 [compose.yaml](../compose.yaml) 的项目目录执行。Windows PowerShell 5.1 可以先逐行执行克隆和进入目录这两步，再运行下面的命令。

```sh
docker compose up -d --build
```

## 换端口、改密码、使用域名

将 [.env.example](../.env.example) 复制为项目根目录的 `.env`。只改需要的项，保存后运行 `docker compose up -d`。不要把 `.env` 提交到仓库。

| 配置 | 如何填写 |
| --- | --- |
| `PORT` | 默认 `8787`。本地预览占用了端口时填 `8788`，再打开 [新端口](http://127.0.0.1:8788/) |
| `BIND_ADDRESS` | 默认 `127.0.0.1`。需要局域网访问时可用 `0.0.0.0`，并限制防火墙允许的来源 |
| `ADMIN_PASSWORD` | 首次留空会生成随机密码，详见[管理员登录](admin.md) |
| `PUBLIC_ORIGIN` | 反向代理时填写完整外部源，如 `https://food.example.org`，不带路径 |
| `HTTPS_PROXY` | 可选，填写容器内能够访问的代理地址，供检查更新和下载使用 |

公网访问请启用 HTTPS，将域名根路径转发到应用端口，保留原始 Host。远程部署时，浏览器中的 `127.0.0.1` 指向你自己正在使用的设备。请用配置好的域名访问服务器。

## 检查和维护

```sh
docker compose ps
docker compose logs --tail=60 guide
```

- `docker compose stop` 暂停服务，`docker compose start` 重新启动。
- 日常升级用[后台检查更新](admin.md)。更新基础镜像、运行时或启动器时，先备份，再执行 `git pull --ff-only` 和 `docker compose up -d --build`。
- **备份**前执行 `docker compose stop`，完整备份 `guide-data` 命名卷，保管好备份再启动。卷挂载在 `/data`，包含 SQLite、会话和应用版本。恢复时先停服，恢复整个卷再启动。**`docker compose down -v` 会删除数据卷。**
- 不使用 Docker 时见[本地开发和静态部署](maintenance.md)。[在线体验](https://food-guide.yaimerwp.chatgpt.site/)只提供前台。
