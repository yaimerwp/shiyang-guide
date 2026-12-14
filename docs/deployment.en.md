[Home](../README.en.md)　/　**Deployment**　/　[User guide](user-guide.en.md)　/　[Administration](admin.en.md)

[简体中文](deployment.md)　·　**English**　·　[日本語](deployment.ja.md)

# Deploy with Docker

One container serves the UI, API and SQLite database. Install Git, Docker and Docker Compose v2. The first build downloads the Node 24 Alpine image.

## First install

Run this in Bash, zsh or PowerShell 7 from the parent directory of your future checkout.

```sh
git clone https://github.com/yaimerwp/shiyang-guide.git && cd shiyang-guide && docker compose up -d --build
```

Open [Food Guide](http://127.0.0.1:8787/) and check [service health](http://127.0.0.1:8787/health). Next, [sign in as administrator](admin.en.md) or [look up a meal](user-guide.en.md).

## Already have the source?

Run the following from the directory containing [compose.yaml](../compose.yaml). In Windows PowerShell 5.1, run the clone and change-directory commands separately first.

```sh
docker compose up -d --build
```

## Configure a deployment

Copy [.env.example](../.env.example) to `.env` at the repository root. Edit the settings you need and run `docker compose up -d`. Keep this file private.

| Setting | Value |
| --- | --- |
| `PORT` | Defaults to `8787`. If busy, try `8788` and open [the new address](http://127.0.0.1:8788/) |
| `BIND_ADDRESS` | Defaults to `127.0.0.1`. For LAN access use `0.0.0.0` and restrict the firewall to trusted clients |
| `ADMIN_PASSWORD` | Leave empty on first launch to generate a password. See [Administration](admin.en.md) |
| `PUBLIC_ORIGIN` | For a reverse proxy, use the public origin including the scheme, e.g. `https://food.example.org`, without a path |
| `HTTPS_PROXY` | Optional proxy reachable from the container for release checks and downloads |

For public deployments, use HTTPS and proxy the domain root to the service with the original Host header intact. On a remote installation use its domain. The loopback link opens the machine running your browser.

## Service checks

```sh
docker compose ps
docker compose logs --tail=60 guide
```

- Stop with `docker compose stop` and resume with `docker compose start`.
- Use [Administration](admin.en.md) for signed application updates. For changes to the runtime, launcher or base image, back up first and run `git pull --ff-only` followed by `docker compose up -d --build`.
- **Back up** the entire `guide-data` named volume while the service is stopped. It is mounted at `/data` and contains SQLite, sessions and installed updates. Keep the backup private. Restore the complete volume with the service stopped, then restart. **`docker compose down -v` deletes this volume.**
- The [online demo](https://food-guide.yaimerwp.chatgpt.site/) runs the front end only. For local development with Node 24, run `npm test` then `npm start`. For static hosting, run `node scripts/build.mjs --static` and serve `dist/` at the domain root.
