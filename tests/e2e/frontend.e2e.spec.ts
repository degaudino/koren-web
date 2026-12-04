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
})
