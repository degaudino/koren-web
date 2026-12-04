#!/bin/sh
# Noční záloha webu KOŘEN: databáze + obrázky + přílohy poptávek.
# Spouští se ze složky projektu na serveru (cron), zálohy jdou do $ZALOHY.
#   0 3 * * * cd /srv/koren-web && ./scripts/zaloha.sh >> /var/log/koren-zaloha.log 2>&1
set -eu

ZALOHY="${ZALOHY:-/srv/koren-zalohy}"
PONECHAT_DNI="${PONECHAT_DNI:-14}"
DATUM=$(date +%Y-%m-%d_%H%M)

mkdir -p "$ZALOHY"

# 1) konzistentní kopie databáze za běhu
docker compose exec -T web node scripts/zaloha-db.mjs /app/data/zaloha-tmp.db
# 2) databáze + média + přílohy do jednoho archivu
tar -czf "$ZALOHY/koren-$DATUM.tar.gz" data/zaloha-tmp.db media uploads
rm -f data/zaloha-tmp.db
# 3) staré zálohy pryč
find "$ZALOHY" -name 'koren-*.tar.gz' -mtime +"$PONECHAT_DNI" -delete

echo "$(date '+%F %T') záloha hotová: $ZALOHY/koren-$DATUM.tar.gz"
