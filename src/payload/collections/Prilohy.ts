import type { CollectionConfig } from 'payload'

import { ulozisteDir } from '@/lib/uloziste'

import { authenticated } from '../access'
import { ADMIN_GROUPS } from '../options'

/**
 * Přílohy z poptávkového formuláře (inspirace od zákazníků).
 * Na rozdíl od Médií nejsou veřejně čitelné.
 */
export const Prilohy: CollectionConfig = {
  slug: 'prilohy',
  labels: { singular: 'Příloha poptávky', plural: 'Přílohy poptávek' },
  admin: { group: ADMIN_GROUPS.poptavky, hidden: ({ user }) => !user },
  access: {
    read: authenticated,
    create: authenticated, // veřejné nahrání jde jen přes server action (local API)
    update: authenticated,
    delete: authenticated,
  },
  fields: [],
  upload: {
    staticDir: ulozisteDir('uploads/prilohy'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf'],
    adminThumbnail: ({ doc }) => (typeof doc.url === 'string' ? doc.url : null),
  },
}
