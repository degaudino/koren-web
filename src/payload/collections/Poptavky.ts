import type { CollectionConfig } from 'payload'

import { authenticated } from '../access'
import { ADMIN_GROUPS, STAV_POPTAVKY, TYPY_STOLU } from '../options'

/**
 * Odeslané poptávky z formuláře. Vytváří je pouze server action
 * (local API s overrideAccess), přes REST/GraphQL je zápis zakázaný.
 */
export const Poptavky: CollectionConfig = {
  slug: 'poptavky',
  labels: { singular: 'Poptávka', plural: 'Poptávky' },
  admin: {
    useAsTitle: 'jmeno',
    defaultColumns: ['jmeno', 'email', 'typStolu', 'stav', 'createdAt'],
    group: ADMIN_GROUPS.poptavky,
    listSearchableFields: ['jmeno', 'email', 'telefon', 'zprava'],
  },
  defaultSort: '-createdAt',
  access: {
    read: authenticated,
    create: () => false,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'stav',
      label: 'Stav',
      type: 'select',
      options: [...STAV_POPTAVKY],
      defaultValue: 'nova',
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'poznamka',
      label: 'Interní poznámka',
      type: 'textarea',
      admin: { position: 'sidebar' },
    },
    {
      type: 'row',
      fields: [
        { name: 'jmeno', label: 'Jméno', type: 'text', required: true, admin: { readOnly: true } },
        { name: 'email', label: 'E-mail', type: 'email', required: true, admin: { readOnly: true } },
        { name: 'telefon', label: 'Telefon', type: 'text', admin: { readOnly: true } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'typStolu',
          label: 'Typ stolu',
          type: 'select',
          options: [...TYPY_STOLU],
          admin: { readOnly: true },
        },
        { name: 'rozmery', label: 'Přibližné rozměry', type: 'text', admin: { readOnly: true } },
      ],
    },
    { name: 'zprava', label: 'Zpráva', type: 'textarea', admin: { readOnly: true } },
    {
      name: 'prilohy',
      label: 'Přílohy (inspirace)',
      type: 'upload',
      relationTo: 'prilohy',
      hasMany: true,
      maxRows: 3,
      admin: { readOnly: true },
    },
    {
      name: 'souhlas',
      label: 'Potvrdil(a) seznámení se zásadami osobních údajů',
      type: 'checkbox',
      admin: { readOnly: true },
    },
  ],
}
