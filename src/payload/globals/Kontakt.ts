import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'
import { KONTAKT_VYCHOZI as V } from '@/lib/kontaktVychozi'

import { ADMIN_GROUPS } from '../options'

/**
 * Stránka /kontakt. Telefon, e-mail, adresa dílny a fakturační údaje
 * se berou z Nastavení webu, tady je jen text stránky.
 */
export const Kontakt: GlobalConfig = {
  slug: 'kontakt',
  label: 'Stránka Kontakt',
  admin: {
    group: ADMIN_GROUPS.obsah,
    description: 'Text stránky /kontakt. Telefon, e-mail, adresa a IČO se doplní automaticky z Nastavení webu.',
  },
  access: { read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Obsah',
          fields: [
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true, defaultValue: V.nadpis },
            { name: 'perex', label: 'Úvodní text', type: 'textarea', defaultValue: V.perex },
            {
              name: 'oteviraciDoba',
              label: 'Otevírací doba dílny',
              type: 'array',
              defaultValue: V.oteviraciDoba,
              admin: { description: 'Prázdné = sekce se nezobrazí.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'dny', label: 'Dny', type: 'text', required: true },
                    { name: 'cas', label: 'Čas', type: 'text', required: true },
                  ],
                },
              ],
            },
            { name: 'oteviraciPoznamka', label: 'Poznámka k otevírací době', type: 'textarea', defaultValue: V.oteviraciPoznamka },
            { name: 'jakKNamNadpis', label: 'Nadpis „Jak k nám“', type: 'text', defaultValue: V.jakKNamNadpis },
            {
              name: 'jakKNam',
              label: 'Jak k nám',
              type: 'textarea',
              defaultValue: V.jakKNam,
              admin: { description: 'Parkování, doprava… Odstavce oddělte prázdným řádkem.' },
            },
            {
              name: 'mapaUrl',
              label: 'Odkaz na mapu',
              type: 'text',
              admin: { description: 'Nepovinné. Prázdné = adresa dílny se vyhledá na Mapy.cz.' },
            },
          ],
        },
        {
          label: 'Výzva k poptávce',
          fields: [
            { name: 'vyzvaNadpis', label: 'Nadpis', type: 'text', defaultValue: V.vyzvaNadpis },
            { name: 'vyzvaText', label: 'Text', type: 'textarea', defaultValue: V.vyzvaText },
          ],
        },
        {
          label: 'SEO',
          fields: [
            { name: 'seoTitle', label: 'Titulek stránky', type: 'text', defaultValue: V.seoTitle },
            { name: 'seoDescription', label: 'Popis pro vyhledávače', type: 'textarea', maxLength: 170, defaultValue: V.seoDescription },
          ],
        },
      ],
    },
  ],
}
