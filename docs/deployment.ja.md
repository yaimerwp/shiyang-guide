[ホーム](../README.ja.md)　/　**導入ガイド**　/　[使い方](user-guide.ja.md)　/　[管理画面](admin.ja.md)

[简体中文](deployment.md)　·　[English](deployment.en.md)　·　**日本語**

# Docker で起動する

画面、API、SQLite を一つのコンテナで動かせます。Git、Docker、Docker Compose v2 を用意してください。初回は Node 24 Alpine のイメージを取得します。

## 初めてインストールする

プロジェクトを置く親フォルダーで Bash、zsh または PowerShell 7 を開き、次の一行を実行します。

```sh
git clone https://github.com/yaimerwp/shiyang-guide.git && cd shiyang-guide && docker compose up -d --build
```

[食養ガイド](http://127.0.0.1:8787/)と[稼働状況](http://127.0.0.1:8787/health)を確認できます。次は[管理者ログイン](admin.ja.md)または[使い方](user-guide.ja.md)へ進んでください。

## ソースコードが手元にある場合

[compose.yaml](../compose.yaml) があるフォルダーで実行します。Windows PowerShell 5.1 の場合はクローンとフォルダーの移動を先に一行ずつ実行してください。

```sh
docker compose up -d --build
```

## ポートやドメインの設定

[.env.example](../.env.example) をプロジェクト直下の `.env` としてコピーします。必要な項目を編集し、`docker compose up -d` を実行します。`.env` は公開しないでください。

| 項目 | 設定 |
| --- | --- |
| `PORT` | 初期値は `8787`。使用中なら `8788` に変更して[こちら](http://127.0.0.1:8788/)を開きます |
| `BIND_ADDRESS` | 初期値は `127.0.0.1`。LAN で公開する場合は `0.0.0.0` に変更し、接続元を制限します |
| `ADMIN_PASSWORD` | 初回に空欄なら自動生成します。[管理画面](admin.ja.md)を参照してください |
| `PUBLIC_ORIGIN` | リバースプロキシを使う場合は `https://food.example.org` のようにパスを除いた公開元を指定します |
| `HTTPS_PROXY` | 必要に応じて、コンテナから更新を取得できるプロキシを指定します |

外部公開には HTTPS を使い、元の Host ヘッダーを保ったままドメイン直下をアプリに転送します。別のサーバーに設置した場合は、そのサーバーのドメインにアクセスしてください。

## 稼働確認と保守

```sh
docker compose ps
docker compose logs --tail=60 guide
```

- 停止は `docker compose stop`、再開は `docker compose start` です。
- 署名付きの更新は[管理画面](admin.ja.md)から行えます。ランタイム、起動プログラム、ベースイメージの変更時はバックアップ後に `git pull --ff-only` と `docker compose up -d --build` を順に実行してください。
- **バックアップ**は停止中に名前付きボリューム `guide-data` 全体を保存します。`/data` に SQLite、セッション、更新版が入っています。復元時も停止してからボリューム全体を戻します。**`docker compose down -v` はデータを削除します。**
- [オンライン版](https://food-guide.yaimerwp.chatgpt.site/)は利用者向け機能のみです。ローカル開発では Node 24 で `npm test`、`npm start` の順に実行します。静的配信では `node scripts/build.mjs --static` で生成した `dist/` をドメイン直下に置きます。
