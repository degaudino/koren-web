import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ClanekKarta, datum } from '@/components/ClanekKarta'
import { CLANKY_URL, Hlavicka } from '@/components/Hlavicka'
import { Paticka } from '@/components/Paticka'
import { asMedia, getClanek, getClanky } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { nastaveni, clanek } = await getClanek(slug)
  if (!clanek) return {}
  const obrazek = asMedia(clanek.obrazek)
  return {
    title: `${clanek.seoTitle || clanek.nazev} – ${nastaveni.nazevFirmy}`,
    description: clanek.seoDescription || clanek.perex,
    alternates: { canonical: `${CLANKY_URL}/${clanek.slug}` },
    openGraph: {
      type: 'article',
      title: clanek.seoTitle || clanek.nazev,
      description: clanek.seoDescription || clanek.perex,
      publishedTime: clanek.datumPublikace,
      locale: 'cs_CZ',
      images: obrazek?.url ? [{ url: obrazek.sizes?.large?.url || obrazek.url, alt: obrazek.alt }] : undefined,
    },
  }
}

export default async function ClanekPage({ params }: Props) {
  const { slug } = await params
  const [{ nastaveni, clanek }, { clanky }] = await Promise.all([getClanek(slug), getClanky()])
  if (!clanek) notFound()

  const obrazek = asMedia(clanek.obrazek)
  const dalsi = clanky.filter((c) => c.id !== clanek.id).slice(0, 2)

  return (
    <>
      <Hlavicka nazevFirmy={nastaveni.nazevFirmy} aktivni={CLANKY_URL} />

      <main id="obsah">
        <article className="mx-auto max-w-3xl px-5 pt-12 pb-20 md:px-10 md:pt-20 md:pb-28">
          <Link href={CLANKY_URL} className="font-display text-kura hover:text-orech">
            ← Všechny články
          </Link>
          <time dateTime={clanek.datumPublikace} className="mt-10 block font-display text-kura">
            {datum(clanek.datumPublikace)}
          </time>
          <h1
            className="mt-3 font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.015em] md:text-6xl"
            style={{ fontVariationSettings: "'wdth' 80, 'opsz' 96" }}
          >
            {clanek.nazev}
          </h1>
          <p className="mt-8 text-xl leading-relaxed md:text-2xl">{clanek.perex}</p>

          {obrazek?.url && (
            <figure className="relative mt-12 aspect-[16/10] overflow-hidden md:-mx-16">
              <Image
                src={obrazek.sizes?.large?.url || obrazek.url}
                alt={obrazek.alt}
                fill
                priority
                sizes="(min-width: 1024px) 900px, 100vw"
                className="object-cover"
              />
            </figure>
          )}

          <RichText data={clanek.obsah} className="clanek mt-12 border-t-2 border-orech pt-10" />
        </article>

        {/* VÝZVA K POPTÁVCE */}
        <section className="bg-reka text-jasan">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-20 md:flex-row md:items-end md:justify-between md:px-10 md:py-24">
            <div>
              <h2 className="nadpis-sekce max-w-[18ch]">Chcete takový stůl?</h2>
              <p className="mt-5 max-w-[48ch] text-lg text-jasan/85">Popište nám svou představu – ozveme se s návrhem a cenou.</p>
            </div>
            <Link href="/#poptavka" className="tlacitko tlacitko--svetle shrink-0 self-start md:self-auto">
              Poptat stůl
            </Link>
          </div>
        </section>

        {!!dalsi.length && (
          <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28" aria-labelledby="dalsi-clanky">
            <h2 id="dalsi-clanky" className="nadpis-sekce">
              Další články
            </h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
              {dalsi.map((c, i) => (
                <ClanekKarta key={c.id} clanek={c} poradi={i + 1} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Paticka nastaveni={nastaveni} />
    </>
  )
}
