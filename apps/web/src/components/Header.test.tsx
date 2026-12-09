import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { screen, fireEvent } from '@testing-library/react'
import { Header } from './Header'
import { renderWithProviders } from '../test/utils'

vi.mock('./BranchSwitcher', () => ({
  BranchSwitcher: () => null,
}))

vi.mock('../hooks/useImpersonation', () => ({
  useImpersonation: () => ({
    isImpersonating: false,
    impersonationTarget: null,
    stopImpersonation: vi.fn(),
  }),
}))

vi.mock('../hooks/useNotificationBadge', () => ({
  useNotificationBadge: () => ({ notifications: [], unreadCount: 0 }),
}))

vi.mock('../services/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/api')>()
  return {
    ...actual,
    useLogoutMutation: () => [vi.fn()],
    useGetNotificationsQuery: () => ({ data: { notifications: [] } }),
    useMarkAllNotificationsReadMutation: () => [vi.fn(), { isLoading: false }],
    useGetEntitlementsQuery: () => ({
      data: {
        entitlements: {
          plan: { code: 'gold', name: 'Gold' },
          limits: {},
          usage: {},
        },
      },
    }),
    useRecordConversionEventMutation: () => [vi.fn().mockResolvedValue(undefined)],
  }
})

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    localStorage.removeItem('supplify.theme')
    document.documentElement.classList.remove('dark')
  })

  it('should render header with content', () => {
    renderWithProviders(<Header />)
    expect(screen.getByTestId('header')).toBeInTheDocument()
    fireEvent.click(screen.getByTestId('user-menu-trigger'))
    expect(screen.getByTestId('logout-button')).toBeInTheDocument()
    expect(screen.getByTestId('language-switcher')).toBeInTheDocument()
  })

  it('updates and remembers the workspace appearance from the account menu', () => {
    renderWithProviders(<Header />)
    fireEvent.click(screen.getByTestId('user-menu-trigger'))
    const dark = screen.getByRole('radio', { name: 'Dark' })
    fireEvent.click(dark)
    expect(dark).toBeChecked()
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('supplify.theme')).toBe('dark')

    const light = screen.getByRole('radio', { name: 'Light' })
    fireEvent.click(light)
    expect(light).toBeChecked()
    expect(document.documentElement).not.toHaveClass('dark')
    expect(localStorage.getItem('supplify.theme')).toBe('light')
  })
})
