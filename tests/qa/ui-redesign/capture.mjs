// Before/after screenshot capture for the UI redesign (index: tests/qa/docs/qa/ui-redesign-2026-12/).
//
// Runs against the isolated QA stack, never a shared or hosted environment:
//   node scripts/qa/local-business-fixture.mjs serve-reuse          (API 127.0.0.1:3103)
//   QA_WEB_PORT=5180 QA_API_URL=http://127.0.0.1:3103 node scripts/qa/start-web.mjs
//   node tests/qa/ui-redesign/capture.mjs --phase before [--only dashboard,orders] [--out tmp/dir]
//   [--rtl-only] captures only the Arabic runs of the selected screens.
//   Ad-hoc page: --path /app/settings [--role supplier|restaurant|driver|none] [--id settings] --out tmp/dir
import { chromium } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i === -1 ? fallback : process.argv[i + 1]
}
const phase = arg('phase', 'before')
const only = arg('only', '')
const webOrigin = 'http://127.0.0.1:5180'
const apiOrigin = 'http://127.0.0.1:3103'
const fixture = JSON.parse(
  fs.readFileSync(
    path.join(repo, 'tmp/qa-autonomous-backend/web-fixtures-retest.local.json'),
    'utf8'
  )
)
if (fixture.api !== apiOrigin || fixture.database !== 'web_e2e') {
  throw new Error('Unexpected QA fixture identity')
}
// --out writes scratch captures elsewhere (e.g. tmp/) without touching the index.
const outDir = arg('out', '')
  ? path.resolve(arg('out'))
  : path.join(repo, 'tests/qa/docs/qa/ui-redesign-2026-12', phase)
fs.mkdirSync(outDir, { recursive: true })

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
}

async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})
  await page
    .waitForFunction(
      () => !document.querySelector('[aria-busy="true"], .animate-pulse, .skeleton-shimmer'),
      null,
      { timeout: 8000 }
    )
    .catch(() => {})
  await page.waitForTimeout(700)
}

