import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'
import { lexical } from '@/lib/lexical'
import { slugify } from '@/lib/slug'

let payload: Payload
const vytvorene: number[] = []

describe('články', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    for (const id of vytvorene) await payload.delete({ collection: 'clanky', id, context: { disableRevalidate: true } })
  })

  it('slugify odstraní diakritiku a interpunkci', () => {
    expect(slugify('Dub, ořech, nebo jasan? Jak vybrat dřevo!')).toBe('dub-orech-nebo-jasan-jak-vybrat-drevo')
  })

  it('adresa článku se vytvoří z názvu a koncept veřejnost nevidí', async () => {
    const koncept = await payload.create({
      collection: 'clanky',
      draft: true,
      data: { nazev: 'Testovací koncept článku', perex: 'Test', obsah: lexical(['Text']), _status: 'draft' },
      context: { disableRevalidate: true },
    })
    vytvorene.push(koncept.id)
    expect(koncept.slug).toBe('testovaci-koncept-clanku')

    const verejne = await payload.find({
      collection: 'clanky',
      overrideAccess: false,
      where: { slug: { equals: 'testovaci-koncept-clanku' } },
    })
    expect(verejne.totalDocs).toBe(0)
  })
})
