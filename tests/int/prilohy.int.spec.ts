import { describe, expect, it } from 'vitest'

import { MAX_SOUBOR, zkontrolovatPrilohy } from '@/lib/prilohy'

const foto = (name: string, size = 1000, type = 'image/jpeg') => ({ name, size, type })

describe('kontrola příloh', () => {
  it('povolí až 3 fotky nebo PDF', () => {
    expect(zkontrolovatPrilohy([])).toBeNull()
    expect(zkontrolovatPrilohy([foto('a.jpg'), foto('b.png', 1, 'image/png'), foto('c.pdf', 1, 'application/pdf')])).toBeNull()
  })

  it('odmítne čtvrtý soubor, velký soubor, špatný typ i velký součet', () => {
    expect(zkontrolovatPrilohy([foto('a'), foto('b'), foto('c'), foto('d')])).toContain('nejvýš 3')
    expect(zkontrolovatPrilohy([foto('velka.jpg', MAX_SOUBOR + 1)])).toContain('„velka.jpg“ je větší než 10 MB')
    expect(zkontrolovatPrilohy([foto('virus.exe', 10, 'application/x-msdownload')])).toContain('nejde přiložit')
    const devet = 9 * 1024 * 1024
    expect(zkontrolovatPrilohy([foto('a', devet), foto('b', devet), foto('c', devet)])).toContain('dohromady víc než 25 MB')
  })
})
