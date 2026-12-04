import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { cs } from '@payloadcms/translations/languages/cs'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { migrations } from './migrations'

import { Clanky } from './payload/collections/Clanky'
import { Media } from './payload/collections/Media'
import { Poptavky } from './payload/collections/Poptavky'
import { Prilohy } from './payload/collections/Prilohy'
import { Realizace } from './payload/collections/Realizace'
import { Users } from './payload/collections/Users'
import { ClankyStranka } from './payload/globals/ClankyStranka'
import { Kontakt } from './payload/globals/Kontakt'
import { Nastaveni } from './payload/globals/Nastaveni'
import { Stranka } from './payload/globals/Stranka'
import { Zasady } from './payload/globals/Zasady'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// SMTP se zapne jen s vyplněným SMTP_HOST – jinak Payload e-maily jen vypisuje do konzole (vývoj)
const smtpPort = Number(process.env.SMTP_PORT || 587)
const email = process.env.SMTP_HOST
  ? nodemailerAdapter({
      defaultFromAddress: process.env.SMTP_FROM || process.env.SMTP_USER || '',
      defaultFromName: process.env.SMTP_FROM_NAME || 'Web KOŘEN',
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      },
    })
  : undefined

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' – KOŘEN administrace',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/icon.svg' }],
    },
    components: {
      graphics: {
        Logo: '/components/admin/AdminLogo#AdminLogo',
        Icon: '/components/admin/AdminLogo#AdminIkona',
      },
    },
  },
  i18n: {
    supportedLanguages: { cs },
    fallbackLanguage: 'cs',
  },
  collections: [Realizace, Clanky, Media, Poptavky, Prilohy, Users],
  globals: [Stranka, ClankyStranka, Kontakt, Nastaveni, Zasady],
  editor: lexicalEditor(),
  // Web používá jen REST API a Local API – GraphQL není potřeba
  graphQL: { disable: true },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
    },
    // WAL: čtení neblokuje zápis (web, administrace a noční záloha běží současně);
    // při souběžném zápisu se počká až 5 s, místo okamžité chyby „database is locked“
    wal: true,
    busyTimeout: 5000,
    // V produkci se schéma databáze nevytváří samo – při startu se spustí migrace.
    // Po změně kolekcí/polí: pnpm payload migrate:create <nazev>
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: migrations,
  }),
  upload: {
    limits: { fileSize: 10 * 1024 * 1024 },
  },
  email,
  sharp,
  plugins: [],
})
