import { test, expect } from '@playwright/test'

// Full running web application with synthetic HTTP contracts. These assertions
// cover browser behavior; database business invariants live in the PG suites.
const origin = 'http://127.0.0.1:5179'
const apiOrigin = process.env.QA_API_URL || origin
const user = {
  id: '11111111-1111-4111-8111-111111111111',
  email: 'qa-owner@example.invalid',
  displayName: 'QA Restaurant Owner',
  role: 'RESTAURANT',
  createdAt: '2026-12-03T00:00:00Z',
  tenantRoles: ['RESTAURANT_OWNER'],
  tenantPermissions: [],
  proactiveRefreshEnabled: false,
  workspace: {
    tenantId: '22222222-2222-4222-8222-222222222222',
    tenantType: 'RESTAURANT',
    tenantName: 'Isolated QA Bistro',
    roleName: 'Owner',
  },
}

test.beforeEach(async ({ context, page }) => {
  await page.addInitScript(() => localStorage.setItem('supplify.locale', 'en'))
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url())
    if (![origin, apiOrigin].includes(url.origin)) return route.abort('blockedbyclient')
    const p = url.pathname
    let data: unknown
    if (p === '/auth/me') data = user
    else if (p === '/api/register/status') data = { needsSetup: false }
    else if (p === '/api/subscriptions/entitlements')
      data = {
        entitlements: {
          features: { ordering: true, multi_branch: false, quick_lists: true },
          limits: {},
          usage: {},
          planName: 'QA',
        },
      }
    else if (p === '/api/billing/status')
      data = { access: { isLocked: false }, subscription: null, invoices: [] }
    else if (p === '/api/restaurant-org/branches') data = { organizationId: null, branches: [] }
    else if (p === '/api/branches')
      data = {
        accounts: [{ id: user.workspace.tenantId, name: 'Isolated QA Bistro', isPrimary: true }],
        activeAccountId: user.workspace.tenantId,
      }
    else if (p === '/api/notifications/unread-count') data = { count: 0 }
    else if (p === '/api/notifications/preferences')
      data = { preferences: { inApp: true, email: false, push: false } }
    else if (p === '/api/orders')
      data = { orders: [], pagination: { total: 0, limit: 20, offset: 0 }, total: 0 }
    else if (p === '/api/promotions/active') data = { promotions: [] }
    else if (p === '/api/disputes' || p === '/api/disputes/incoming')
      data = { disputes: [], total: 0 }
    else if (p === '/api/notifications') data = { notifications: [], total: 0 }
    else if (p === '/api/subscriptions/conversion-event' && route.request().method() === 'POST')
      data = {}
    else if (p.startsWith('/api/') || p.startsWith('/auth/') || p.startsWith('/socket.io/')) {
      return route.fulfill({
        status: 404,
        json: { ok: false, error: { name: 'NOT_FOUND', message: 'Unspecified isolated fixture' } },
      })
    } else return route.continue()
    return route.fulfill({ json: { ok: true, data } })
  })
})

test.afterEach(async ({ page }, info) => {
  await info.attach('screen', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  })
})

test('QA-WEB-011 @critical role restriction blocks direct URL and protected data fetch', async ({
  page,
}) => {
  const requests: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/orders') requests.push(request.url())
  })
  await page.route('**/auth/me', (route) =>
    route.fulfill({
      json: {
        ok: true,
        data: {
          ...user,
          tenantRoles: ['Custom No Access'],
          workspace: { ...user.workspace, roleName: 'Custom No Access' },
          tenantPermissions: [],
        },
      },
    })
  )
  await page.goto('/app/orders')
  await expect(page.getByRole('alert').filter({ hasText: /access restricted/i })).toBeVisible()
  expect(requests).toEqual([])
})

test('QA-WEB-012 @critical transient session failure can retry without login redirect', async ({
  page,
}) => {
  let attempts = 0
  let recovered = false
  await page.route('**/auth/me', (route) => {
    attempts++
    return !recovered
      ? route.fulfill({
          status: 503,
          json: {
            ok: false,
            error: { name: 'AUTH_TEMPORARILY_UNAVAILABLE', message: 'Synthetic outage' },
          },
        })
      : route.fulfill({ json: { ok: true, data: user } })
  })
  await page.goto('/app/orders')
  await expect(page.getByRole('alert')).toContainText(/try again|retry|unable|connection/i)
  expect(new URL(page.url()).pathname).toBe('/app/orders')
  const failedAttempts = attempts
  recovered = true
  await page.getByRole('button', { name: /retry|try again/i }).click()
  await expect(page.getByTestId('orders-page')).toBeVisible()
  expect(attempts).toBeGreaterThan(failedAttempts)
  expect(new URL(page.url()).pathname).toBe('/app/orders')
})