async function firstOrderHref(page) {
  await page.goto(`${webOrigin}/app/orders`, { waitUntil: 'domcontentloaded' })
  await settle(page)
  return page.evaluate(() => {
    const link = [...document.querySelectorAll('a[href^="/app/orders/"]')].find((a) =>
      /\/app\/orders\/[^/?#]+$/.test(a.getAttribute('href') || '')
    )
    return link?.getAttribute('href') ?? null
  })
}

const SCREENS = [
  { id: 'dashboard', role: 'supplier', path: '/app/dashboard' },
  { id: 'orders', role: 'supplier', path: '/app/orders' },
  {
    id: 'order-detail',
    role: 'supplier',
    path: async (page) => {
      const href = await firstOrderHref(page)
      if (!href) throw new Error('The orders fixture did not render an order detail link')
      return href
    },
  },
  { id: 'fulfillment', role: 'supplier', path: '/app/fulfillment' },
  { id: 'products', role: 'supplier', path: '/app/products' },
  { id: 'invoices', role: 'supplier', path: '/app/invoices' },
  { id: 'reports', role: 'supplier', path: '/app/reports' },
  {
    id: 'command-palette',
    role: 'supplier',
    path: '/app/dashboard',
    after: async (page, locale) => {
      await page.keyboard.press('Control+k')
      await page.locator('[cmdk-input]').waitFor({ timeout: 5000 })
      await page.keyboard.insertText(locale === 'ar' ? 'طلب' : 'or')
      await page.waitForTimeout(300)
    },
  },
  {
    id: 'dialog',
    role: 'restaurant',
    path: '/app/quick-lists',
    after: async (page) => {
      await page
        .locator('main button')
        .filter({ hasText: /new|create|add|جديد|إنشاء|إضافة/i })
        .first()
        .click({ timeout: 5000 })
      await page.locator('[role="dialog"]').first().waitFor({ timeout: 5000 })
      await page.waitForTimeout(400)
    },
  },
  { id: 'empty-state', role: 'restaurant', path: '/app/disputes' },
  { id: 'restaurant-dashboard', role: 'restaurant', path: '/app/dashboard' },
  { id: 'login', role: null, path: '/login' },
]

const adhocPath = arg('path', '')
if (adhocPath) {
  const role = arg('role', 'supplier')
  const id = arg('id', adhocPath.replace(/^\/(app\/)?/, '').replace(/[^a-z0-9]+/gi, '-') || 'root')
  SCREENS.splice(0, SCREENS.length, { id, role: role === 'none' ? null : role, path: adhocPath })
}
const rtlOnly = process.argv.includes('--rtl-only')

const browser = await chromium.launch()
const results = []
try {
  const runs = []
  const wanted = (id) => !only || only.split(',').includes(id)
  for (const screen of rtlOnly ? [] : SCREENS.filter((s) => wanted(s.id))) {
    for (const [vpName, viewport] of Object.entries(VIEWPORTS)) {
      for (const theme of ['light', 'dark'])
        runs.push({ screen, vpName, viewport, theme, locale: 'en' })
    }
  }
  for (const screen of SCREENS.filter((s) => wanted(s.id))) {
    runs.push({
      screen,
      vpName: 'desktop',
      viewport: VIEWPORTS.desktop,
      theme: 'light',
      locale: 'ar',
    })
  }

  for (const { screen, vpName, viewport, theme, locale } of runs) {
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: 1,
      colorScheme: theme,
      reducedMotion: 'reduce',
      isMobile: vpName === 'mobile',
      hasTouch: vpName === 'mobile',
      serviceWorkers: 'block',
    })
    if (screen.role) {
      await context.addCookies([
        {
          name: 'access_token',
          value: fixture[screen.role].token,
          domain: '127.0.0.1',
          path: '/',
          httpOnly: true,
          secure: false,
          sameSite: 'Lax',
        },
      ])
    }
    await context.route('**/*', async (route) => {
      const url = new URL(route.request().url())
      if (![webOrigin, apiOrigin].includes(url.origin)) return route.abort('blockedbyclient')
      // AuthGuard applies the user's server-side locale over localStorage; the fixture users
      // prefer English, so RTL runs rewrite that one field in the response (nothing is saved).
      if (locale === 'ar' && url.origin === apiOrigin && /\/auth\/me$/.test(url.pathname)) {
        const response = await route.fetch()
        const body = await response.json().catch(() => null)
        if (body && typeof body === 'object') {
          const target = body.data && typeof body.data === 'object' ? body.data : body
          target.preferredLocale = 'ar'
          return route.fulfill({ response, json: body })
        }
        return route.fulfill({ response })
      }
      return route.continue()
    })
    await context.addInitScript(
      ({ theme, locale }) => {
        try {
          localStorage.setItem('supplify.dev.client-state-reset-token', 'qa-isolated')
          localStorage.setItem('supplify.theme', theme)
          localStorage.setItem('supplify.locale', locale)
        } catch {
          // storage unavailable
        }
      },
      { theme, locale }
    )
    const page = await context.newPage()
    const renderErrors = []
    page.on('pageerror', (error) => renderErrors.push(error.message))
    const name = `${screen.id}--${vpName}--${theme}${locale === 'ar' ? '--rtl' : ''}.png`
    try {
      const target = typeof screen.path === 'function' ? await screen.path(page) : screen.path
      await page.goto(`${webOrigin}${target}`, { waitUntil: 'domcontentloaded' })
      await settle(page)
      // The pre-redesign app has no tenant theme preference; force the class so its dark
      // tokens are what gets captured. The redesigned app reads supplify.theme itself.
      await page.evaluate(
        (t) => document.documentElement.classList.toggle('dark', t === 'dark'),
        theme
      )
      await page.waitForTimeout(150)
      if (screen.after) await screen.after(page, locale)
      if (renderErrors.length) throw new Error(renderErrors.join('\n'))
      if (await page.locator('#route-error-title').isVisible()) {
        throw new Error('The route rendered an error page')
      }
      if (screen.role && !new URL(page.url()).pathname.startsWith('/app/')) {
        throw new Error('The fixture user left the workspace route')
      }
      const direction = await page.evaluate(
        () => getComputedStyle(document.documentElement).direction
      )
      if (direction !== (locale === 'ar' ? 'rtl' : 'ltr')) {
        throw new Error(`The document rendered ${direction} for ${locale}`)
      }
      await page.screenshot({ path: path.join(outDir, name) })
      results.push({ name, url: page.url(), ok: true })
      console.log('captured', name)
    } catch (error) {
      await page.screenshot({ path: path.join(outDir, name) }).catch(() => {})
      results.push({ name, url: page.url(), ok: false, error: String(error).slice(0, 300) })
      console.log('FAILED', name, String(error).slice(0, 200))
    } finally {
      await context.close()
    }
  }
} finally {
  await browser.close()
  fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify({ phase, results }, null, 2))
  if (results.some(({ ok }) => !ok)) process.exitCode = 1
}
