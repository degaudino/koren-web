import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminField, isAdminOrSelf } from '../access'
import { ADMIN_GROUPS } from '../options'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Uživatel', plural: 'Uživatelé' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['jmeno', 'email', 'role'],
    group: ADMIN_GROUPS.system,
  },
  auth: {
    cookies: {
      // přihlašovací cookie jen přes HTTPS (Railway); lokálně (http://localhost) by se neuložila.
      // Pro produkční běh bez HTTPS (např. docker na vlastním počítači) nastavte COOKIE_SECURE=false.
      secure: process.env.NODE_ENV === 'production' && process.env.COOKIE_SECURE !== 'false',
      sameSite: 'Lax',
    },
  },
  access: {
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  hooks: {
    // první vytvořený účet (přes "create first user") je vždy admin
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'jmeno', label: 'Jméno', type: 'text' },
    {
      name: 'role',
      label: 'Role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      access: { update: isAdminField, create: isAdminField },
      options: [
        { label: 'Administrátor', value: 'admin' },
        { label: 'Editor obsahu', value: 'editor' },
      ],
      admin: {
        description: 'Editor může upravovat obsah webu a poptávky, ale ne spravovat uživatele.',
      },
    },
  ],
}
