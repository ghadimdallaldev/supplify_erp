import { expect, test } from '@playwright/test'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const web = 'http://127.0.0.1:5182'
const api = 'http://127.0.0.1:3105'
const issuer = 'http://127.0.0.1:8185'
const evidence = new URL('../../docs/qa/autonomous-2026-12-03/evidence/web/', import.meta.url)

test('QA-AUTH-001 local Keycloak login, redirect, refresh and logout', async ({
  page,
  context,
}) => {
  const credentials = JSON.parse(
    await fs.readFile(
      new URL('../../tmp/qa-autonomous-keycloak/settings.local.json', import.meta.url),
      'utf8'
    )
  )
  expect(credentials.issuerBase).toBe(issuer)
  await context.route('**/*', (route) => {
    const { origin } = new URL(route.request().url())
    return [web, api, issuer].includes(origin) ? route.continue() : route.abort('blockedbyclient')
  })

  await page.goto('/app/orders')
  await expect(page.getByTestId('login-page')).toBeVisible()
  await page.getByTestId('login-button').click()
  await expect.poll(() => new URL(page.url()).origin).toBe(issuer)
  const username = page.locator('#username')
  const password = page.locator('#password')
  await username.fill(credentials.username)
  await password.fill('intentionally-incorrect-synthetic-password')
  await page.locator('#kc-login').click()
  await expect(page.getByText(/invalid username or password/i)).toBeVisible()
  await password.fill(credentials.password)
  await page.locator('#kc-login').click()
  await expect(page).toHaveURL(web + '/app/orders')
  await expect(page.getByTestId('orders-page')).toBeVisible()

  const initial = (await context.cookies(api)).find((cookie) => cookie.name === 'access_token')
  expect(Boolean(initial?.httpOnly)).toBe(true)
  const me = await context.request.get(api + '/auth/me')
  expect(me.status()).toBe(200)
  await page.screenshot({ path: fileURLToPath(new URL('keycloak-authenticated.png', evidence)) })

  await context.clearCookies({ name: 'access_token' })
  const refresh = await context.request.post(api + '/auth/refresh', {
    headers: { origin: web, 'x-requested-with': 'XMLHttpRequest' },
  })
  expect(refresh.status()).toBe(200)
  const renewed = (await context.cookies(api)).find((cookie) => cookie.name === 'access_token')
  expect(Boolean(renewed?.value && renewed.value !== initial?.value)).toBe(true)
  expect((await context.request.get(api + '/auth/me')).status()).toBe(200)

  await page.reload()
  await expect(page.getByTestId('orders-page')).toBeVisible()
  await page.getByTestId('user-menu-trigger').click()
  await page.getByTestId('logout-button').click()
  await expect(page.getByTestId('login-page')).toBeVisible()
  const afterLogout = await context.request.get(api + '/auth/me')
  expect(afterLogout.status()).toBe(401)
  await fs.writeFile(
    new URL('keycloak-auth-outcomes.json', evidence),
    JSON.stringify(
      {
        invalidCredentialRejected: true,
        returnedToOrders: true,
        loginStatus: me.status(),
        refreshStatus: refresh.status(),
        refreshedAccessCookie: true,
        logoutStatus: afterLogout.status(),
      },
      null,
      2
    ) + '\n'
  )
})
