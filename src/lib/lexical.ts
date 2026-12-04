/**
 * Jednoduchý převod textu na formát editoru (Lexical) – pro ukázkové články v seedu.
 *   'Odstavec'            → odstavec
 *   { h2: 'Nadpis' }       → nadpis
 *   { ul: ['a', 'b'] }     → odrážky
 */
export type Blok = string | { h2: string } | { h3: string } | { ul: string[] }

const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const spolecne = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }

function uzel(b: Blok) {
  if (typeof b === 'string') return { ...spolecne, type: 'paragraph', textFormat: 0, textStyle: '', children: [text(b)] }
  if ('h2' in b) return { ...spolecne, type: 'heading', tag: 'h2', children: [text(b.h2)] }
  if ('h3' in b) return { ...spolecne, type: 'heading', tag: 'h3', children: [text(b.h3)] }
  return {
    ...spolecne,
    type: 'list',
    listType: 'bullet',
    tag: 'ul',
    start: 1,
    children: b.ul.map((t, i) => ({ ...spolecne, type: 'listitem', value: i + 1, children: [text(t)] })),
  }
}

export function lexical(bloky: Blok[]) {
  return { root: { ...spolecne, type: 'root', children: bloky.map(uzel) } }
}