test('QA-WEB-013 @nightly order list filters, empty state and refresh render without errors', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/app/orders')
  await expect(page.getByTestId('orders-page')).toBeVisible()
  await expect(page.getByRole('heading', { name: /purchase orders|orders/i }).first()).toBeVisible()
  await page
    .getByRole('tab')
    .filter({ hasText: /completed/i })
    .click()
  await expect(page.getByRole('tab').filter({ hasText: /completed/i })).toHaveAttribute(
    'aria-selected',
    'true'
  )
  await page.reload()
  await expect(page.getByTestId('orders-page')).toBeVisible()
  expect(errors).toEqual([])
})

test('QA-WEB-014 @critical malformed URL fragment cannot crash the app shell', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/app/orders#%')
  await expect(page.getByTestId('orders-page')).toBeVisible()
  await expect(
    page.getByRole('heading', { name: /something went wrong|server error/i })
  ).toHaveCount(0)
  expect(errors).toEqual([])
})

test('QA-BILLING-002 @critical browser checkout retries with the original key', async ({
  page,
}) => {
  const keys: string[] = []
  let autoRenewRequests = 0
  let releaseAutoRenew!: () => void
  const firstAutoRenew = new Promise<void>((resolve) => {
    releaseAutoRenew = resolve
  })
  await page.route('**/auth/me', (route) =>
    route.fulfill({
      json: {
        ok: true,
        data: { ...user, tenantPermissions: ['SETTINGS_VIEW'] },
      },
    })
  )
  await page.route('**/api/subscriptions/entitlements', (route) =>
    route.fulfill({
      json: {
        ok: true,
        data: {
          entitlements: {
            tenantType: 'RESTAURANT',
            features: {},
            limits: {},
            usage: {},
            overrides: [],
            plan: {
              id: 'qa-growth',
              name: 'Restaurant Growth',
              code: 'silver',
              price_monthly: 49,
              price_yearly: 490,
            },
          },
        },
      },
    })
  )
  await page.route('**/api/billing/payment-methods', (route) =>
    route.fulfill({
      json: {
        ok: true,
        data: {
          paymentMethods: [
            { id: 'qa-saved-method', last4: '4242', brand: 'QA Stub', is_default: true },
          ],
        },
      },
    })
  )
  await page.route('**/api/billing/auto-renew', async (route) => {
    autoRenewRequests++
    if (autoRenewRequests === 1) await firstAutoRenew
    await route.fulfill({ json: { ok: true, data: { autoRenew: true } } })
  })
  await page.route('**/api/billing/checkout', async (route) => {
    keys.push(route.request().postDataJSON().idempotencyKey)
    if (keys.length === 1) return route.abort('connectionreset')
    await route.fulfill({ json: { ok: true, data: { success: true } } })
  })

  await page.goto('/app/settings?tab=subscription')
  await page.getByRole('button', { name: 'Manage billing & payment' }).click()
  const dialog = page.getByRole('dialog', { name: /subscribe to restaurant growth/i })
  await expect(dialog.getByRole('radio', { name: /QA Stub.*4242/ })).toBeChecked()
  const submit = dialog.getByRole('button', { name: 'Pay $49.00 & activate' })
  await expect(submit).toBeEnabled()
  await submit.click()
  try {
    await expect.poll(() => autoRenewRequests).toBe(1)
    await expect(dialog.getByRole('button', { name: 'Processing...' })).toBeDisabled()
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    expect(keys).toEqual([])
  } finally {
    releaseAutoRenew()
  }
  await expect(dialog.getByText('Payment failed. Check your card and try again.')).toBeVisible()
  await submit.click()
  await expect(dialog).toBeHidden()
  expect(keys).toHaveLength(2)
  expect(keys[0]).toBeTruthy()
  expect(keys[1]).toBe(keys[0])
})
