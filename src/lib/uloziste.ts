import path from 'path'

/**
 * Kam se ukládají nahrané soubory. Na hostingu s jedním trvalým diskem (Railway)
 * nastavte UPLOAD_DIR na složku na tom disku, např. /data. Jinak se použijí
 * složky media/ a uploads/ v projektu.
 */
export const ulozisteDir = (podslozka: string) =>
  process.env.UPLOAD_DIR ? path.join(process.env.UPLOAD_DIR, podslozka) : podslozka
