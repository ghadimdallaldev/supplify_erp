import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  testMatch: 'real-keycloak.spec.ts',
  workers: 1,
  retries: 0,
  timeout: 90_000,
  reporter: [['list']],
  outputDir: '../../tmp/qa-autonomous-keycloak/playwright',
  expect: { timeout: 20_000 },
  use: {
    baseURL: 'http://127.0.0.1:5182',
    viewport: { width: 1440, height: 1000 },
    serviceWorkers: 'block',
  },
})
