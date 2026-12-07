import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  testMatch: ['public-flows.spec.ts', 'app-contract.spec.ts'],
  forbidOnly: true,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 45000,
  expect: { timeout: 15000 },
  reporter: [
    ['list'],
    [
      'json',
      {
        outputFile:
          process.env.QA_PLAYWRIGHT_REPORT || '../../tmp/qa-browser/playwright-results.json',
      },
    ],
  ],
  outputDir: '../../tmp/qa-browser/test-results',
  use: {
    baseURL: 'http://127.0.0.1:5179',
    serviceWorkers: 'block',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } },
    },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
    { name: 'tablet-webkit', use: { ...devices['iPad (gen 7)'] } },
  ],
  webServer:
    process.env.QA_EXTERNAL_WEB === '1'
      ? undefined
      : {
          command: 'node scripts/qa/start-web.mjs',
          url: 'http://127.0.0.1:5179/login',
          reuseExistingServer: false,
          timeout: 120000,
          cwd: '../..',
        },
})
