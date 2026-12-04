import config from '@payload-config'
import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'

import { CLANKY_URL, KONTAKT_URL } from '@/components/Hlavicka'
import { adresaWebu } from '@/lib/adresaWebu'
import { ZASADY_URL } from '@/lib/odkazy'

// čte publikované články z databáze – při každém požadavku, ne při sestavení
export const dynamic = 'force-dynamic'

const datum = (hodnota?: string | null) => (hodnota ? new Date(hodnota) : undefined)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const web = await adresaWebu()
  const payload = await getPayload({ config })

  const [stranka, kontakt, clankyStranka, zasady, clanky] = await Promise.all([
    payload.findGlobal({ slug: 'stranka', depth: 0 }),
    payload.findGlobal({ slug: 'kontakt', depth: 0 }),
    payload.findGlobal({ slug: 'clankyStranka', depth: 0 }),
    payload.findGlobal({ slug: 'zasady', depth: 0 }),
    payload.find({
      collection: 'clanky',
      where: { _status: { equals: 'published' } },
      select: { slug: true, updatedAt: true },
      sort: '-datumPublikace',
      depth: 0,
      pagination: false,
      overrideAccess: false,
    }),
  ])

  // nejnovější úprava kteréhokoli publikovaného článku
  const posledniClanek = clanky.docs.map((c) => c.updatedAt).sort().at(-1)

  return [
    { url: `${web}/`, lastModified: datum(stranka.updatedAt), changeFrequency: 'monthly', priority: 1 },
    {
      url: `${web}${CLANKY_URL}`,
      lastModified: datum(posledniClanek ?? clankyStranka.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...clanky.docs
      .filter((c) => c.slug)
      .map((c) => ({
        url: `${web}${CLANKY_URL}/${c.slug}`,
        lastModified: datum(c.updatedAt),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
    { url: `${web}${KONTAKT_URL}`, lastModified: datum(kontakt.updatedAt), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${web}${ZASADY_URL}`, lastModified: datum(zasady.updatedAt), changeFrequency: 'yearly', priority: 0.2 },
  ]
}
