import { defineConfig, devices } from '@playwright/test'

// Načte .env (DATABASE_URL, PAYLOAD_SECRET) – vestavěná funkce Node.js, bez balíčku dotenv
try {
  process.loadEnvFile()
} catch {
  // .env chybí – proměnné jsou nastavené jinak (např. v CI)
}

/** Cookie, kterou cookies lišta (vanilla-cookieconsent) ukládá po volbě „Odmítnout vše“. */
function souhlasNezbytne() {
  const ted = new Date().toISOString()
  const hodnota = {
    categories: ['necessary'],
    revision: 0,
    data: null,
    consentTimestamp: ted,
    consentId: 'e2e-testy',
    services: { necessary: [], analytics: [], marketing: [] },
    languageCode: 'cs',
    lastConsentTimestamp: ted,
    expirationTime: Date.now() + 365 * 24 * 3600 * 1000,
  }
  return {
    name: 'cc_cookie',
    value: encodeURIComponent(JSON.stringify(hodnota)),
    domain: 'localhost',
    path: '/',
    expires: Math.floor(Date.now() / 1000) + 365 * 24 * 3600,
    httpOnly: false,
    secure: false,
    sameSite: 'Lax' as const,
  }
}

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  /* Vývojový server kompiluje stránku až při první návštěvě – to může trvat přes 5 s. */
  expect: { timeout: 20_000 },
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      // PW_CHANNEL=chrome použije nainstalovaný Google Chrome (např. na macOS 13, kde Playwright Chromium nedodává)
      use: {
        ...devices['Desktop Chrome'],
        channel: process.env.PW_CHANNEL || 'chromium',
        // uložený souhlas „jen nezbytné“ – cookies lišta pak ostatním testům nepřekáží
        storageState: { cookies: [souhlasNezbytne()], origins: [] },
      },
      testIgnore: /cookies\.e2e\.spec\.ts/,
    },
    {
      // mění Nastavení webu (zapíná lištu) – proto až po ostatních testech, ať jim lišta nepřekáží
      name: 'cookies',
      use: { ...devices['Desktop Chrome'], channel: process.env.PW_CHANNEL || 'chromium' },
      testMatch: /cookies\.e2e\.spec\.ts/,
      dependencies: ['chromium'],
    },
  ],
  webServer: {
    command: 'pnpm dev',
    reuseExistingServer: true,
    url: 'http://localhost:3000',
  },
})
