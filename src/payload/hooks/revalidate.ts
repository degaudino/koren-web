import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * Po každé změně obsahu v administraci přegenerujeme všechny stránky webu
 * (úvod i zásady sdílejí nastavení), aby se změna projevila okamžitě.
 * Při seedování (mimo Next.js runtime) se revalidace přeskočí.
 */
const revalidateHome = async (context: Record<string, unknown> | undefined) => {
  if (context?.disableRevalidate) return
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
  } catch {
    // mimo Next.js (např. CLI skript) revalidace není k dispozici
  }
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, req }) => {
  await revalidateHome(req.context)
  return doc
}

export const revalidateCollection: CollectionAfterChangeHook = async ({ doc, req }) => {
  await revalidateHome(req.context)
  return doc
}

export const revalidateCollectionDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
  await revalidateHome(req.context)
  return doc
}
