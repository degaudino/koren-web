import Link from 'next/link'

import { KONTAKT_URL } from '@/components/Hlavicka'
import type { Nastaveni } from '@/payload-types'

export const ZASADY_URL = '/zasady-ochrany-osobnich-udaju'

export function Paticka({ nastaveni }: { nastaveni: Nastaveni }) {
  return (
    <footer className="bg-orech text-jasan/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-base md:flex-row md:items-center md:px-10">
        <p className="font-display text-xl font-extrabold text-jasan" style={{ fontVariationSettings: "'wdth' 75" }}>
          {nastaveni.nazevFirmy}
        </p>
        <p>{[nastaveni.provozovatel, nastaveni.ico && `IČO ${nastaveni.ico}`].filter(Boolean).join(', ')}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 md:ml-auto">
          <Link href={KONTAKT_URL} className="hover:text-jasan">
            Kontakt
          </Link>
          <Link href={ZASADY_URL} className="hover:text-jasan">
            Zásady osobních údajů
          </Link>
          {nastaveni.instagram && <a href={nastaveni.instagram} className="hover:text-jasan">Instagram</a>}
          {nastaveni.facebook && <a href={nastaveni.facebook} className="hover:text-jasan">Facebook</a>}
        </div>
      </div>
    </footer>
  )
}
