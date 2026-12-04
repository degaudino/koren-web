import { headers } from 'next/headers'

/**
 * Veřejná adresa webu bez lomítka na konci, např. https://koren-stoly.cz.
 * Bere se z NEXT_PUBLIC_SERVER_URL; když chybí, z hlaviček požadavku
 * (Railway posílá x-forwarded-host a x-forwarded-proto).
 */
export async function adresaWebu(): Promise<string> {
  const zProstredi = process.env.NEXT_PUBLIC_SERVER_URL?.trim().replace(/\/+$/, '')
  if (zProstredi) return zProstredi
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000'
  const protokol = h.get('x-forwarded-proto') ?? (/^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? 'http' : 'https')
  return `${protokol.split(',')[0].trim()}://${host}`
}
