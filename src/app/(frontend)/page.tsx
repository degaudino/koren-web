import Image from 'next/image'

import { DrevoNahled } from '@/components/DrevoNahled'
import { Galerie, type GalerieItem } from '@/components/Galerie'
import { Letokruhy } from '@/components/Letokruhy'
import { PoptavkaForm } from '@/components/PoptavkaForm'
import { asMedia, getContent, labelOf } from '@/lib/content'
import { DREVINY, PODNOZE, TYPY_STOLU } from '@/payload/options'

const typy = TYPY_STOLU.map(({ value, label }) => ({ value, label }))

export default async function HomePage() {
  const { stranka, nastaveni, realizace } = await getContent()
  const { hero, onas, nabidka, postup, faq, kontakt } = stranka

  const galerie: GalerieItem[] = realizace.map((r) => ({
    id: r.id,
    nazev: r.nazev,
    popis: r.popis,
    typ: r.typ,
    drevo: r.drevo,
    foto: asMedia(r.fotky?.[0]),
    detail: [
      labelOf(DREVINY, r.drevo),
      r.rozmery,
      labelOf(PODNOZE, r.podnoz) && `podnož ${labelOf(PODNOZE, r.podnoz)!.toLowerCase()}`,
      r.misto,
    ].filter((x): x is string => Boolean(x)),
  }))

  const heroFoto = asMedia(hero.obrazek)
  const onasFoto = asMedia(onas.obrazek)
  const odstavce = (onas.text ?? '').split(/\n\s*\n/).filter(Boolean)
  const tel = nastaveni.telefon?.replace(/\s/g, '')

  return (
    <>
      <a href="#obsah" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-jasan focus:px-4 focus:py-2">
        Přeskočit na obsah
      </a>

      <header className="sticky top-0 z-40 border-b border-orech/10 bg-jasan/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-3 md:px-10">
          <a href="#" className="font-display text-2xl font-extrabold tracking-tight" style={{ fontVariationSettings: "'wdth' 75" }}>
            {nastaveni.nazevFirmy}
          </a>
          <nav aria-label="Hlavní" className="ml-auto hidden items-center gap-7 font-display md:flex">
            <a href="#stoly" className="hover:text-kura">Naše stoly</a>
            <a href="#postup" className="hover:text-kura">Jak to probíhá</a>
            <a href="#otazky" className="hover:text-kura">Otázky</a>
          </nav>
          <a href="#poptavka" className="tlacitko ml-auto !px-5 !py-2 !text-base md:ml-0">
            Poptat stůl
          </a>
        </div>
      </header>

      <main id="obsah">
        {/* ÚVOD */}
        <section className="relative overflow-hidden">
          <Letokruhy className="pointer-events-none absolute top-1/2 -right-[30vw] w-[110vw] max-w-none -translate-y-1/2 opacity-60 sm:-right-[22vw] sm:w-[80vw] lg:-right-[12vw] lg:w-[62vw] lg:opacity-100" />
          <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-24 md:px-10 md:pt-32 md:pb-36">
            {hero.nadtitulek && <p className="mb-6 font-display text-lg text-kura">{hero.nadtitulek}</p>}
            <h1
              className="max-w-[13ch] font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.02em] sm:text-7xl lg:text-[6.5rem]"
              style={{ fontVariationSettings: "'wdth' 78, 'opsz' 96" }}
            >
              {hero.nadpis}
            </h1>
            {hero.text && <p className="mt-8 max-w-[46ch] text-xl leading-relaxed">{hero.text}</p>}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#poptavka" className="tlacitko">
                {hero.tlacitko || 'Poptat stůl'}
              </a>
              {nastaveni.telefon && (
                <a href={`tel:${tel}`} className="font-display text-lg underline decoration-dub decoration-2 underline-offset-4">
                  nebo zavolejte {nastaveni.telefon}
                </a>
              )}
            </div>
          </div>
        </section>

        {heroFoto && (
          <div className="relative mx-auto aspect-[21/9] max-w-7xl md:px-10">
            <div className="relative h-full overflow-hidden md:rounded-sm">
              <Image src={heroFoto.sizes?.hero?.url || heroFoto.url!} alt={heroFoto.alt} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
            </div>
          </div>
        )}

        {/* O NÁS */}
        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-7">
            <h2 className="nadpis-sekce max-w-[16ch]">{onas.nadpis}</h2>
            <div className="mt-8 max-w-[60ch] space-y-5 text-lg">
              {odstavce.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="md:col-span-5 md:pt-4">
            {onasFoto && (
              <div className="relative mb-10 aspect-[4/5] overflow-hidden">
                <Image src={onasFoto.sizes?.large?.url || onasFoto.url!} alt={onasFoto.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
            )}
            {!!onas.cisla?.length && (
              <dl className="divide-y divide-orech/15 border-y border-orech/15">
                {onas.cisla.map((c) => (
                  <div key={c.id} className="flex items-baseline gap-5 py-4">
                    <dt className="w-28 shrink-0 font-display text-3xl font-bold" style={{ fontVariationSettings: "'wdth' 80" }}>
                      {c.hodnota}
                    </dt>
                    <dd className="text-kura">{c.popisek}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>

        {/* CO VYRÁBÍME – jako ceník z dílny */}
        <section className="bg-pila/60">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
            <div className="grid gap-6 md:grid-cols-12">
              <h2 className="nadpis-sekce md:col-span-5">{nabidka.nadpis}</h2>
              {nabidka.text && <p className="max-w-[52ch] text-lg text-kura md:col-span-6 md:col-start-7 md:pt-3">{nabidka.text}</p>}
            </div>
            <ul className="mt-14 border-t-2 border-orech">
              {nabidka.polozky?.map((p) => {
                const foto = asMedia(p.obrazek)
                return (
                  <li key={p.id} className="grid items-baseline gap-x-8 gap-y-2 border-b border-orech/20 py-7 md:grid-cols-12">
                    <h3 className="font-display text-2xl font-semibold md:col-span-4 md:text-3xl">{p.nazev}</h3>
                    <p className="max-w-[56ch] text-kura md:col-span-5">{p.popis}</p>
                    <p className="font-display text-lg font-medium md:col-span-3 md:text-right">{p.cenaOd}</p>
                    {foto && (
                      <DrevoNahled media={foto} sizes="(min-width: 768px) 33vw, 100vw" className="mt-3 aspect-[3/1] md:col-span-12" />
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* NAŠE STOLY */}
        <section id="stoly" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <h2 className="nadpis-sekce">{stranka.realizace.nadpis}</h2>
          {stranka.realizace.text && <p className="mt-5 mb-10 max-w-[52ch] text-lg text-kura">{stranka.realizace.text}</p>}
          <Galerie items={galerie} typy={typy} />
        </section>

        {/* JAK TO PROBÍHÁ – skutečná posloupnost, proto čísla */}
        {!!postup.kroky?.length && (
          <section id="postup" className="border-t border-orech/15">
            <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
              <h2 className="nadpis-sekce">{postup.nadpis}</h2>
              <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
                {postup.kroky.map((k, i) => (
                  <li key={k.id} className="relative border-t-2 border-dub pt-5">
                    <span className="font-display text-sm font-semibold text-kura">Krok {i + 1}</span>
                    <h3 className="mt-1 font-display text-2xl font-semibold">{k.nazev}</h3>
                    {k.popis && <p className="mt-2 text-base text-kura">{k.popis}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ČASTÉ OTÁZKY */}
        {!!faq.otazky?.length && (
          <section id="otazky" className="faq border-t border-orech/15">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
              <h2 className="nadpis-sekce md:col-span-4">{faq.nadpis}</h2>
              <div className="md:col-span-8">
                {faq.otazky.map((q) => (
                  <details key={q.id} className="group border-b border-orech/20">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-xl font-medium md:text-2xl">
                      {q.otazka}
                      <span className="znak mt-0.5 shrink-0 text-3xl leading-none font-light text-dub" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p className="max-w-[62ch] pb-6 text-lg text-kura">{q.odpoved}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* POPTÁVKA */}
        <section id="poptavka" className="bg-reka text-jasan">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="nadpis-sekce">{kontakt.nadpis}</h2>
              {kontakt.text && <p className="mt-6 max-w-[40ch] text-lg text-jasan/85">{kontakt.text}</p>}
              <address className="mt-10 space-y-1 not-italic">
                {nastaveni.telefon && (
                  <p>
                    <a href={`tel:${tel}`} className="font-display text-2xl font-semibold hover:underline">
                      {nastaveni.telefon}
                    </a>
                  </p>
                )}
                <p>
                  <a href={`mailto:${nastaveni.email}`} className="font-display text-xl hover:underline">
                    {nastaveni.email}
                  </a>
                </p>
                {nastaveni.dilna && <p className="whitespace-pre-line pt-4 text-jasan/75">{nastaveni.dilna}</p>}
              </address>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <PoptavkaForm typy={typy} podekovani={kontakt.podekovani || 'Díky, ozveme se.'} />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-orech text-jasan/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-base md:flex-row md:items-center md:px-10">
          <p className="font-display text-xl font-extrabold text-jasan" style={{ fontVariationSettings: "'wdth' 75" }}>
            {nastaveni.nazevFirmy}
          </p>
          <p>
            {[nastaveni.provozovatel, nastaveni.ico && `IČO ${nastaveni.ico}`].filter(Boolean).join(', ')}
          </p>
          <div className="flex gap-6 md:ml-auto">
            {nastaveni.instagram && <a href={nastaveni.instagram} className="hover:text-jasan">Instagram</a>}
            {nastaveni.facebook && <a href={nastaveni.facebook} className="hover:text-jasan">Facebook</a>}
          </div>
        </div>
      </footer>
    </>
  )
}
