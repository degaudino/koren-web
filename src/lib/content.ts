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
