import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  THEME_STORAGE_KEY,
  applyThemePreference,
  getThemePreference,
  resolveTheme,
  setThemePreference,
} from './theme'

function stubSystemDark(dark: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: dark && query === '(prefers-color-scheme: dark)',
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
  )
}

describe('theme preference', () => {
  beforeEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY)
    document.documentElement.classList.remove('dark')
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    localStorage.removeItem(THEME_STORAGE_KEY)
    document.documentElement.classList.remove('dark')
  })

  it('defaults to system and ignores unknown stored values', () => {
    expect(getThemePreference()).toBe('system')
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia')
    expect(getThemePreference()).toBe('system')
  })

  it('stores the choice per device and applies the class', () => {
    setThemePreference('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    setThemePreference('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('follows the OS setting for system', () => {
    stubSystemDark(true)
    expect(resolveTheme('system')).toBe('dark')
    applyThemePreference('system')
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    stubSystemDark(false)
    applyThemePreference('system')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('treats a missing matchMedia as light', () => {
    vi.stubGlobal('matchMedia', undefined)
    expect(resolveTheme('system')).toBe('light')
  })
})
