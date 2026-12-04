import type { Metadata } from 'next'
import Link from 'next/link'

import { Hlavicka, KONTAKT_URL } from '@/components/Hlavicka'
import { Letokruhy } from '@/components/Letokruhy'
import { Paticka } from '@/components/Paticka'
import { getKontakt } from '@/lib/content'
import { KONTAKT_VYCHOZI as V } from '@/lib/kontaktVychozi'

export async function generateMetadata(): Promise<Metadata> {
  const { nastaveni, kontakt } = await getKontakt()
  return {
    title: `${kontakt.seoTitle || V.seoTitle} – ${nastaveni.nazevFirmy}`,
    description: kontakt.seoDescription || V.seoDescription,
    alternates: { canonical: KONTAKT_URL },
  }
}

const odstavce = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

export default async function KontaktPage() {
  const { nastaveni, kontakt } = await getKontakt()

  // dokud stránka v administraci není uložená, použije se ukázkový obsah
  const k = {
    nadpis: kontakt.nadpis || V.nadpis,
    perex: kontakt.perex ?? V.perex,
    oteviraciDoba: kontakt.oteviraciDoba ?? V.oteviraciDoba,
    oteviraciPoznamka: kontakt.oteviraciPoznamka ?? V.oteviraciPoznamka,
    jakKNamNadpis: kontakt.jakKNamNadpis || V.jakKNamNadpis,
    jakKNam: kontakt.jakKNam ?? V.jakKNam,
    vyzvaNadpis: kontakt.vyzvaNadpis || V.vyzvaNadpis,
    vyzvaText: kontakt.vyzvaText ?? V.vyzvaText,
  }

  const tel = nastaveni.telefon?.replace(/\s/g, '')
  const adresa = nastaveni.dilna?.trim()
  const mapa = kontakt.mapaUrl || (adresa && `https://mapy.cz/fnc/v1/search?query=${encodeURIComponent(adresa.replace(/\n/g, ', '))}`)
  const fakturace = [nastaveni.provozovatel, nastaveni.ico && `IČO ${nastaveni.ico}`].filter(Boolean)
  const site = [
    nastaveni.instagram && { href: nastaveni.instagram, label: 'Instagram' },
    nastaveni.facebook && { href: nastaveni.facebook, label: 'Facebook' },
  ].filter((x): x is { href: string; label: string } => Boolean(x))

  return (
    <>
      <Hlavicka nazevFirmy={nastaveni.nazevFirmy} aktivni={KONTAKT_URL} />

      <main id="obsah">
        {/* ÚVOD */}
        <section className="relative overflow-hidden">
          <Letokruhy className="pointer-events-none absolute top-1/2 -right-[40vw] w-[100vw] max-w-none -translate-y-1/2 opacity-40 sm:-right-[30vw] sm:w-[70vw] lg:-right-[18vw] lg:w-[48vw] lg:opacity-70" />
          <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-14 md:px-10 md:pt-24 md:pb-20">
            <p className="mb-5 font-display text-lg text-kura">Kontakt</p>
            <h1
              className="max-w-[14ch] font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.02em] sm:text-6xl lg:text-7xl"
              style={{ fontVariationSettings: "'wdth' 78, 'opsz' 96" }}
            >
              {k.nadpis}
            </h1>
            {k.perex && <p className="mt-8 max-w-[52ch] text-xl leading-relaxed">{k.perex}</p>}
          </div>
        </section>

        {/* KONTAKTY + OTEVÍRACÍ DOBA */}
        <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-12 md:px-10 md:pb-24">
          <address className="not-italic md:col-span-7">
            <dl className="divide-y divide-orech/15 border-y-2 border-orech">
              {nastaveni.telefon && (
                <div className="grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                  <dt className="text-kura">Telefon</dt>
                  <dd>
                    <a href={`tel:${tel}`} className="font-display text-3xl font-semibold hover:text-kura md:text-4xl">
                      {nastaveni.telefon}
                    </a>
                  </dd>
                </div>
              )}
              <div className="grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                <dt className="text-kura">E-mail</dt>
                <dd>
                  <a href={`mailto:${nastaveni.email}`} className="font-display text-2xl font-semibold break-all hover:text-kura md:text-3xl">
                    {nastaveni.email}
                  </a>
                </dd>
              </div>
              {adresa && (
                <div className="grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                  <dt className="text-kura">Dílna</dt>
                  <dd>
                    <p className="font-display text-2xl font-medium whitespace-pre-line">{adresa}</p>
                    {mapa && (
                      <a href={mapa} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline decoration-dub decoration-2 underline-offset-4 hover:text-kura">
                        Zobrazit na mapě ↗
                      </a>
                    )}
                  </dd>
                </div>
              )}
              {!!fakturace.length && (
                <div className="grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                  <dt className="text-kura">Fakturace</dt>
                  <dd>{fakturace.join(', ')}</dd>
                </div>
              )}
              {!!site.length && (
                <div className="grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                  <dt className="text-kura">Sledujte nás</dt>
                  <dd className="flex flex-wrap gap-x-6">
                    {site.map((s) => (
                      <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-dub decoration-2 underline-offset-4 hover:text-kura">
                        {s.label}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </address>

          {!!k.oteviraciDoba.length && (
            <aside className="self-start bg-pila/60 p-7 md:col-span-4 md:col-start-9 md:p-9" aria-labelledby="oteviraci-doba">
              <h2 id="oteviraci-doba" className="font-display text-2xl font-bold">
                Otevírací doba dílny
              </h2>
              <dl className="mt-5 space-y-2">
                {k.oteviraciDoba.map((o, i) => (
                  <div key={i} className="flex justify-between gap-4 border-b border-orech/15 pb-2">
                    <dt>{o.dny}</dt>
                    <dd className="text-right font-display font-medium">{o.cas}</dd>
                  </div>
                ))}
              </dl>
              {k.oteviraciPoznamka && <p className="mt-5 text-base text-kura">{k.oteviraciPoznamka}</p>}
            </aside>
          )}
        </section>

        {/* JAK K NÁM */}
        {k.jakKNam && (
          <section className="border-t border-orech/15">
            <div className="mx-auto grid max-w-7xl gap-8 px-5 py-24 md:grid-cols-12 md:px-10 md:py-28">
              <h2 className="nadpis-sekce md:col-span-4">{k.jakKNamNadpis}</h2>
              <div className="max-w-[60ch] space-y-5 text-lg md:col-span-7 md:col-start-6">
                {odstavce(k.jakKNam).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* VÝZVA K POPTÁVCE */}
        <section className="bg-reka text-jasan">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-20 md:flex-row md:items-end md:justify-between md:px-10 md:py-24">
            <div>
              <h2 className="nadpis-sekce max-w-[18ch]">{k.vyzvaNadpis}</h2>
              {k.vyzvaText && <p className="mt-5 max-w-[48ch] text-lg text-jasan/85">{k.vyzvaText}</p>}
            </div>
            <Link href="/#poptavka" className="tlacitko tlacitko--svetle shrink-0 self-start md:self-auto">
              Poptat stůl
            </Link>
          </div>
        </section>
      </main>

      <Paticka nastaveni={nastaveni} />
    </>
  )
}
