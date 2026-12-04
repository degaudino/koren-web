import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'
import { CLANKY_STRANKA_VYCHOZI as V } from '@/lib/clankyVychozi'

import { ADMIN_GROUPS } from '../options'

/** Nadpis a úvod přehledu článků (/clanky). Samotné články jsou v kolekci Články. */
export const ClankyStranka: GlobalConfig = {
  slug: 'clankyStranka',
  label: 'Stránka Články',
  admin: {
    group: ADMIN_GROUPS.obsah,
    description: 'Nadpis a úvodní text přehledu článků na /clanky. Články samotné přidáváte v kolekci Články.',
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
            { name: 'nadtitulek', label: 'Nadtitulek', type: 'text', defaultValue: V.nadtitulek, admin: { description: 'Malý text nad nadpisem.' } },
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true, defaultValue: V.nadpis },
            { name: 'perex', label: 'Úvodní text', type: 'textarea', defaultValue: V.perex },
            {
              name: 'prazdno',
              label: 'Text, když nejsou žádné články',
              type: 'text',
              defaultValue: V.prazdno,
            },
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
