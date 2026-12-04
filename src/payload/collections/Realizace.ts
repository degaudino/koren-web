import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'
import { ADMIN_GROUPS, DREVINY, PODNOZE, TYPY_STOLU } from '../options'

export const Realizace: CollectionConfig = {
  slug: 'realizace',
  labels: { singular: 'Realizace', plural: 'Realizace' },
  admin: {
    useAsTitle: 'nazev',
    defaultColumns: ['nazev', 'typ', 'drevo', 'zobrazit', 'poradi'],
    group: ADMIN_GROUPS.obsah,
    description: 'Hotové stoly zobrazené v galerii v sekci „Naše stoly“.',
  },
  defaultSort: 'poradi',
  access: {
    read: anyone,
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
      name: 'popis',
      label: 'Krátký popis',
      type: 'textarea',
      admin: { description: 'Např. „Pro rodinu z Brna, která chtěla stůl pro 10 lidí.“' },
    },
    {
      name: 'fotky',
      label: 'Fotky',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'První fotka se použije jako náhled.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'typ', label: 'Typ stolu', type: 'select', options: [...TYPY_STOLU], required: true },
        { name: 'drevo', label: 'Dřevo', type: 'select', options: [...DREVINY] },
        { name: 'podnoz', label: 'Podnož', type: 'select', options: [...PODNOZE] },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'rozmery', label: 'Rozměry', type: 'text', admin: { placeholder: '260 × 100 cm' } },
        { name: 'misto', label: 'Místo', type: 'text', admin: { placeholder: 'Brno' } },
      ],
    },
    {
      name: 'zobrazit',
      label: 'Zobrazit na webu',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'poradi',
      label: 'Pořadí',
      type: 'number',
      defaultValue: 100,
      admin: { position: 'sidebar', description: 'Nižší číslo = dříve v galerii.' },
    },
  ],
}
