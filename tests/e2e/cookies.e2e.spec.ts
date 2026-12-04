import { expect, test, type Page } from '@playwright/test'
import { getPayload } from 'payload'

import config from '../../src/payload.config.js'

// Test mění Nastavení webu – v playwright.config.ts běží jako samostatný projekt až po ostatních testech.
test.describe.configure({ mode: 'serial' })

const TEST_GTM = 'GTM-TEST123'
type Mereni = { gtmId: string | null; cookieListaBezGtm: boolean }
let puvodni: Mereni

async function nastavit(data: Partial<Mereni>) {
  const payload = await getPayload({ config })
  await payload.updateGlobal({ slug: 'nastaveni', data })
}
/** GTM s ID, testovací zobrazení vypnuté – lišta je tu kvůli GTM. */
const nastavitGtm = (gtmId: string | null) => nastavit({ gtmId, cookieListaBezGtm: false })

/** Skutečný GTM nenačítáme – zachytíme požadavek a vrátíme prázdný skript. */
async function bezGoogle(page: Page) {
  const pozadavky: string[] = []
  await page.route('https://www.googletagmanager.com/**', (route) => {
    pozadavky.push(route.request().url())
    return route.fulfill({ contentType: 'text/javascript', body: '' })
  })
  return pozadavky
}

type Zaznam = Record<string, unknown> | unknown[]
const dataLayer = (page: Page) =>
  page.evaluate(() =>
    ((window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []).map((z) =>
      // gtag() ukládá objekt arguments – převedeme na pole
      z && typeof z === 'object' && 'length' in z && !Array.isArray(z) ? Array.from(z as ArrayLike<unknown>) : z,
    ),
  ) as Promise<Zaznam[]>

const souhlasy = (zaznamy: Zaznam[]) =>
  zaznamy.filter((z): z is unknown[] => Array.isArray(z) && z[0] === 'consent').map((z) => [z[1], z[2]])

const lista = (page: Page) => page.getByRole('region', { name: 'Cookies na našem webu' })

test.describe('Cookies lišta a Google Tag Manager', () => {
  test.beforeAll(async () => {
    const payload = await getPayload({ config })
    const n = await payload.findGlobal({ slug: 'nastaveni' })
    puvodni = { gtmId: n.gtmId ?? null, cookieListaBezGtm: n.cookieListaBezGtm ?? false }
  })
  test.afterAll(async () => {
    await nastavit(puvodni)
  })

  test('bez ID kontejneru a bez testovacího zobrazení se GTM ani lišta nenačtou', async ({ page }) => {
    await nastavitGtm(null)
    const pozadavky = await bezGoogle(page)
    await page.goto('http://localhost:3000/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(lista(page)).toBeHidden()
    await expect(page.getByRole('button', { name: 'Nastavení cookies' })).toHaveCount(0)
    expect(pozadavky).toHaveLength(0)
  })

  test('testovací zobrazení: lišta funguje i bez GTM, Google se nenačte', async ({ page }) => {
    await nastavit({ gtmId: null, cookieListaBezGtm: true })
    const pozadavky = await bezGoogle(page)
    await page.goto('http://localhost:3000/')
    await expect(lista(page)).toBeVisible()
    await lista(page).getByRole('button', { name: 'Přijmout vše' }).click()
    await expect(lista(page)).toBeHidden()
    await expect.poll(() => dataLayer(page)).toContainEqual({ event: 'cookie_consent_update', cookie_consent: { analytics: true, marketing: true } })

    await page.getByRole('button', { name: 'Nastavení cookies' }).click()
    await expect(page.getByRole('dialog', { name: 'Nastavení cookies' })).toBeVisible()
    expect(pozadavky).toHaveLength(0)
  })

  test('s ID se GTM načte se zakázaným souhlasem; odmítnutí platí i po návratu', async ({ page }) => {
    await nastavitGtm(TEST_GTM)
    const pozadavky = await bezGoogle(page)
    await page.goto('http://localhost:3000/')

    await expect(lista(page)).toBeVisible()
    expect(pozadavky[0]).toContain(`id=${TEST_GTM}`)
    expect(souhlasy(await dataLayer(page))[0]).toEqual([
      'default',
      expect.objectContaining({ analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }),
    ])

    await lista(page).getByRole('button', { name: 'Odmítnout vše' }).click()
    await expect(lista(page)).toBeHidden()
    // knihovna volá zpětná volání asynchronně – počkáme na událost
    await expect.poll(() => dataLayer(page)).toContainEqual({ event: 'cookie_consent_update', cookie_consent: { analytics: false, marketing: false } })
    expect(souhlasy(await dataLayer(page)).at(-1)).toEqual(['update', expect.objectContaining({ analytics_storage: 'denied', ad_storage: 'denied' })])

    // druhá návštěva – lišta se už neukáže, volba platí
    await page.reload()
    await expect(page.getByRole('button', { name: 'Nastavení cookies' })).toBeVisible()
    await expect(lista(page)).toBeHidden()
  })

  test('v patičce jde souhlas změnit a vracející se návštěvník ho má hned od začátku', async ({ page }) => {
    await nastavitGtm(TEST_GTM)
    await bezGoogle(page)
    await page.goto('http://localhost:3000/')
    await lista(page).getByRole('button', { name: 'Odmítnout vše' }).click()

    await page.getByRole('button', { name: 'Nastavení cookies' }).click()
    const nastaveni = page.getByRole('dialog', { name: 'Nastavení cookies' })
    await expect(nastaveni).toBeVisible()
    // přepínač kategorie Analytické
    await nastaveni.locator('label:has(input[name="cc-analytics"])').click()
    await expect(nastaveni.locator('input[name="cc-analytics"]')).toBeChecked()
    await nastaveni.getByRole('button', { name: 'Uložit nastavení' }).click()
    await expect(nastaveni).toBeHidden()

    await expect.poll(() => dataLayer(page)).toContainEqual({ event: 'cookie_consent_update', cookie_consent: { analytics: true, marketing: false } })
    expect(souhlasy(await dataLayer(page)).at(-1)).toEqual(['update', expect.objectContaining({ analytics_storage: 'granted', ad_storage: 'denied' })])

    // po obnovení stránky se souhlas obnoví z cookie ještě před načtením GTM
    await page.reload()
    await expect(page.getByRole('button', { name: 'Nastavení cookies' })).toBeVisible()
    const poNavratu = souhlasy(await dataLayer(page))
    expect(poNavratu[0][0]).toBe('default')
    expect(poNavratu[1]).toEqual(['update', expect.objectContaining({ analytics_storage: 'granted', ad_storage: 'denied' })])
  })

  test('neplatné ID administrace nepřijme', async () => {
    const payload = await getPayload({ config })
    await expect(payload.updateGlobal({ slug: 'nastaveni', data: { gtmId: 'UA-12345' } })).rejects.toThrow()
  })
})
