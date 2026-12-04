import type { Metadata } from 'next'

import { ClanekKarta } from '@/components/ClanekKarta'
import { CLANKY_URL, Hlavicka } from '@/components/Hlavicka'
import { Paticka } from '@/components/Paticka'
import { CLANKY_STRANKA_VYCHOZI as V } from '@/lib/clankyVychozi'
import { getClanky } from '@/lib/content'

export async function generateMetadata(): Promise<Metadata> {
  const { nastaveni, stranka } = await getClanky()
  return {
    title: `${stranka.seoTitle || V.seoTitle} – ${nastaveni.nazevFirmy}`,
    description: stranka.seoDescription || V.seoDescription,
    alternates: { canonical: CLANKY_URL },
  }
}

export default async function ClankyPage() {
  const { nastaveni, stranka, clanky } = await getClanky()
  // dokud stránka v administraci není uložená, použije se výchozí text
  const nadtitulek = stranka.nadtitulek ?? V.nadtitulek
  const nadpis = stranka.nadpis || V.nadpis
  const perex = stranka.perex ?? V.perex
  const [prvni, ...ostatni] = clanky

  return (
    <>
      <Hlavicka nazevFirmy={nastaveni.nazevFirmy} aktivni={CLANKY_URL} />

      <main id="obsah" className="mx-auto max-w-7xl px-5 pt-16 pb-24 md:px-10 md:pt-24 md:pb-32">
        {nadtitulek && <p className="mb-5 font-display text-lg text-kura">{nadtitulek}</p>}
        <h1
          className="max-w-[14ch] font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.02em] sm:text-6xl lg:text-7xl"
          style={{ fontVariationSettings: "'wdth' 78, 'opsz' 96" }}
        >
          {nadpis}
        </h1>
        {perex && <p className="mt-8 max-w-[52ch] text-xl leading-relaxed">{perex}</p>}

        {prvni ? (
          <>
            <div className="mt-16 border-t-2 border-orech pt-10 md:mt-20">
              <ClanekKarta clanek={prvni} poradi={0} velka />
            </div>
            {!!ostatni.length && (
              <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-orech/15 pt-12 sm:grid-cols-2 lg:grid-cols-3">
                {ostatni.map((c, i) => (
                  <ClanekKarta key={c.id} clanek={c} poradi={i + 1} />
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="mt-16 border-t-2 border-orech pt-10 text-lg text-kura">{stranka.prazdno || V.prazdno}</p>
        )}
      </main>

      <Paticka nastaveni={nastaveni} />
    </>
  )
}
