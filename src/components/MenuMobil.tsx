'use client'

import type { ReactNode } from 'react'

/** Rozbalovací menu pro mobil; po kliknutí na odkaz se zavře (i u kotev na stejné stránce). */
export function MenuMobil({ children }: { children: ReactNode }) {
  return (
    <details className="menu-mobil relative md:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2 py-2 font-display font-semibold" aria-label="Menu">
        <span className="menu-ikona" aria-hidden="true" />
        Menu
      </summary>
      <nav
        aria-label="Hlavní (mobil)"
        className="absolute top-full right-0 mt-3 flex w-56 flex-col border border-orech/15 bg-jasan py-2 font-display text-lg shadow-lg"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) e.currentTarget.closest('details')?.removeAttribute('open')
        }}
      >
        {children}
      </nav>
    </details>
  )
}
