import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'
import { ADMIN_GROUPS } from '../options'
import { GTM_ID } from '@/lib/mereni'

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
          label: 'Měření a cookies',
          fields: [
            {
              name: 'gtmId',
              label: 'ID kontejneru Google Tag Manager',
              type: 'text',
              admin: {
                placeholder: 'GTM-XXXXXXX',
                description:
                  'Po vyplnění se na webu načte Google Tag Manager a zobrazí se cookies lišta. Měřicí kódy (Google Analytics, Meta Pixel…) pak spravujete v GTM – spustí se až po souhlasu návštěvníka. Prázdné = žádné měření ani lišta. Před vyplněním upravte sekci „Cookies“ v Zásadách osobních údajů – teď uvádí, že web cookies pro měření nepoužívá.',
              },
              validate: (value: unknown) =>
                !value || (typeof value === 'string' && GTM_ID.test(value.trim().toUpperCase()))
                  ? true
                  : 'Zadejte ID ve tvaru GTM-XXXXXXX (najdete ho v Google Tag Manageru vpravo nahoře).',
            },
            {
              name: 'cookieListaBezGtm',
              label: 'Zobrazovat cookies lištu i bez GTM (testování)',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description:
                  'Lišta se ukáže i s prázdným ID kontejneru – pro vyzkoušení vzhledu a chování. Nic se přitom neměří. Bez GTM web cookies pro měření nepoužívá, takže po testování přepínač vypněte (nebo vyplňte ID GTM).',
              },
            },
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
