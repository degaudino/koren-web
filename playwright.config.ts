import { defineConfig, devices } from '@playwright/test'

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import 'dotenv/config'

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests/e2e',
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Vývojový server kompiluje stránku až při první návštěvě – to může trvat přes 5 s. */
  expect: { timeout: 20_000 },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      // PW_CHANNEL=chrome použije nainstalovaný Google Chrome (např. na macOS 13, kde Playwright Chromium nedodává)
      use: { ...devices['Desktop Chrome'], channel: process.env.PW_CHANNEL || 'chromium' },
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
