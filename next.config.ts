import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const produkce = process.env.NODE_ENV === 'production'

/**
 * Bezpečnostní hlavičky pro celý web i administraci.
 * CSP záměrně neomezuje skripty – Google Tag Manager načítá skripty z mnoha domén
 * a přísná CSP by měřicí kódy rozbila. Omezuje jen vložení do cizích stránek,
 * <base>, cíle formulářů a pluginy.
 */
const bezpecnostniHlavicky = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
  {
    key: 'Content-Security-Policy',
    value: ["frame-ancestors 'self'", "base-uri 'self'", "form-action 'self'", "object-src 'none'", ...(produkce ? ['upgrade-insecure-requests'] : [])].join('; '),
  },
  // HTTPS vynucené na 2 roky – jen v produkci, jinak by si prohlížeč zapamatoval HTTPS i pro localhost
  ...(produkce ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }] : []),
]

const nextConfig: NextConfig = {
  // neprozrazovat „X-Powered-By: Next.js, Payload“
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: bezpecnostniHlavicky }]
  },
  experimental: {
    // poptávkový formulář posílá až 3 přílohy, dohromady max. 25 MB (src/lib/prilohy.ts)
    serverActions: { bodySizeLimit: '26mb' },
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
