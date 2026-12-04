import Link from 'next/link'

import { DrevoNahled } from '@/components/DrevoNahled'
import { CLANKY_URL } from '@/components/Hlavicka'
import { asMedia } from '@/lib/content'
import type { Clanky } from '@/payload-types'

/** Barvy náhledu, dokud článek nemá obrázek – střídají se, aby přehled nebyl jednotvárný. */
const DREVA = ['dub', 'orech', 'jasan']

export const datum = (iso: string) =>
  new Date(iso).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Prague' })

export function ClanekKarta({ clanek, poradi, velka = false }: { clanek: Clanky; poradi: number; velka?: boolean }) {
  const href = `${CLANKY_URL}/${clanek.slug}`
  return (
    <article className={`group relative ${velka ? 'grid gap-8 md:grid-cols-12 md:items-end' : 'flex flex-col'}`}>
      <DrevoNahled
        media={asMedia(clanek.obrazek)}
        drevo={DREVA[poradi % DREVA.length]}
        sizes={velka ? '(min-width: 768px) 60vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
        className={velka ? 'aspect-[16/10] md:col-span-7' : 'aspect-[3/2]'}
        priority={velka}
      />
      <div className={velka ? 'md:col-span-5 md:pb-2' : 'mt-5'}>
        <time dateTime={clanek.datumPublikace} className="font-display text-base text-kura">
          {datum(clanek.datumPublikace)}
        </time>
        <h2 className={`mt-2 font-display font-bold leading-tight ${velka ? 'text-3xl md:text-5xl' : 'text-2xl'}`} style={{ fontVariationSettings: "'wdth' 85" }}>
          {/* odkaz roztažený přes celou kartu */}
          <Link href={href} className="after:absolute after:inset-0 group-hover:text-kura">
            {clanek.nazev}
          </Link>
        </h2>
        <p className={`mt-3 text-kura ${velka ? 'text-lg' : 'text-base'}`}>{clanek.perex}</p>
        <p className="mt-4 font-display font-semibold underline decoration-dub decoration-2 underline-offset-4" aria-hidden="true">
          Číst článek →
        </p>
      </div>
    </article>
  )
}
