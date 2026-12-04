import type { Metadata } from 'next'
import Link from 'next/link'

import { Paticka } from '@/components/Paticka'
import { getZasady } from '@/lib/content'
import { ZASADY_VYCHOZI } from '@/lib/zasadyVychozi'

export async function generateMetadata(): Promise<Metadata> {
  const { nastaveni } = await getZasady()
  return { title: `Zásady zpracování osobních údajů – ${nastaveni.nazevFirmy}` }
}

/** Odstavce oddělené prázdným řádkem; řádky začínající „- “ tvoří odrážky. */
function Text({ text }: { text: string }) {
  return text
    .split(/\n\s*\n/)
    .filter((b) => b.trim())
    .map((blok, i) => {
      const radky = blok.split('\n').map((r) => r.trim())
      if (radky.every((r) => r.startsWith('- '))) {
        return (
          <ul key={i} className="list-disc space-y-1 pl-6">
            {radky.map((r, j) => (
              <li key={j}>{r.slice(2)}</li>
            ))}
          </ul>
        )
      }
      return (
        <p key={i} className="whitespace-pre-line">
          {blok.trim()}
        </p>
      )
    })
}

export default async function ZasadyPage() {
  const { nastaveni, zasady } = await getZasady()
  const sekce = zasady.sekce?.length ? zasady.sekce : ZASADY_VYCHOZI
  const spravce = [
    nastaveni.provozovatel || nastaveni.nazevFirmy,
    nastaveni.ico && `IČO ${nastaveni.ico}`,
    nastaveni.dilna?.replace(/\n/g, ', '),
  ].filter(Boolean)

  return (
    <>
      <header className="border-b border-orech/10">
        <div className="mx-auto flex max-w-3xl items-center gap-6 px-5 py-4 md:px-10">
          <Link href="/" className="font-display text-2xl font-extrabold tracking-tight" style={{ fontVariationSettings: "'wdth' 75" }}>
            {nastaveni.nazevFirmy}
          </Link>
          <Link href="/" className="ml-auto font-display hover:text-kura">
            ← Zpět na web
          </Link>
        </div>
      </header>

      <main id="obsah" className="mx-auto max-w-3xl px-5 py-14 md:px-10 md:py-20">
        <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl" style={{ fontVariationSettings: "'wdth' 80" }}>
          Zásady zpracování osobních údajů
        </h1>
        {zasady.ucinnostOd && (
          <p className="mt-3 text-kura">Platné od {new Date(zasady.ucinnostOd).toLocaleDateString('cs-CZ')}</p>
        )}

        <section className="mt-10 space-y-4">
          <h2 className="font-display text-2xl font-bold">Kdo s vašimi údaji zachází</h2>
          <p>
            Správcem osobních údajů je {spravce.join(', ')}. S čímkoli ohledně vašich údajů nám napište na{' '}
            <a href={`mailto:${nastaveni.email}`} className="underline decoration-dub underline-offset-4 hover:text-kura">
              {nastaveni.email}
            </a>
            {nastaveni.telefon && <> nebo zavolejte na {nastaveni.telefon}</>}.
          </p>
        </section>

        {sekce.map((s, i) => (
          <section key={i} className="mt-10 space-y-4">
            <h2 className="font-display text-2xl font-bold">{s.nadpis}</h2>
            <Text text={s.text} />
          </section>
        ))}
      </main>

      <Paticka nastaveni={nastaveni} />
    </>
  )
}
