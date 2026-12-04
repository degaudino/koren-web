/**
 * Bezpečná kopie běžící SQLite databáze (VACUUM INTO) – i za provozu webu.
 *   node scripts/zaloha-db.mjs /cesta/k/zaloze.db
 * Databázi bere z DATABASE_URL.
 */
import { createRequire } from 'node:module'

const cil = process.argv[2]
if (!cil || !process.env.DATABASE_URL) {
  console.error('Použití: DATABASE_URL=file:… node scripts/zaloha-db.mjs <cílový soubor>')
  process.exit(1)
}

// @libsql/client je závislost @payloadcms/db-sqlite (pnpm ho nevystavuje přímo)
const require = createRequire(createRequire(import.meta.url).resolve('@payloadcms/db-sqlite'))
const { createClient } = require('@libsql/client')

const db = createClient({ url: process.env.DATABASE_URL })
await db.execute({ sql: 'VACUUM INTO ?', args: [cil] })
db.close()
console.log(`Záloha databáze: ${cil}`)
