/**
 * Naplní web výchozím obsahem.
 *   pnpm seed         – jen když je web prázdný
 *   pnpm seed:force   – přepíše texty a znovu založí ukázkové realizace
 *
 * Volitelně založí admin účet z SEED_ADMIN_EMAIL + SEED_ADMIN_PASSWORD (v .env).
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { CLANKY_STRANKA_VYCHOZI, CLANKY_VYCHOZI } from '@/lib/clankyVychozi'
import { KONTAKT_VYCHOZI } from '@/lib/kontaktVychozi'

import { nastaveni, realizace, stranka } from './data'

const force = process.argv.includes('--force')
const context = { disableRevalidate: true }

const payload = await getPayload({ config })

// --pri-startu: spouští se při každém startu serveru – naplní jen úplně prázdný web
const priStartu = process.argv.includes('--pri-startu')

const zalozitClanky = async () => {
  const { totalDocs } = await payload.count({ collection: 'clanky' })
  if (totalDocs) return
  payload.logger.info('Zakládám ukázkové články…')
  for (const clanek of CLANKY_VYCHOZI) {
    await payload.create({ collection: 'clanky', data: { ...clanek, _status: 'published' }, context })
  }
}

const existing = await payload.findGlobal({ slug: 'stranka', depth: 0 })
if (existing.hero?.nadpis && !force) {
  // ruční `pnpm seed` doplní ukázkové články i do webu, který už obsah má
  if (!priStartu) await zalozitClanky()
  payload.logger.info('Obsah už existuje – nic nepřepisuji. Pro přepsání: pnpm seed:force')
  process.exit(0)
}

payload.logger.info('Zapisuji obsah stránky a nastavení…')
await payload.updateGlobal({ slug: 'stranka', data: stranka, context })
await payload.updateGlobal({ slug: 'nastaveni', data: nastaveni, context })
await payload.updateGlobal({ slug: 'kontakt', data: KONTAKT_VYCHOZI, context })
await payload.updateGlobal({ slug: 'clankyStranka', data: CLANKY_STRANKA_VYCHOZI, context })

payload.logger.info('Zakládám ukázkové realizace…')
await payload.delete({ collection: 'realizace', where: { id: { exists: true } }, context })
for (const item of realizace) {
  await payload.create({ collection: 'realizace', data: item, context })
}

const { SEED_ADMIN_EMAIL: email, SEED_ADMIN_PASSWORD: password } = process.env
if (email && password) {
  const { totalDocs } = await payload.count({ collection: 'users', where: { email: { equals: email } } })
  if (!totalDocs) {
    await payload.create({ collection: 'users', data: { email, password, role: 'admin', jmeno: 'Admin' } })
    payload.logger.info(`Založen admin ${email}`)
  }
}

await zalozitClanky()

payload.logger.info('Hotovo.')
process.exit(0)
