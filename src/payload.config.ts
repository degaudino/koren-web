import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { cs } from '@payloadcms/translations/languages/cs'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Media } from './payload/collections/Media'
import { Poptavky } from './payload/collections/Poptavky'
import { Prilohy } from './payload/collections/Prilohy'
import { Realizace } from './payload/collections/Realizace'
import { Users } from './payload/collections/Users'
import { Nastaveni } from './payload/globals/Nastaveni'
import { Stranka } from './payload/globals/Stranka'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' – KOŘEN administrace',
    },
  },
  i18n: {
    supportedLanguages: { cs },
    fallbackLanguage: 'cs',
  },
  collections: [Realizace, Media, Poptavky, Prilohy, Users],
  globals: [Stranka, Nastaveni],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
    },
  }),
  upload: {
    limits: { fileSize: 10 * 1024 * 1024 },
  },
  sharp,
  plugins: [],
})
