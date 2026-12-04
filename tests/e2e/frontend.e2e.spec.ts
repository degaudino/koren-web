import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('zobrazí úvod a poptávkový formulář', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/KOŘEN/)
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Odeslat poptávku' })).toBeVisible()
  })

  test('formulář ukáže chyby u prázdných povinných polí', async ({ page }) => {
    await page.goto('http://localhost:3000/#poptavka')
    await page.getByRole('button', { name: 'Odeslat poptávku' }).click()

    await expect(page.getByText('Napište, jak vám máme říkat.')).toBeVisible()
    await expect(page.getByText('Potvrďte prosím, že jste se seznámili se zásadami')).toBeVisible()
  })

  test('zásady osobních údajů jsou dostupné z formuláře i patičky', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page.locator('footer').getByRole('link', { name: 'Zásady osobních údajů' })).toBeVisible()

    await page.goto('http://localhost:3000/zasady-ochrany-osobnich-udaju')
    await expect(page.locator('h1')).toHaveText('Zásady zpracování osobních údajů')
    await expect(page.getByRole('heading', { name: 'Kdo s vašimi údaji zachází' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Vaše práva' })).toBeVisible()
  })

  test('stránka Kontakt má vlastní adresu a je v menu', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await page.getByRole('navigation', { name: 'Hlavní', exact: true }).getByRole('link', { name: 'Kontakt' }).click()

    await expect(page).toHaveURL(/\/kontakt$/)
    await expect(page).toHaveTitle(/Kontakt/)
    await expect(page.getByRole('navigation', { name: 'Hlavní', exact: true }).getByRole('link', { name: 'Kontakt' })).toHaveAttribute('aria-current', 'page')
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Otevírací doba dílny' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Zobrazit na mapě' })).toHaveAttribute('href', /mapy\.cz/)

    await page.getByRole('main').getByRole('link', { name: 'Poptat stůl' }).click()
    await expect(page).toHaveURL(/\/#poptavka$/)
  })

  test('mobilní menu otevře Kontakt', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('http://localhost:3000')
    await page.getByText('Menu', { exact: true }).click()
    await page.getByRole('navigation', { name: 'Hlavní (mobil)' }).getByRole('link', { name: 'Kontakt' }).click()
    await expect(page).toHaveURL(/\/kontakt$/)
  })

  test('články: přehled, detail a návrat zpět', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await page.getByRole('navigation', { name: 'Hlavní', exact: true }).getByRole('link', { name: 'Články' }).click()

    await expect(page).toHaveURL(/\/clanky$/)
    await expect(page.locator('h1')).toHaveText('Z dílny')

    const prvni = page.locator('main article h2 a').first()
    const nazev = (await prvni.textContent())!.trim()
    await prvni.click()

    await expect(page).toHaveURL(/\/clanky\/[a-z0-9-]+$/)
    await expect(page.locator('h1')).toHaveText(nazev)
    await expect(page.getByRole('navigation', { name: 'Hlavní', exact: true }).getByRole('link', { name: 'Články' })).toHaveAttribute('aria-current', 'page')

    await page.getByRole('link', { name: '← Všechny články' }).click()
    await expect(page).toHaveURL(/\/clanky$/)
  })

  test('neexistující článek vrátí 404', async ({ page }) => {
    const odpoved = await page.goto('http://localhost:3000/clanky/tento-clanek-neexistuje')
    expect(odpoved?.status()).toBe(404)
  })
})
