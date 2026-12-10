import { useCallback, useSyncExternalStore } from 'react'

export type ThemePreference = 'light' | 'dark' | 'system'

/** Per-device choice. index.html reads the same key before first paint. */
export const THEME_STORAGE_KEY = 'supplify.theme'

const THEME_CHANGE_EVENT = 'supplify:theme-change'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function getThemePreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return isThemePreference(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

export function systemPrefersDark(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(DARK_QUERY).matches
}

export function resolveTheme(preference: ThemePreference): 'light' | 'dark' {
  if (preference === 'system') return systemPrefersDark() ? 'dark' : 'light'
  return preference
}

export function applyThemePreference(preference: ThemePreference = getThemePreference()): void {
  document.documentElement.classList.toggle('dark', resolveTheme(preference) === 'dark')
}

export function setThemePreference(preference: ThemePreference): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference)
  } catch {
    // Storage can be unavailable (private mode); the choice still applies for this page.
  }
  applyThemePreference(preference)
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
}

/**
 * Keeps `system` in step with the OS setting. Admin sessions call
 * `applyAdminPreferences` instead, which owns the class while they are signed in.
 */
export function watchSystemTheme(
  onChange: () => void = () => applyThemePreference('system')
): () => void {
  if (typeof window.matchMedia !== 'function') return () => {}
  const query = window.matchMedia(DARK_QUERY)
  const listener = () => {
    const activePreference = document.documentElement.dataset.adminTheme ?? getThemePreference()
    if (activePreference === 'system') onChange()
  }
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange)
  window.addEventListener('storage', onStoreChange)
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange)
    window.removeEventListener('storage', onStoreChange)
  }
}

export function useThemePreference(): [ThemePreference, (preference: ThemePreference) => void] {
  const preference = useSyncExternalStore(subscribe, getThemePreference, () => 'system' as const)
  const update = useCallback((next: ThemePreference) => setThemePreference(next), [])
  return [preference, update]
}
