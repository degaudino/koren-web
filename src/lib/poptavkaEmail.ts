import { TYPY_STOLU } from '@/payload/options'

export type PoptavkaProEmail = {
  id: number | string
  jmeno: string
  email: string
  telefon?: string
  typStolu?: string
  rozmery?: string
  zprava?: string
  pocetPriloh: number
}

const escape = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

/** Upozornění do dílny na novou poptávku – textová i HTML verze. */
export function sestavitEmailPoptavky(p: PoptavkaProEmail, serverURL = '') {
  const odkaz = `${serverURL.replace(/\/$/, '')}/admin/collections/poptavky/${p.id}`
  const typ = p.typStolu ? TYPY_STOLU.find((t) => t.value === p.typStolu)?.label : undefined

  const radky: [string, string | undefined][] = [
    ['Jméno', p.jmeno],
    ['E-mail', p.email],
    ['Telefon', p.telefon],
    ['Typ stolu', typ],
    ['Rozměry', p.rozmery],
    ['Přílohy', p.pocetPriloh ? `${p.pocetPriloh} – najdete je v administraci` : undefined],
  ]
  const vyplnene = radky.filter((r): r is [string, string] => Boolean(r[1]))

  const text = [
    ...vyplnene.map(([k, v]) => `${k}: ${v}`),
    p.zprava ? `\n${p.zprava}` : '',
    `\nDetail v administraci: ${odkaz}`,
    'Na tento e-mail můžete rovnou odpovědět – odpověď půjde zákazníkovi.',
  ]
    .filter(Boolean)
    .join('\n')

  const html = `<div style="font-family:Georgia,serif;font-size:15px;line-height:1.5;color:#2a1f18">
<h2 style="margin:0 0 12px">Nová poptávka</h2>
<table style="border-collapse:collapse">${vyplnene
    .map(
      ([k, v]) =>
        `<tr><td style="padding:2px 16px 2px 0;color:#6b5a4c">${escape(k)}</td><td style="padding:2px 0">${escape(v)}</td></tr>`,
    )
    .join('')}</table>
${p.zprava ? `<p style="white-space:pre-wrap;margin:16px 0;padding:12px 16px;background:#f1eee7">${escape(p.zprava)}</p>` : ''}
<p><a href="${escape(odkaz)}" style="color:#8a5a2b">Otevřít poptávku v administraci</a></p>
<p style="color:#6b5a4c;font-size:13px">Na tento e-mail můžete rovnou odpovědět – odpověď půjde zákazníkovi.</p>
</div>`

  return { subject: `Nová poptávka: ${p.jmeno}`, text, html }
}
