export const TYPY_STOLU = [
  { label: 'Jídelní stůl', value: 'jidelni' },
  { label: 'River stůl (epoxid)', value: 'river' },
  { label: 'Konferenční stolek', value: 'konferencni' },
  { label: 'Pracovní / kancelářský stůl', value: 'pracovni' },
  { label: 'Jiné / zatím nevím', value: 'jine' },
] as const

export const DREVINY = [
  { label: 'Dub', value: 'dub' },
  { label: 'Ořech', value: 'orech' },
  { label: 'Jasan', value: 'jasan' },
  { label: 'Jilm', value: 'jilm' },
] as const

export const PODNOZE = [
  { label: 'Ocel (černá)', value: 'ocel' },
  { label: 'Dřevo', value: 'drevo' },
  { label: 'Nerez', value: 'nerez' },
  { label: 'Elektrická výškově stavitelná', value: 'elektricka' },
] as const

export const STAV_POPTAVKY = [
  { label: 'Nová', value: 'nova' },
  { label: 'Řeší se', value: 'resi-se' },
  { label: 'Vyřízeno', value: 'vyrizeno' },
  { label: 'Zamítnuto / spam', value: 'zamitnuto' },
] as const

export const ADMIN_GROUPS = {
  obsah: 'Obsah webu',
  poptavky: 'Poptávky',
  system: 'Systém',
} as const
