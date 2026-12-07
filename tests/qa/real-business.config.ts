import { defineConfig, devices } from '@playwright/test'

const reuseFixture = process.env.QA_REUSE_FIXTURE === '1'
const webPort = reuseFixture ? '5180' : '5179'
const webURL = `http://127.0.0.1:${webPort}`
const apiURL = `http://127.0.0.1:${reuseFixture ? 3103 : 3101}`

export default defineConfig({
  testDir: '.',
  testMatch: 'real-business.spec.ts',
  workers: 1,
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  timeout: 120000,
  expect: { timeout: 20000 },
  reporter: [
    ['list'],
    [
      'json',
      {
        outputFile:
          process.env.QA_PLAYWRIGHT_REPORT || '../../tmp/qa-business/business-results.json',
      },
    ],
  ],
  outputDir: '../../tmp/qa-business/test-results',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: webURL,
    viewport: { width: 1440, height: 1000 },
    serviceWorkers: 'block',
    trace: 'off',
    screenshot: 'only-on-failure',
  },
  webServer:
    process.env.QA_EXTERNAL_WEB === '1'
      ? undefined
      : {
          command: 'node scripts/qa/start-web.mjs',
          env: { QA_API_URL: apiURL, QA_WEB_PORT: webPort },
          url: `${webURL}/login`,
          reuseExistingServer: false,
          timeout: 120000,
          cwd: '../..',
        },
})
