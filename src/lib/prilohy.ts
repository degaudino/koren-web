/** Pravidla pro přílohy poptávky – sdílí je formulář (okamžitá kontrola) i server. */
export const MAX_PRILOH = 3
export const MAX_SOUBOR = 10 * 1024 * 1024
export const MAX_CELKEM = 25 * 1024 * 1024
export const POVOLENE_TYPY = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf']

type Soubor = { name: string; size: number; type: string }

/** Vrátí chybovou hlášku, nebo null, když jsou přílohy v pořádku. */
export function zkontrolovatPrilohy(soubory: Soubor[]): string | null {
  if (soubory.length > MAX_PRILOH) return `Přiložit jde nejvýš ${MAX_PRILOH} soubory – vybrali jste ${soubory.length}.`
  const velky = soubory.find((s) => s.size > MAX_SOUBOR)
  if (velky) return `Soubor „${velky.name}“ je větší než 10 MB. Zkuste menší fotku.`
  const spatny = soubory.find((s) => !POVOLENE_TYPY.includes(s.type))
  if (spatny) return `Soubor „${spatny.name}“ nejde přiložit – jen fotky (JPG, PNG, WebP, HEIC) nebo PDF.`
  if (soubory.reduce((a, s) => a + s.size, 0) > MAX_CELKEM) return 'Přílohy mají dohromady víc než 25 MB. Zkuste menší fotky.'
  return null
}

export const velikost = (b: number) =>
  b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} kB`
