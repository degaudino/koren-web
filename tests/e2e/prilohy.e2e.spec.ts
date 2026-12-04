import { expect, test, type Page } from '@playwright/test'
import { getPayload } from 'payload'

import config from '../../src/payload.config.js'

const EMAIL = 'e2e-prilohy@example.com'

// 1×1 px PNG
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
)
const obrazky = (n: number) => Array.from({ length: n }, (_, i) => ({ name: `foto-${i + 1}.png`, mimeType: 'image/png', buffer: PNG }))

async function uklid() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'poptavky', where: { email: { equals: EMAIL } }, depth: 0 })
  for (const p of docs) {
    const ids = (p.prilohy ?? []).map((x) => (typeof x === 'object' ? x.id : x))
    await payload.delete({ collection: 'poptavky', id: p.id })
    for (const id of ids) await payload.delete({ collection: 'prilohy', id })
  }
}

async function vyplnit(page: Page) {
  await page.goto('http://localhost:3000/#poptavka')
  await page.getByLabel('Jméno').fill('E2E přílohy')
  await page.getByLabel('E-mail').fill(EMAIL)
  await page.getByRole('checkbox').check()
}

test.describe('Přílohy poptávky', () => {
  test.beforeAll(uklid)
  test.afterAll(uklid)

  test('víc než 3 soubory formulář hned odmítne', async ({ page }) => {
    await vyplnit(page)
    await page.locator('#prilohy').setInputFiles(obrazky(4))
    await expect(page.getByText('Přiložit jde nejvýš 3 soubory – vybrali jste 4.')).toBeVisible()
  })

  test('křížkem jde soubor odebrat a pak se odešlou jen zbývající', async ({ page }) => {
    test.setTimeout(90_000)
    await vyplnit(page)
    await page.locator('#prilohy').setInputFiles(obrazky(4))
    await expect(page.getByText('vybrali jste 4')).toBeVisible()

    await page.getByRole('button', { name: 'Odebrat soubor foto-2.png' }).click()
    await expect(page.getByRole('list', { name: 'Vybrané přílohy' }).getByRole('listitem')).toHaveCount(3)
    await expect(page.getByText('vybrali jste')).toHaveCount(0)
    expect(await page.locator('#prilohy').evaluate((el: HTMLInputElement) => el.files?.length)).toBe(3)

    await page.getByRole('button', { name: 'Odeslat poptávku' }).click()
    await expect(page.getByText('Poptávka odeslána')).toBeVisible({ timeout: 30_000 })

    const payload = await getPayload({ config })
    const { docs } = await payload.find({ collection: 'poptavky', where: { email: { equals: EMAIL } }, depth: 1 })
    const nazvy = docs.flatMap((d) => (d.prilohy ?? []).map((p) => (typeof p === 'object' ? p.filename : ''))).sort()
    expect(nazvy).toEqual(['foto-1.png', 'foto-3.png', 'foto-4.png'])
    await uklid()
  })

  test('3 soubory se uloží k poptávce', async ({ page }) => {
    test.setTimeout(90_000)
    await vyplnit(page)
    await page.locator('#prilohy').setInputFiles(obrazky(3))
    await expect(page.getByRole('list', { name: 'Vybrané přílohy' }).getByRole('listitem')).toHaveCount(3)

    await page.getByRole('button', { name: 'Odeslat poptávku' }).click()
    await expect(page.getByText('Poptávka odeslána')).toBeVisible({ timeout: 30_000 })

    const payload = await getPayload({ config })
    const { docs } = await payload.find({ collection: 'poptavky', where: { email: { equals: EMAIL } }, depth: 1 })
    expect(docs).toHaveLength(1)
    const nazvy = (docs[0].prilohy ?? []).map((p) => (typeof p === 'object' ? p.filename : '')).sort()
    expect(nazvy).toEqual(['foto-1.png', 'foto-2.png', 'foto-3.png'])
  })
})
