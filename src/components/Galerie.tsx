'use client'

import { useState } from 'react'

import type { Media } from '@/payload-types'
import { DrevoNahled } from './DrevoNahled'

export type GalerieItem = {
  id: number
  nazev: string
  popis?: string | null
  typ: string
  typLabel?: string
  drevo?: string | null
  detail: string[]
  foto: Media | null
}

type Props = {
  items: GalerieItem[]
  typy: { value: string; label: string }[]
}

export function Galerie({ items, typy }: Props) {
  const [filtr, setFiltr] = useState<string | null>(null)
  const dostupne = typy.filter((t) => items.some((i) => i.typ === t.value))
  const zobrazene = filtr ? items.filter((i) => i.typ === filtr) : items

  if (!items.length) {
    return <p className="text-kura">Galerii právě plníme. Fotky prvních stolů tu budou brzy.</p>
  }

  return (
    <>
      {dostupne.length > 1 && (
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filtrovat podle typu stolu">
          <FiltrTlacitko aktivni={filtr === null} onClick={() => setFiltr(null)}>
            Všechny
          </FiltrTlacitko>
          {dostupne.map((t) => (
            <FiltrTlacitko key={t.value} aktivni={filtr === t.value} onClick={() => setFiltr(t.value)}>
              {t.label}
            </FiltrTlacitko>
          ))}
        </div>
      )}

      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {zobrazene.map((item, i) => (
          <li key={item.id} className={i % 5 === 0 && !filtr ? 'sm:col-span-2' : ''}>
            <figure>
              <DrevoNahled
                media={item.foto}
                drevo={item.drevo}
                sizes={i % 5 === 0 ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
                className={i % 5 === 0 && !filtr ? 'aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[4/3]'}
              />
              <figcaption className="mt-4">
                <h3 className="font-display text-xl font-semibold leading-tight">{item.nazev}</h3>
                {item.popis && <p className="mt-1 max-w-[52ch] text-kura">{item.popis}</p>}
                {item.detail.length > 0 && (
                  <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    {item.detail.map((d) => (
                      <dd key={d}>{d}</dd>
                    ))}
                  </dl>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  )
}

function FiltrTlacitko({
  aktivni,
  onClick,
  children,
}: {
  aktivni: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={aktivni}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
        aktivni ? 'border-orech bg-orech text-jasan' : 'border-orech/30 hover:border-orech'
      }`}
    >
      {children}
    </button>
  )
}
