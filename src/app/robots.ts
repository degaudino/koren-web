import type { MetadataRoute } from 'next'

import { adresaWebu } from '@/lib/adresaWebu'

// adresa webu se zjišťuje z požadavku – soubor se nesmí vytvořit jednou při sestavení
export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const web = await adresaWebu()
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // administrace a API do vyhledávačů nepatří
      disallow: ['/admin', '/api/'],
    },
    sitemap: `${web}/sitemap.xml`,
  }
}
