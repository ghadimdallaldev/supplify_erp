import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { ensureTestI18n, resetTestI18n } from './i18n'

await ensureTestI18n()
await resetTestI18n()

afterEach(() => {
  cleanup()
  // Browser stubs (notably window/navigator in service-worker tests) otherwise
  // survive into the next file when Vitest reuses a worker.
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})
