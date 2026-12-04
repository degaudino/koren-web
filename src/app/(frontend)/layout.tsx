import type { Metadata } from 'next'
import { Bricolage_Grotesque, Source_Serif_4 } from 'next/font/google'
import React from 'react'

import { CookieLista } from '@/components/CookieLista'
import { asMedia, getContent } from '@/lib/content'
import { gtmId, gtmSkript, zobrazitListu } from '@/lib/mereni'
import './styles.css'

// Obsah se čte z databáze při každém požadavku (SQLite je lokální a rychlá).
// Web se tak dá sestavit bez databáze (Docker) a nikdy neukáže zastaralý obsah.
export const dynamic = 'force-dynamic'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth', 'opsz'],
  variable: '--font-bricolage',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-source-serif',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const { nastaveni } = await getContent()
  const og = asMedia(nastaveni.ogImage)
  return {
    title: nastaveni.seoTitle,
    description: nastaveni.seoDescription ?? undefined,
    icons: { icon: { url: '/icon.svg', type: 'image/svg+xml' } },
    metadataBase: process.env.NEXT_PUBLIC_SERVER_URL ? new URL(process.env.NEXT_PUBLIC_SERVER_URL) : undefined,
    openGraph: {
      title: nastaveni.seoTitle,
      description: nastaveni.seoDescription ?? undefined,
      locale: 'cs_CZ',
      type: 'website',
      images: og?.url ? [{ url: og.sizes?.large?.url || og.url, alt: og.alt }] : undefined,
    },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { nastaveni } = await getContent()
  // Nastavení webu → Měření a cookies: GTM jen s vyplněným ID, lišta i v testovacím režimu bez GTM
  const gtm = gtmId(nastaveni.gtmId)
  const lista = zobrazitListu(nastaveni)
  return (
    <html lang="cs" className={`${bricolage.variable} ${sourceSerif.variable}`}>
      {gtm && (
        <head>
          {/* souhlas „zakázáno“ musí platit dřív, než se GTM načte */}
          <script id="gtm" dangerouslySetInnerHTML={{ __html: gtmSkript(gtm) }} />
        </head>
      )}
      <body>
        {children}
        {lista && <CookieLista />}
      </body>
    </html>
  )
}
