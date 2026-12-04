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
    await expect(page.getByText('Bez souhlasu vám nemůžeme odpovědět.')).toBeVisible()
  })
})
