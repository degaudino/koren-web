import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Media } from '@/payload-types'

export const getContent = cache(async () => {
  const payload = await getPayload({ config })
  const [stranka, nastaveni, realizace] = await Promise.all([
    payload.findGlobal({ slug: 'stranka', depth: 1 }),
    payload.findGlobal({ slug: 'nastaveni', depth: 1 }),
    payload.find({
      collection: 'realizace',
      where: { zobrazit: { equals: true } },
      sort: 'poradi',
      depth: 1,
      limit: 60,
    }),
  ])
  return { stranka, nastaveni, realizace: realizace.docs }
})

export const getKontakt = cache(async () => {
  const payload = await getPayload({ config })
  const [nastaveni, kontakt] = await Promise.all([
    payload.findGlobal({ slug: 'nastaveni', depth: 0 }),
    payload.findGlobal({ slug: 'kontakt', depth: 0 }),
  ])
  return { nastaveni, kontakt }
})

/** Publikované články, nejnovější první. */
export const getClanky = cache(async () => {
  const payload = await getPayload({ config })
  const [nastaveni, stranka, clanky] = await Promise.all([
    payload.findGlobal({ slug: 'nastaveni', depth: 0 }),
    payload.findGlobal({ slug: 'clankyStranka', depth: 0 }),
    payload.find({
      collection: 'clanky',
      where: { _status: { equals: 'published' } },
      sort: '-datumPublikace',
      depth: 1,
      limit: 100,
    }),
  ])
  return { nastaveni, stranka, clanky: clanky.docs }
})

export const getClanek = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const [nastaveni, vysledek] = await Promise.all([
    payload.findGlobal({ slug: 'nastaveni', depth: 0 }),
    payload.find({
      collection: 'clanky',
      where: { slug: { equals: slug }, _status: { equals: 'published' } },
      depth: 2,
      limit: 1,
    }),
  ])
  return { nastaveni, clanek: vysledek.docs[0] ?? null }
})

export const getZasady = cache(async () => {
  const payload = await getPayload({ config })
  const [nastaveni, zasady] = await Promise.all([
    payload.findGlobal({ slug: 'nastaveni', depth: 0 }),
    payload.findGlobal({ slug: 'zasady', depth: 0 }),
  ])
  return { nastaveni, zasady }
})

/** Vrátí média jen pokud jsou načtená (depth ≥ 1) a mají URL. */
export function asMedia(value: unknown): Media | null {
  if (value && typeof value === 'object' && 'url' in value && (value as Media).url) {
    return value as Media
  }
  return null
}

export function labelOf<T extends readonly { label: string; value: string }[]>(
  options: T,
  value: string | null | undefined,
) {
  return options.find((o) => o.value === value)?.label
}
