# Nasazení webu KOŘEN na VPS

Web běží v Dockeru. Databáze (`data/koren.db`), obrázky (`media/`) a přílohy poptávek
(`uploads/`) jsou ve složkách vedle projektu, takže přežijí každou aktualizaci.
Před web patří webový server (nginx/Apache) s HTTPS, který požadavky na doménu
předává na `127.0.0.1:3000`.

## 1. První instalace

```sh
# kód (repozitář je soukromý – na serveru je potřeba deploy key, viz níže)
git clone git@github.com:degaudino/koren-web.git /srv/koren-web
cd /srv/koren-web

# složky na data – kontejner běží pod uživatelem s UID 1000
mkdir -p data media uploads && chown -R 1000:1000 data media uploads

# nastavení
cp .env.example .env
nano .env
```

V `.env` vyplňte:

| Proměnná | Hodnota |
|---|---|
| `PAYLOAD_SECRET` | dlouhý náhodný řetězec: `openssl rand -hex 32` |
| `NEXT_PUBLIC_SERVER_URL` | veřejná adresa, např. `https://www.koren-stoly.cz` |
| `SMTP_*` | údaje k odesílání e-mailů (viz README) |
| `APP_PORT` | jen pokud je port 3000 na serveru obsazený |

`DATABASE_URL` neměňte – v Dockeru ho nastavuje `docker-compose.yml`.

```sh
docker compose up -d --build     # sestavení trvá několik minut
docker compose logs -f web       # „Ready“ = běží; databáze se při startu sama založí
docker compose exec web pnpm seed  # jednorázově: výchozí texty a ukázkové realizace
```

Kontrola na serveru: `curl -I http://127.0.0.1:3000` má vrátit `200`.

Pak na `https://<doména>/admin` založte první účet (dostane roli admin).

### Deploy key pro GitHub (jednorázově)

```sh
ssh-keygen -t ed25519 -f ~/.ssh/koren_deploy -N ""
cat ~/.ssh/koren_deploy.pub
```

Veřejný klíč vložte na GitHubu: repozitář → **Settings → Deploy keys → Add deploy key**
(bez „Allow write access“). Do `~/.ssh/config` přidejte:

```
Host github.com
  IdentityFile ~/.ssh/koren_deploy
```

## 2. Doména a HTTPS

1. DNS: záznam `A` domény (a `www`) na IP serveru.
2. Webový server: doména jako reverse proxy na `http://127.0.0.1:3000`
   (předávat hlavičky `Host`, `X-Forwarded-For`, `X-Forwarded-Proto`).
   Limit velikosti požadavku alespoň **12 MB** (přílohy poptávek), u nginx `client_max_body_size 12m;`.
3. Certifikát Let's Encrypt.

Ukázka pro nginx:

```nginx
server {
    server_name www.koren-stoly.cz koren-stoly.cz;
    client_max_body_size 12m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 3. Aktualizace webu

```sh
cd /srv/koren-web
git pull
docker compose up -d --build
```

Čekající migrace databáze se spustí samy při startu.

## 4. Zálohy

`scripts/zaloha.sh` udělá konzistentní kopii databáze za běhu a zabalí ji
s `media/` a `uploads/` do `/srv/koren-zalohy/koren-<datum>.tar.gz`, staré zálohy
po 14 dnech maže. Noční spouštění (`crontab -e`):

```
0 3 * * * cd /srv/koren-web && ./scripts/zaloha.sh >> /var/log/koren-zaloha.log 2>&1
```

Zálohy na stejném serveru nechrání před ztrátou celého serveru – archiv je dobré
pravidelně kopírovat i jinam (jiný server, úložiště, zálohy hostingu).

**Obnova:** `docker compose stop web`, rozbalit archiv, `data/zaloha-tmp.db` přejmenovat
na `data/koren.db`, vrátit `media/` a `uploads/`, `docker compose start web`.
