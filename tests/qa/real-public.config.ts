import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  testMatch: 'real-public.spec.ts',
  workers: 1,
  retries: 0,
  timeout: 90_000,
  reporter: [['list']],
  outputDir: '../../tmp/qa-autonomous-backend/public-playwright',
  expect: { timeout: 15_000 },
  use: {
    baseURL: 'http://127.0.0.1:5180',
    viewport: { width: 393, height: 852 },
    serviceWorkers: 'block',
  },
})
