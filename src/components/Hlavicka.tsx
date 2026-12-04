import Link from 'next/link'

import { Logo } from './Logo'
import { MenuMobil } from './MenuMobil'

export const KONTAKT_URL = '/kontakt'
export const CLANKY_URL = '/clanky'

const ODKAZY = [
  { href: '/#stoly', label: 'Naše stoly' },
  { href: '/#postup', label: 'Jak to probíhá' },
  { href: '/#otazky', label: 'Otázky' },
  { href: CLANKY_URL, label: 'Články' },
  { href: KONTAKT_URL, label: 'Kontakt' },
]

/** Společná hlavička všech stránek. `aktivni` = href aktuální stránky (zvýrazní se v menu). */
export function Hlavicka({ nazevFirmy, aktivni }: { nazevFirmy: string; aktivni?: string }) {
  const odkaz = (o: (typeof ODKAZY)[number], className: string) => (
    <Link
      key={o.href}
      href={o.href}
      aria-current={aktivni === o.href ? 'page' : undefined}
      className={`${className} aria-[current=page]:underline aria-[current=page]:decoration-dub aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8`}
    >
      {o.label}
    </Link>
  )

  return (
    <>
      <a href="#obsah" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-jasan focus:px-4 focus:py-2">
        Přeskočit na obsah
      </a>

      <header className="sticky top-0 z-40 border-b border-orech/10 bg-jasan/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-3 md:gap-6 md:px-10">
          <Link href="/" className="text-[1.6rem] hover:text-kura" aria-label={`${nazevFirmy} – úvodní stránka`}>
            <Logo nazev={nazevFirmy} id="logo-hlavicka" />
          </Link>

          <nav aria-label="Hlavní" className="ml-auto hidden items-center gap-7 font-display md:flex">
            {ODKAZY.map((o) => odkaz(o, 'hover:text-kura'))}
          </nav>

          <Link href="/#poptavka" className="tlacitko ml-auto !px-5 !py-2 !text-base md:ml-0">
            Poptat stůl
          </Link>

          <MenuMobil>{ODKAZY.map((o) => odkaz(o, 'px-5 py-2.5 hover:bg-pila/60'))}</MenuMobil>
        </div>
      </header>
    </>
  )
}
