import { test, expect, type Page } from '@playwright/test'

const origin = 'http://127.0.0.1:5179'
const apiOrigin = process.env.QA_API_URL || origin

test.beforeEach(async ({ context, page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url())
    if (![origin, apiOrigin].includes(url.origin)) return route.abort('blockedbyclient')
    if (url.pathname === '/auth/me')
      return route.fulfill({
        status: 401,
        json: { ok: false, error: { name: 'QA_SIGNED_OUT', message: 'No synthetic session' } },
      })
    if (url.pathname === '/api/public/suppliers')
      return route.fulfill({
        json: { ok: true, data: { suppliers: [], pagination: { total: 0, page: 1, limit: 20 } } },
      })
    if (url.pathname.startsWith('/api/'))
      return route.fulfill({
        status: 404,
        json: {
          ok: false,
          error: { name: 'NOT_FOUND', message: 'Synthetic resource does not exist' },
        },
      })
    if (url.pathname.startsWith('/auth/'))
      return route.fulfill({ contentType: 'text/html', body: '<h1>Isolated OIDC entry</h1>' })
    return route.continue()
  })
  await page.addInitScript(() => {
    if (!localStorage.getItem('supplify.locale')) localStorage.setItem('supplify.locale', 'en')
  })
  ;(page as Page & { qaErrors: string[] }).qaErrors = errors
})

test.afterEach(async ({ page }, info) => {
  expect((page as Page & { qaErrors: string[] }).qaErrors).toEqual([])
  await info.attach('screen', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  })
})

async function noOverflow(page: Page) {
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
  ).toBe(true)
}

test('QA-WEB-001 @smoke login, language toggle, RTL and persistence', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByTestId('login-page')).toBeVisible()
  await expect(page.getByTestId('login-button')).toBeEnabled()
  await noOverflow(page)
  await page.getByRole('button', { name: 'العربية', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  await noOverflow(page)
  expect(await page.evaluate(() => localStorage.getItem('supplify.locale'))).toBe('ar')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
})

test('QA-WEB-002 @critical sign-in preserves an internal return path', async ({ page }) => {
  await page.goto('/login?returnTo=%2Fapp%2Forders%3Fstatus%3DPENDING')
  await page.getByTestId('login-button').click()
  await expect(page).toHaveURL(/\/auth\/login\?redirect=/)
  expect(new URL(page.url()).searchParams.get('redirect')).toBe(
    origin + '/app/orders?status=PENDING'
  )
})

test('QA-WEB-003 @critical external return targets cannot redirect login', async ({ page }) => {
  await page.goto('/login?returnTo=https%3A%2F%2Fattacker.invalid%2F')
  await page.getByTestId('login-button').click()
  await expect(page).toHaveURL(apiOrigin + '/auth/login')
})

test('QA-WEB-004 @smoke create account opens the registration flow', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('button', { name: 'Create account', exact: true }).click()
  await expect(page).toHaveURL(apiOrigin + '/auth/register')
})

test('QA-WEB-005 @critical signed-out deep link returns to login with its context', async ({
  page,
}) => {
  await page.goto('/app/orders?status=PENDING')
  await expect(page.getByTestId('login-page')).toBeVisible()
  expect(new URL(page.url()).searchParams.get('returnTo')).toBe('/app/orders?status=PENDING')
})

test('QA-WEB-006 @smoke legal documents open and back navigation works', async ({ page }) => {
  await page.goto('/legal')
  await expect(page.getByRole('heading', { name: 'Legal center', exact: true })).toBeVisible()
  await page.getByRole('link', { name: /Privacy Policy/ }).click()
  await expect(
    page.getByRole('heading', { name: /Privacy Policy/, exact: true }).first()
  ).toBeVisible()
  await expect(page.locator('article')).toContainText(/privacy/i)
  await noOverflow(page)
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'Legal center', exact: true })).toBeVisible()
})

test('QA-WEB-007 @critical invalid staff emails never submit; valid email gets feedback', async ({
  page,
}) => {
  const submissions: unknown[] = []
  await page.route('**/api/public/staff/request-link', async (route) => {
    submissions.push(route.request().postDataJSON())
    return route.fulfill({
      json: { ok: true, data: { message: 'Synthetic sign-in link accepted' } },
    })
  })
  await page.goto('/staff/login')
  const email = page.getByRole('textbox', { name: 'Work email' })
  const submit = page.getByRole('button', { name: 'Email me a sign-in link' })
  await submit.click()
  expect(await email.evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(
    true
  )
  await email.fill('invalid-email')
  await submit.click()
  expect(await email.evaluate((element: HTMLInputElement) => element.validity.typeMismatch)).toBe(
    true
  )
  expect(submissions).toHaveLength(0)
  await email.fill('qa-staff@example.invalid')
  await submit.click()
  await expect(page.getByText('Synthetic sign-in link accepted', { exact: true })).toBeVisible()
  expect(submissions).toEqual([{ email: 'qa-staff@example.invalid' }])
  await noOverflow(page)
})

test('QA-WEB-008 @nightly unavailable staff service shows recoverable failure', async ({
  page,
}) => {
  await page.route('**/api/public/staff/request-link', (route) =>
    route.fulfill({
      status: 503,
      json: { ok: false, error: { name: 'UNAVAILABLE', message: 'Synthetic service unavailable' } },
    })
  )
  await page.goto('/staff/login')
  await page.getByRole('textbox', { name: 'Work email' }).fill('qa-staff@example.invalid')
  await page.getByRole('button', { name: 'Email me a sign-in link' }).click()
  await expect(page.getByText('Synthetic service unavailable', { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Email me a sign-in link' })).toBeEnabled()
})

test('QA-WEB-009 @smoke public storefront empty state and account navigation', async ({ page }) => {
  await page.goto('/shop')
  await expect(page.getByRole('heading', { name: 'Discover suppliers' })).toBeVisible()
  await expect(page.getByText('No catalogs available', { exact: true })).toBeVisible()
  await noOverflow(page)
  await page.getByRole('link', { name: 'Account', exact: true }).click()
  await expect(page.getByTestId('login-page')).toBeVisible()
  expect(new URL(page.url()).searchParams.get('returnTo')).toBe('/shop/account')
})

test('QA-WEB-010 @nightly unknown route and invalid legal document have recovery links', async ({
  page,
}) => {
  await page.goto('/qa-no-such-route')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Go to home' })).toBeVisible()
  await noOverflow(page)
  await page.goto('/legal/qa-no-such-document')
  await expect(page.getByRole('link', { name: /all.*document|legal center/i })).toBeVisible()
})
