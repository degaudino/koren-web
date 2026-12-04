import { describe, expect, it } from 'vitest'

import { sestavitEmailPoptavky } from '@/lib/poptavkaEmail'

const zaklad = {
  id: 42,
  jmeno: 'Jana Nováková',
  email: 'jana@example.com',
  pocetPriloh: 0,
}

describe('e-mail o nové poptávce', () => {
  it('obsahuje vyplněné údaje a absolutní odkaz do administrace', () => {
    const e = sestavitEmailPoptavky(
      { ...zaklad, telefon: '+420 600 000 000', typStolu: 'river', rozmery: '200 × 90', zprava: 'Dobrý den' },
      'https://koren.example/',
    )

    expect(e.subject).toBe('Nová poptávka: Jana Nováková')
    expect(e.text).toContain('Telefon: +420 600 000 000')
    expect(e.text).toContain('Typ stolu: River stůl (epoxid)')
    expect(e.text).toContain('https://koren.example/admin/collections/poptavky/42')
    expect(e.html).toContain('href="https://koren.example/admin/collections/poptavky/42"')
  })

  it('vynechá nevyplněná pole a uvede počet příloh', () => {
    const bez = sestavitEmailPoptavky(zaklad)
    expect(bez.text).not.toContain('Telefon')
    expect(bez.text).not.toContain('Přílohy')

    const s = sestavitEmailPoptavky({ ...zaklad, pocetPriloh: 3 })
    expect(s.text).toContain('Přílohy: 3 – najdete je v administraci')
  })

  it('escapuje HTML z formuláře', () => {
    const e = sestavitEmailPoptavky({
      ...zaklad,
      jmeno: '<img src=x onerror=alert(1)>',
      zprava: '<script>alert("x")</script>',
    })

    expect(e.html).not.toContain('<script>')
    expect(e.html).not.toContain('<img')
    expect(e.html).toContain('&lt;script&gt;')
  })
})
