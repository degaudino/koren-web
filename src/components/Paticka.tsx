import Link from 'next/link'

import { NastaveniCookies } from '@/components/CookieLista'
import { Logo } from '@/components/Logo'
import { KONTAKT_URL } from '@/components/Hlavicka'
import { zobrazitListu } from '@/lib/mereni'
import { ZASADY_URL } from '@/lib/odkazy'
import type { Nastaveni } from '@/payload-types'

export function Paticka({ nastaveni }: { nastaveni: Nastaveni }) {
  return (
    <footer className="bg-orech text-jasan/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-base md:flex-row md:items-center md:px-10">
        <Logo nazev={nastaveni.nazevFirmy} id="logo-paticka" className="text-2xl text-jasan" />
        <p>{[nastaveni.provozovatel, nastaveni.ico && `IČO ${nastaveni.ico}`].filter(Boolean).join(', ')}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 md:ml-auto">
          <Link href={KONTAKT_URL} className="hover:text-jasan">
            Kontakt
          </Link>
          <Link href={ZASADY_URL} className="hover:text-jasan">
            Zásady osobních údajů
          </Link>
          {zobrazitListu(nastaveni) && <NastaveniCookies className="cursor-pointer hover:text-jasan" />}
          {nastaveni.instagram && <a href={nastaveni.instagram} className="hover:text-jasan">Instagram</a>}
          {nastaveni.facebook && <a href={nastaveni.facebook} className="hover:text-jasan">Facebook</a>}
        </div>
      </div>
    </footer>
  )
}
