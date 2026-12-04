import type { CollectionConfig } from 'payload'

import { ulozisteDir } from '@/lib/uloziste'

import { anyone, authenticated } from '../access'
import { ADMIN_GROUPS } from '../options'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Obrázek / video', plural: 'Média' },
  admin: { group: ADMIN_GROUPS.obsah },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'alt',
      label: 'Popis obrázku (alt)',
      type: 'text',
      required: true,
      admin: { description: 'Krátký popis pro nevidomé a vyhledávače, např. „Ořechový jídelní stůl v kuchyni“.' },
    },
  ],
  upload: {
    staticDir: ulozisteDir('media'),
    mimeTypes: ['image/*', 'video/mp4', 'video/webm'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 800, height: 600, position: 'centre' },
      { name: 'large', width: 1600 },
      { name: 'hero', width: 2400 },
    ],
    adminThumbnail: 'thumbnail',
  },
}
