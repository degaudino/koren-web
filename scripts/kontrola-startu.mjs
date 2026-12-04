/**
 * Kontrola před startem v produkci: srozumitelná chyba místo kryptické hlášky
 * z databáze, když chybí proměnná, disk nebo oprávnění k zápisu.
 */
import fs from 'node:fs'
import path from 'node:path'

const chyby = []

if (!process.env.PAYLOAD_SECRET) chyby.push('Chybí proměnná PAYLOAD_SECRET (tajný klíč webu).')

const db = process.env.DATABASE_URL || ''
if (!db.startsWith('file:')) chyby.push(`DATABASE_URL musí začínat „file:“ (teď: „${db || 'prázdné'}“).`)

const slozky = new Set()
if (db.startsWith('file:')) slozky.add(path.dirname(path.resolve(db.slice('file:'.length))))
if (process.env.UPLOAD_DIR) slozky.add(path.resolve(process.env.UPLOAD_DIR))

for (const dir of slozky) {
  if (!fs.existsSync(dir)) {
    chyby.push(`Složka ${dir} neexistuje – je připojený trvalý disk (Volume) s cestou ${dir}?`)
    continue
  }
  try {
    fs.accessSync(dir, fs.constants.W_OK)
  } catch {
    const uid = process.getuid?.()
    chyby.push(
      `Do složky ${dir} nelze zapisovat (web běží jako uživatel ${uid}). ` +
        'Na Railway nastavte proměnnou RAILWAY_RUN_UID=0, na vlastním serveru složce nastavte vlastníka 1000:1000.',
    )
  }
}

if (chyby.length) {
  console.error('\n✗ Web nelze spustit:\n' + chyby.map((c) => `  - ${c}`).join('\n') + '\n')
  process.exit(1)
}
console.log('✓ Kontrola před startem v pořádku')
