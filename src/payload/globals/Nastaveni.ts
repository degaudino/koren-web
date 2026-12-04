import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'
import { ADMIN_GROUPS } from '../options'

/** Kontakty, sociální sítě a SEO – vše, co se opakuje v hlavičce a patičce. */
export const Nastaveni: GlobalConfig = {
  slug: 'nastaveni',
  label: 'Nastavení webu',
  admin: { group: ADMIN_GROUPS.obsah },
  access: { read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Kontakt',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'nazevFirmy', label: 'Název firmy', type: 'text', required: true, defaultValue: 'KOŘEN' },
                { name: 'provozovatel', label: 'Provozovatel (fakturační jméno)', type: 'text' },
                { name: 'ico', label: 'IČO', type: 'text' },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'telefon', label: 'Telefon', type: 'text' },
                { name: 'email', label: 'E-mail', type: 'email', required: true },
              ],
            },
            {
              name: 'dilna',
              label: 'Adresa dílny',
              type: 'textarea',
              admin: { description: 'Zobrazí se v kontaktech a patičce. Každý řádek zvlášť.' },
            },
            {
              name: 'notifikaceEmail',
              label: 'E-mail pro nové poptávky',
              type: 'email',
              admin: {
                description:
                  'Kam posílat upozornění na novou poptávku. Prázdné = kontaktní e-mail. Odesílání vyžaduje nastavený SMTP server (viz README).',
              },
            },
          ],
        },
        {
          label: 'Sociální sítě',
          fields: [
            { name: 'instagram', label: 'Instagram (URL)', type: 'text' },
            { name: 'facebook', label: 'Facebook (URL)', type: 'text' },
          ],
        },
        {
          label: 'SEO',
          fields: [
            { name: 'seoTitle', label: 'Titulek stránky', type: 'text', required: true, defaultValue: 'KOŘEN – stoly z masivu na míru' },
            { name: 'seoDescription', label: 'Popis pro vyhledávače', type: 'textarea', maxLength: 170 },
            { name: 'ogImage', label: 'Obrázek pro sdílení', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
}
