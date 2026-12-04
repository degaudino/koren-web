import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'
import { ADMIN_GROUPS } from '../options'

/** Texty a obrázky jednotlivých sekcí one-page webu, v pořadí, jak jdou na stránce. */
export const Stranka: GlobalConfig = {
  slug: 'stranka',
  label: 'Obsah stránky',
  admin: { group: ADMIN_GROUPS.obsah },
  access: { read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'hero',
          label: 'Úvod',
          fields: [
            { name: 'nadtitulek', label: 'Nadtitulek', type: 'text' },
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true },
            { name: 'text', label: 'Text pod nadpisem', type: 'textarea' },
            { name: 'tlacitko', label: 'Text tlačítka', type: 'text', defaultValue: 'Chci stůl na míru' },
            { name: 'obrazek', label: 'Hlavní fotka', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          name: 'onas',
          label: 'O nás',
          fields: [
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true },
            { name: 'text', label: 'Text', type: 'textarea', admin: { description: 'Odstavce oddělte prázdným řádkem.' } },
            { name: 'obrazek', label: 'Fotka (dílna, lidé)', type: 'upload', relationTo: 'media' },
            {
              name: 'cisla',
              label: 'Čísla',
              type: 'array',
              maxRows: 4,
              labels: { singular: 'Číslo', plural: 'Čísla' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'hodnota', label: 'Hodnota', type: 'text', required: true, admin: { placeholder: '120+' } },
                    { name: 'popisek', label: 'Popisek', type: 'text', required: true, admin: { placeholder: 'stolů za 5 let' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'nabidka',
          label: 'Co vyrábíme',
          fields: [
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true },
            { name: 'text', label: 'Úvodní text', type: 'textarea' },
            {
              name: 'polozky',
              label: 'Typy stolů',
              type: 'array',
              labels: { singular: 'Typ stolu', plural: 'Typy stolů' },
              fields: [
                { name: 'nazev', label: 'Název', type: 'text', required: true },
                { name: 'popis', label: 'Popis', type: 'textarea' },
                { name: 'cenaOd', label: 'Cena od', type: 'text', admin: { placeholder: 'od 38 000 Kč' } },
                { name: 'obrazek', label: 'Fotka', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
        {
          name: 'realizace',
          label: 'Naše stoly',
          description: 'Samotné stoly se spravují v kolekci „Realizace“.',
          fields: [
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true },
            { name: 'text', label: 'Úvodní text', type: 'textarea' },
          ],
        },
        {
          name: 'postup',
          label: 'Jak to probíhá',
          fields: [
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true },
            {
              name: 'kroky',
              label: 'Kroky',
              type: 'array',
              labels: { singular: 'Krok', plural: 'Kroky' },
              fields: [
                { name: 'nazev', label: 'Název', type: 'text', required: true },
                { name: 'popis', label: 'Popis', type: 'textarea' },
              ],
            },
          ],
        },
        {
          name: 'faq',
          label: 'Časté otázky',
          fields: [
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true },
            {
              name: 'otazky',
              label: 'Otázky',
              type: 'array',
              labels: { singular: 'Otázka', plural: 'Otázky' },
              fields: [
                { name: 'otazka', label: 'Otázka', type: 'text', required: true },
                { name: 'odpoved', label: 'Odpověď', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          name: 'kontakt',
          label: 'Poptávka',
          fields: [
            { name: 'nadpis', label: 'Nadpis', type: 'text', required: true },
            { name: 'text', label: 'Text', type: 'textarea' },
            {
              name: 'podekovani',
              label: 'Poděkování po odeslání',
              type: 'textarea',
              defaultValue: 'Díky! Poptávku máme a ozveme se vám do dvou pracovních dnů.',
            },
          ],
        },
      ],
    },
  ],
}
