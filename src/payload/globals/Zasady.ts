import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'
import { ZASADY_VYCHOZI } from '@/lib/zasadyVychozi'

import { ADMIN_GROUPS } from '../options'

/**
 * Zásady zpracování osobních údajů (stránka /zasady-ochrany-osobnich-udaju).
 * Údaje o správci se doplňují automaticky z Nastavení webu.
 */
export const Zasady: GlobalConfig = {
  slug: 'zasady',
  label: 'Zásady osobních údajů',
  admin: {
    group: ADMIN_GROUPS.obsah,
    description:
      'Text stránky se zásadami zpracování osobních údajů. Údaje o správci (název, IČO, adresa, e-mail) se doplní automaticky z Nastavení webu.',
  },
  access: { read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'ucinnostOd',
      label: 'Platné od',
      type: 'date',
      admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd. M. yyyy' } },
    },
    {
      name: 'sekce',
      label: 'Sekce',
      type: 'array',
      defaultValue: ZASADY_VYCHOZI,
      admin: {
        description: 'Předvyplněný je výchozí návrh – upravte ho podle skutečnosti. Když je seznam prázdný, zobrazí se výchozí text. Odstavce oddělte prázdným řádkem, odrážky začněte „- “.',
        initCollapsed: true,
      },
      fields: [
        { name: 'nadpis', label: 'Nadpis', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'textarea', required: true },
      ],
    },
  ],
}
