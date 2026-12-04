import type { Metadata } from 'next'

import { ClanekKarta } from '@/components/ClanekKarta'
import { CLANKY_URL, Hlavicka } from '@/components/Hlavicka'
import { Paticka } from '@/components/Paticka'
import { getClanky } from '@/lib/content'

export async function generateMetadata(): Promise<Metadata> {
  const { nastaveni } = await getClanky()
  return {
    title: `Články z dílny – ${nastaveni.nazevFirmy}`,
    description: 'Jak vybrat dřevo, jak pečovat o stůl z masivu a co se děje v dílně. Články truhlářské dílny KOŘEN.',
    alternates: { canonical: CLANKY_URL },
  }
}

export default async function ClankyPage() {
  const { nastaveni, clanky } = await getClanky()
  const [prvni, ...ostatni] = clanky

  return (
    <>
      <Hlavicka nazevFirmy={nastaveni.nazevFirmy} aktivni={CLANKY_URL} />

      <main id="obsah" className="mx-auto max-w-7xl px-5 pt-16 pb-24 md:px-10 md:pt-24 md:pb-32">
        <p className="mb-5 font-display text-lg text-kura">Články</p>
        <h1
          className="max-w-[14ch] font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.02em] sm:text-6xl lg:text-7xl"
          style={{ fontVariationSettings: "'wdth' 78, 'opsz' 96" }}
        >
          Z dílny
        </h1>
        <p className="mt-8 max-w-[52ch] text-xl leading-relaxed">
          Jak vybrat dřevo, jak se starat o stůl z masivu a co se u nás zrovna děje.
        </p>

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
          <p className="mt-16 border-t-2 border-orech pt-10 text-lg text-kura">Zatím tu žádné články nejsou. Brzy něco napíšeme.</p>
        )}
      </main>

      <Paticka nastaveni={nastaveni} />
    </>
  )
}
