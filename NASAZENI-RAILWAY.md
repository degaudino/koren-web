# Nasazení na Railway

Railway sestaví web z `Dockerfile` přímo z GitHubu a po každém `git push` do `main`
ho nasadí znovu. Databáze, obrázky i přílohy poptávek leží na jednom trvalém
disku (Volume) připojeném do `/data`.

## 1. Projekt

1. [railway.com](https://railway.com) → přihlásit se přes GitHub.
2. **New Project → Deploy from GitHub repo → `koren-web`** (Railway si vyžádá přístup k repozitáři).
3. První sestavení klidně nechte doběhnout nebo selhat – chybí ještě disk a proměnné.

## 2. Disk (Volume)

Ve službě: **pravé tlačítko na plátně / Settings → Volume → Add Volume**, *Mount path* `/data`.

## 3. Proměnné (Variables)

| Proměnná | Hodnota |
|---|---|
| `DATABASE_URL` | `file:/data/koren.db` |
| `UPLOAD_DIR` | `/data` |
| `PAYLOAD_SECRET` | dlouhý náhodný řetězec (např. `openssl rand -hex 32`) |
| `NEXT_PUBLIC_SERVER_URL` | veřejná adresa, např. `https://koren-web-production.up.railway.app` |
| `RAILWAY_RUN_UID` | `0` – disk je připojený pro uživatele root, bez toho do něj web nezapíše |
| `SMTP_*` | údaje k odesílání e-mailů (viz README) – lze doplnit později |

`NEXT_PUBLIC_SERVER_URL` se vkládá do webu při sestavení – po jeho změně je potřeba
nasadit znovu (**Deploy → Redeploy**).

## 4. Doména

**Settings → Networking → Generate Domain** (adresa `*.up.railway.app`), nebo
**Custom Domain** pro vlastní doménu – Railway ukáže DNS záznam (CNAME), který je
potřeba nastavit u registrátora domény.

## 5. První spuštění

Při startu se samy spustí migrace databáze a prázdný web se naplní ukázkovým
obsahem. Na `https://<adresa>/admin` pak založte první účet (dostane roli admin).

## Zálohy

Railway u disku nabízí zálohy (**Volume → Backups**) – zapněte je. Ruční kopii
databáze lze stáhnout přes `railway ssh` a `node scripts/zaloha-db.mjs /data/zaloha.db`.
