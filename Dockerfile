# Produkční image webu KOŘEN (Next.js + Payload CMS + SQLite).
# Databáze, obrázky a přílohy poptávek žijí mimo image na trvalém disku
# (na Railway Volume v /data, viz NASAZENI-RAILWAY.md) – přežijí každou aktualizaci.

FROM node:22-bookworm-slim

ENV NEXT_TELEMETRY_DISABLED=1 \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable && corepack prepare pnpm@12.26.0 --activate

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

COPY . .

# Veřejná adresa se vkládá do webu při sestavení
ARG NEXT_PUBLIC_SERVER_URL
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL

# Sestavení nepotřebuje skutečnou databázi ani tajný klíč
RUN PAYLOAD_SECRET=jen-pro-sestaveni DATABASE_URL=file:/tmp/build.db pnpm build \
 && rm -f /tmp/build.db*

ENV NODE_ENV=production \
    DATABASE_URL=file:/app/data/koren.db
RUN mkdir -p data media uploads && chown -R node:node data media uploads .next
USER node

EXPOSE 3000
# Při startu se spustí čekající migrace databáze a úplně prázdný web
# se naplní výchozím obsahem (existující obsah se nikdy nepřepisuje)
CMD ["pnpm", "start:prod"]
