import { expect, test } from '@playwright/test'
import { getPayload } from 'payload'

import config from '../../src/payload.config.js'

const WEB = 'http://localhost:3000'
const SLUG_KONCEPTU = 'e2e-koncept-do-sitemap-nepatri'

test.describe('robots.txt a sitemap.xml', () => {
  test.afterAll(async () => {
    const payload = await getPayload({ config })
    await payload.delete({ collection: 'clanky', where: { slug: { equals: SLUG_KONCEPTU } } })
  })

  test('robots.txt zakazuje administraci a odkazuje na sitemap', async ({ request }) => {
    const res = await request.get(`${WEB}/robots.txt`)
    expect(res.status()).toBe(200)
    const text = await res.text()
    expect(text).toContain('Disallow: /admin')
    expect(text).toContain('Disallow: /api/')
    expect(text).toContain(`Sitemap: ${WEB}/sitemap.xml`)
  })

  test('sitemap obsahuje stránky a publikované články, ne koncepty', async ({ request }) => {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'clanky',
      draft: true,
      data: {
        nazev: 'E2E koncept',
        slug: SLUG_KONCEPTU,
        perex: 'Koncept, který na web nepatří.',
        obsah: { root: { type: 'root', children: [], direction: null, format: '', indent: 0, version: 1 } },
        _status: 'draft',
      },
    })
    const publikovane = await payload.find({ collection: 'clanky', where: { _status: { equals: 'published' } }, pagination: false })

    const res = await request.get(`${WEB}/sitemap.xml`)
    expect(res.status()).toBe(200)
    const xml = await res.text()
    for (const cesta of ['/', '/clanky', '/kontakt', '/zasady-ochrany-osobnich-udaju']) {
      expect(xml).toContain(`<loc>${WEB}${cesta}</loc>`)
    }
    expect(publikovane.docs.length).toBeGreaterThan(0)
    for (const c of publikovane.docs) expect(xml).toContain(`<loc>${WEB}/clanky/${c.slug}</loc>`)
    expect(xml).not.toContain(SLUG_KONCEPTU)
    expect(xml).not.toContain('/admin')
  })
})
