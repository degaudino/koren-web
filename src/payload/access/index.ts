import type { Access, FieldAccess } from 'payload'

type UserWithRole = { role?: 'admin' | 'editor' | null } | null | undefined

export const anyone: Access = () => true

export const authenticated: Access = ({ req }) => Boolean(req.user)

export const isAdmin: Access = ({ req }) => (req.user as UserWithRole)?.role === 'admin'

/** Admin může vše, ostatní přihlášení jen sebe. */
export const isAdminOrSelf: Access = ({ req }) => {
  const user = req.user as (UserWithRole & { id: number | string }) | null
  if (!user) return false
  if (user.role === 'admin') return true
  return { id: { equals: user.id } }
}

export const isAdminField: FieldAccess = ({ req }) =>
  (req.user as UserWithRole)?.role === 'admin'
