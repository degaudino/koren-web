import type { Access, CollectionConfig } from 'payload'

import { authenticated } from '../access'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'
import { ADMIN_GROUPS } from '../options'
import { slugify } from '@/lib/slug'

/** Veřejnost vidí jen publikované články, přihlášení i koncepty. */
const publikovaneNeboPrihlaseny: Access = ({ req }) => (req.user ? true : { _status: { equals: 'published' } })

export const Clanky: CollectionConfig = {
  slug: 'clanky',
  labels: { singular: 'Článek', plural: 'Články' },
  admin: {
    useAsTitle: 'nazev',
    defaultColumns: ['nazev', 'datumPublikace', '_status', 'updatedAt'],
    group: ADMIN_GROUPS.obsah,
    description: 'Články na stránce /clanky. Na webu se zobrazí jen publikované – rozpracovaný článek uložte jako koncept.',
  },
  defaultSort: '-datumPublikace',
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    read: publikovaneNeboPrihlaseny,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: {
    afterChange: [revalidateCollection],
    afterDelete: [revalidateCollectionDelete],
  },
  fields: [
    { name: 'nazev', label: 'Název', type: 'text', required: true },
    {
      name: 'perex',
      label: 'Perex',
      type: 'textarea',
      required: true,
      maxLength: 300,
      admin: { description: 'Krátké shrnutí – zobrazí se v přehledu článků a ve vyhledávačích.' },
    },
    { name: 'obrazek', label: 'Hlavní obrázek', type: 'upload', relationTo: 'media' },
    { name: 'obsah', label: 'Text článku', type: 'richText', required: true },
    {
      name: 'slug',
      label: 'Adresa (URL)',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Část adresy za /clanky/. Prázdné = vytvoří se z názvu.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            const zdroj = (typeof value === 'string' && value.trim()) || (data?.nazev as string | undefined) || ''
            return zdroj ? slugify(zdroj) : value
          },
        ],
      },
    },
    {
      name: 'datumPublikace',
      label: 'Datum publikace',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd. M. yyyy' } },
    },
    {
      type: 'collapsible',
      label: 'SEO',
      admin: { initCollapsed: true },
      fields: [
        { name: 'seoTitle', label: 'Titulek pro vyhledávače', type: 'text', admin: { description: 'Prázdné = název článku.' } },
        {
          name: 'seoDescription',
          label: 'Popis pro vyhledávače',
          type: 'textarea',
          maxLength: 170,
          admin: { description: 'Prázdné = perex.' },
        },
      ],
    },
  ],
}
