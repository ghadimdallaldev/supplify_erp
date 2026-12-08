import { test, expect, type BrowserContext, type Page } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const repo = path.resolve(import.meta.dirname, '../..')
const reuseFixture = process.env.QA_REUSE_FIXTURE === '1'
const apiOrigin = `http://127.0.0.1:${reuseFixture ? 3103 : 3101}`
const webOrigin = `http://127.0.0.1:${reuseFixture ? 5180 : 5179}`
const fixturePath = path.join(
  repo,
  `tmp/qa-autonomous-backend/web-fixtures${reuseFixture ? '-retest' : ''}.local.json`
)
const fixture = JSON.parse(fs.readFileSync(fixturePath, 'utf8'))
if (fixture.api !== apiOrigin || fixture.database !== 'web_e2e')
  throw new Error('Unexpected QA fixture identity')
const subdir = process.env.QA_EVIDENCE_SUBDIR || ''
const output = path.join(repo, 'docs/qa/autonomous-2026-12-03/evidence/web', subdir)
fs.mkdirSync(output, { recursive: true })

async function isolate(context: BrowserContext, role: 'restaurant' | 'supplier') {
  await context.addCookies([
    {
      name: 'access_token',
      value: fixture[role].token,
      domain: '127.0.0.1',
      path: '/',
      httpOnly: true,
      secure: false,
      sameSite: 'Lax',
    },
  ])
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url())
    return [webOrigin, apiOrigin].includes(url.origin)
      ? route.continue()
      : route.abort('blockedbyclient')
  })
}

async function capture(page: Page, name: string) {
  await page.screenshot({ path: path.join(output, name + '.png'), fullPage: true })
  fs.writeFileSync(path.join(output, name + '.txt'), await page.locator('body').innerText())
}

async function submitPurchase(page: Page, evidenceName?: string) {
  await page
    .getByRole('button', { name: /place order/i })
    .last()
    .click()
  const confirm = page.getByRole('dialog')
  await expect(confirm).toBeVisible()
  if (evidenceName) await capture(page, evidenceName)
  const orderResponse = page.waitForResponse(
    (response) =>
      new URL(response.url()).pathname === '/api/orders' && response.request().method() === 'POST'
  )
  await confirm.getByRole('button', { name: /confirm order|place order/i }).click()
  const response = await orderResponse
  const body = await response.json()
  expect(response.ok(), JSON.stringify(body)).toBe(true)
  const id = body.data?.order?.id ?? body.data?.id ?? body.data?.orders?.[0]?.id
  expect(id).toBeTruthy()
  return { id, body }
}

async function dispatchOrder(
  supplier: BrowserContext,
  id: string,
  prefix: string,
  errors: string[] = []
) {
  const supplierPage = await supplier.newPage()
  supplierPage.on('pageerror', (error) => errors.push(error.message))
  await supplierPage.goto(`${webOrigin}/app/orders/${id}`)
  await expect(supplierPage.getByTestId('order-detail-page')).toBeVisible()
  await capture(supplierPage, `${prefix}-supplier-placed`)
  await supplierPage.getByRole('button', { name: /acknowledge/i }).click()
  await expect(supplierPage.getByRole('button', { name: /start processing/i })).toBeVisible()
  await supplierPage.getByRole('button', { name: /start processing/i }).click()
  await expect(supplierPage.getByRole('button', { name: /mark.*shipped/i })).toBeVisible()
  await capture(supplierPage, `${prefix}-supplier-processing`)
  // Reuse the fixture's QA driver so repeated runs on a reused database stay under the plan's
  // driver limit; create it only on first use.
  const existingResponse = await supplier.request.get(`${apiOrigin}/api/drivers`)
  expect(existingResponse.status(), await existingResponse.text()).toBe(200)
  const existing = ((await existingResponse.json()).data?.drivers ?? []).find(
    (driver: { full_name: string; is_active: boolean }) =>
      driver.full_name === 'QA Isolated Delivery Driver' && driver.is_active
  )
  let driverStatus = existingResponse.status()
  let driverId = existing?.id
  if (!driverId) {
    const driverResponse = await supplier.request.post(`${apiOrigin}/api/drivers`, {
      data: { full_name: 'QA Isolated Delivery Driver', vehicle_type: 'van' },
    })
    const driverBody = await driverResponse.json()
    expect(driverResponse.status(), JSON.stringify(driverBody)).toBe(201)
    driverStatus = driverResponse.status()
    driverId = driverBody.data.driver.id
  }
  const assignmentResponse = await supplier.request.post(
    `${apiOrigin}/api/orders/${id}/assign-driver`,
    {
      data: { driver_id: driverId },
    }
  )
  expect(assignmentResponse.status(), await assignmentResponse.text()).toBe(201)
  fs.writeFileSync(
    path.join(output, `${prefix}-driver-assignment.json`),
    JSON.stringify(
      {
        orderId: id,
        driverId,
        driverStatus,
        driverReused: Boolean(existing),
        assignmentStatus: assignmentResponse.status(),
      },
      null,
      2
    )
  )
  await supplierPage.reload()
  await expect(supplierPage.getByRole('button', { name: /mark.*shipped/i })).toBeEnabled()
  await supplierPage.getByRole('button', { name: /mark.*shipped/i }).click()
  const markDelivered = supplierPage.getByRole('button', { name: /mark.*delivered/i })
  await expect(markDelivered).toBeEnabled()
  await markDelivered.click()
  await expect(markDelivered).toHaveCount(0)
  await capture(supplierPage, `${prefix}-supplier-delivered`)
}

test('QA-E2E-002 @critical Arabic catalog on a narrow browser', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 393, height: 852 },
    serviceWorkers: 'block',
  })
  await isolate(context, 'restaurant')
  const page = await context.newPage()
  const menu = page.getByTestId('user-menu-trigger')
  try {
    await page.goto(`${webOrigin}/app/products`)
    await expect(
      page.getByText('QA Fresh Tomatoes', { exact: true }).filter({ visible: true }).first()
    ).toBeVisible()
    await menu.click()
    const arabic = page.getByTestId('language-option-ar')
    await expect(arabic).toBeVisible()
    if ((await arabic.getAttribute('aria-pressed')) !== 'true') {
      const saved = page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === '/auth/me/locale' &&
          response.request().method() === 'PATCH'
      )
      await arabic.click()
      expect((await saved).ok()).toBe(true)
    }
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    await expect(
      page.getByText('QA Fresh Tomatoes', { exact: true }).filter({ visible: true }).first()
    ).toBeVisible()
    await expect(page.getByRole('option', { name: /^جميع منتجات/ })).toHaveCount(1)
    await expect(
      page.getByRole('option', { name: 'filters.allInDepartment', exact: true })
    ).toHaveCount(0)
    await expect(page.locator('body')).not.toContainText('categories.productCount')
    await expect(page.locator('body')).toContainText(/\d+\s+منتج/)
    await capture(page, 'real-catalog-ar-mobile')
  } finally {
    if ((await page.locator('html').getAttribute('dir')) === 'rtl') {
      const english = page.getByTestId('language-option-en')
      if (!(await english.isVisible())) await menu.click()
      const saved = page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === '/auth/me/locale' &&
          response.request().method() === 'PATCH'
      )
      await english.click()
      expect((await saved).ok()).toBe(true)
    }
    await context.close()
  }
})

test('QA-E2E-001 @critical restaurant order, supplier dispatch and delivery, restaurant receiving', async ({
  browser,
}) => {
  const restaurant = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    serviceWorkers: 'block',
  })
  const supplier = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    serviceWorkers: 'block',
  })
  await isolate(restaurant, 'restaurant')
  await isolate(supplier, 'supplier')
  const page = await restaurant.newPage()
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  try {
    await page.goto('/app/products')
    await expect(page.getByTestId('products-page')).toBeVisible()
    await expect(
      page.getByText('QA Fresh Tomatoes', { exact: true }).filter({ visible: true }).first()
    ).toBeVisible()
    await expect(page.getByRole('option', { name: 'All in Other', exact: true })).toHaveCount(1)
    await capture(page, 'real-catalog')
    await page
      .getByTestId(`product-add-to-cart-${fixture.productId}`)
      .filter({ visible: true })
      .click()
    await page.goto('/app/cart')
    await expect(page.getByTestId('cart-page')).toBeVisible()
    await expect(
      page.getByText('QA Fresh Tomatoes', { exact: true }).filter({ visible: true }).first()
    ).toBeVisible()
    await capture(page, 'real-cart')
    const { id, body } = await submitPurchase(page, 'real-checkout-confirm')
    fs.writeFileSync(
      path.join(output, 'real-created-order.json'),
      JSON.stringify({ id, response: body, errors }, null, 2)
    )
    await dispatchOrder(supplier, id, 'real', errors)
    await page.goto('/app/receiving')
    await expect(page.getByTestId('receiving-page')).toBeVisible()
    await capture(page, 'real-receiving-pending')
    await page
      .getByTestId(`receiving-pending-order-${id}`)
      .getByRole('button', { name: 'Receive now', exact: true })
      .click()
    const receivingDialog = page.getByRole('dialog')
    await expect(receivingDialog).toBeVisible()
    await capture(page, 'real-receiving-dialog')
    const receivingResponse = page.waitForResponse(
      (response) =>
        new URL(response.url()).pathname === '/api/receiving/receive' &&
        response.request().method() === 'POST'
    )
    await receivingDialog
      .getByRole('button', { name: /complete|confirm|submit|save/i })
      .last()
      .click()
    const received = await receivingResponse
    const receivedBody = await received.json()
    expect(received.ok(), JSON.stringify(receivedBody)).toBe(true)
    fs.writeFileSync(
      path.join(output, 'real-receiving-result.json'),
      JSON.stringify({ id, response: receivedBody }, null, 2)
    )
    await expect(receivingDialog).toHaveCount(0)
    await capture(page, 'real-receiving-completed')
    expect(errors).toEqual([])
  } finally {
    await capture(page, 'real-restaurant-last')
    await restaurant.close()
    await supplier.close()
  }
})

if (process.env.QA_RESUME_ANDROID_ORDER === '1') {
  test('QA-E2E-003 @critical supplier dispatches a real order placed on Android', async ({
    browser,
  }) => {
    const androidOrderFile =
      process.env.QA_ANDROID_ORDER_FILE ||
      path.join(repo, 'docs/qa/autonomous-2026-12-03/evidence/native/android-created-order.json')
    const androidOrder = JSON.parse(fs.readFileSync(androidOrderFile, 'utf8'))
    expect(androidOrder.status).toBe('PLACED')
    expect(androidOrder.id).toMatch(/^[0-9a-f-]{36}$/i)
    const supplier = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      serviceWorkers: 'block',
    })
    await isolate(supplier, 'supplier')
    const errors: string[] = []
    try {
      await dispatchOrder(supplier, androidOrder.id, 'android-handoff', errors)
      expect(errors).toEqual([])
    } finally {
      await supplier.close()
    }
  })
}

const warehouseCases = [
  { caseId: 'QA-WH-001', currency: 'USD', name: 'QA Warehouse Tomatoes', prefix: 'real-warehouse' },
  {
    caseId: 'QA-RECIPE-002',
    currency: 'EUR',
    name: 'QA Warehouse EUR Tomatoes',
    prefix: 'real-warehouse-eur',
  },
] as const

if (process.env.QA_WAREHOUSE_QA === '1')
  for (const { caseId, currency, name, prefix } of warehouseCases) {
    test(`${caseId} @critical warehouse purchase preserves ${currency} through stock, dispatch, and receiving`, async ({
      browser,
    }) => {
      const restaurant = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        serviceWorkers: 'block',
      })
      const supplier = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        serviceWorkers: 'block',
      })
      await isolate(restaurant, 'restaurant')
      await isolate(supplier, 'supplier')
      const { Client } = createRequire(new URL('../../apps/api/package.json', import.meta.url))(
        'pg'
      )
      const db = new Client({ connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e' })
      await db.connect()
      try {
        const {
          rows: [identity],
        } = await db.query('SELECT current_database() AS name, inet_server_port() AS port')
        expect(identity).toEqual({ name: 'web_e2e', port: 55463 })
        const {
          rows: [product],
        } = await db.query(
          `
        INSERT INTO product (supplier_id, sku, name, unit)
        SELECT id, $2, $3, 'kg'
        FROM supplier WHERE id = $1 AND slug = 'qa-autonomous-20261203-supplier'
        ON CONFLICT (supplier_id, sku) DO UPDATE SET name = EXCLUDED.name
        RETURNING id
      `,
          [fixture.supplier.tenantId, `QA-WH-TOMATO-${currency}`, name]
        )
        expect(product.id).toBeTruthy()
        await db.query(
          `
        INSERT INTO price (product_id, currency, amount, min_qty, valid_from)
        SELECT $1, $2, 2.5, 1, now() - interval '1 day'
        WHERE NOT EXISTS (SELECT 1 FROM price WHERE product_id = $1)
      `,
          [product.id, currency]
        )
        const warehouseList = await supplier.request.get(`${apiOrigin}/api/warehouses`)
        expect(warehouseList.status()).toBe(200)
        const { warehouses } = (await warehouseList.json()).data
        let warehouse = warehouses.find(
          ({ code, is_default }) => code === 'QA-ORDER-WH' || is_default
        )
        if (!warehouse) {
          const created = await supplier.request.post(`${apiOrigin}/api/warehouses`, {
            data: { name: 'QA Order Warehouse', code: 'QA-ORDER-WH' },
          })
          const body = await created.json()
          expect(created.status(), JSON.stringify(body)).toBe(201)
          warehouse = body.data.warehouse
        }
        // An interrupted earlier run can leave open orders holding reservations on this product.
        // Cancel them through the supplier API so cancellation must release the reservation.
        const { rows: staleOrders } = await db.query(
          `
        SELECT DISTINCT o.id FROM customer_order o JOIN order_item oi ON oi.order_id = o.id
        WHERE oi.product_id = $1 AND o.status IN ('PLACED', 'ACKNOWLEDGED', 'PROCESSING', 'SHIPPED')
      `,
          [product.id]
        )
        for (const stale of staleOrders) {
          const cancelled = await supplier.request.patch(`${apiOrigin}/api/orders/${stale.id}`, {
            data: { status: 'CANCELLED', decline_reason: 'QA cleanup of an interrupted run' },
          })
          expect(cancelled.status(), await cancelled.text()).toBe(200)
        }
        if (staleOrders.length) {
          const {
            rows: [released],
          } = await db.query(
            `SELECT COALESCE(SUM(quantity_reserved), 0)::int AS reserved FROM warehouse_inventory WHERE product_id = $1`,
            [product.id]
          )
          expect(released.reserved, 'cancellation released every stale reservation').toBe(0)
          fs.writeFileSync(
            path.join(output, `${prefix}-stale-cancellation.json`),
            JSON.stringify(
              {
                productId: product.id,
                cancelled: staleOrders.map((o) => o.id),
                reservedAfter: released.reserved,
              },
              null,
              2
            )
          )
        }
        const adjustment = `${apiOrigin}/api/warehouses/${warehouse.id}/inventory/${product.id}`
        const setStock = await supplier.request.patch(adjustment, {
          data: { quantity_available: 10, quantity_on_hand: 10 },
        })
        expect(setStock.status(), await setStock.text()).toBe(200)
        const readStock = async () => {
          const {
            rows: [row],
          } = await db.query(
            `
          SELECT quantity_available::int AS available, quantity_reserved::int AS reserved, quantity_on_hand::int AS physical
          FROM warehouse_inventory WHERE warehouse_id = $1 AND product_id = $2
        `,
            [warehouse.id, product.id]
          )
          return row
        }
        const before = await readStock()
        expect(before).toEqual({ available: 10, reserved: 0, physical: 10 })
        const page = await restaurant.newPage()
        await page.goto('/app/products')
        await page
          .getByTestId(`product-add-to-cart-${product.id}`)
          .filter({ visible: true })
          .click()
        await page.goto('/app/cart')
        await expect(page.getByTestId('cart-page')).toBeVisible()
        const { id } = await submitPurchase(page)
        const reserved = await readStock()
        expect(reserved).toEqual({ available: 9, reserved: 1, physical: 10 })
        const denied = await supplier.request.patch(adjustment, { data: { quantity_reserved: 0 } })
        expect(denied.status()).toBe(400)
        expect(await readStock()).toEqual(reserved)
        const response = await supplier.request.get(`${apiOrigin}/api/orders/${id}/warehouses`)
        expect(response.status(), await response.text()).toBe(200)
        const { assignments } = (await response.json()).data
        expect(assignments).toHaveLength(1)
        expect(assignments[0].warehouse_id).toBe(warehouse.id)
        const errors: string[] = []
        await dispatchOrder(supplier, id, prefix, errors)
        expect(errors).toEqual([])
        const after = await readStock()
        expect(after).toEqual({ available: 9, reserved: 0, physical: 9 })
        await page.goto('/app/receiving')
        await page
          .getByTestId(`receiving-pending-order-${id}`)
          .getByRole('button', { name: 'Receive now', exact: true })
          .click()
        const receiptReply = page.waitForResponse(
          (response) =>
            new URL(response.url()).pathname === '/api/receiving/receive' &&
            response.request().method() === 'POST'
        )
        await page
          .getByRole('dialog')
          .getByRole('button', { name: /complete|confirm|submit|save/i })
          .last()
          .click()
        const receipt = await receiptReply
        expect(receipt.status()).toBe(201)
        const { invoice } = (await receipt.json()).data
        expect(invoice.currency).toBe(currency)
        expect(Number(invoice.total_amount)).toBe(2.5)
        const cachedCost = async () => {
          const { rows } = await db.query(
            `
          SELECT currency, unit_price::float8 AS price FROM restaurant_ingredient_costs
          WHERE restaurant_id = $1 AND product_id = $2 AND supplier_id = $3 AND branch_id IS NULL
        `,
            [fixture.restaurant.tenantId, product.id, fixture.supplier.tenantId]
          )
          return rows
        }
        await expect.poll(cachedCost).toEqual([{ currency, price: 2.5 }])
        fs.writeFileSync(
          path.join(output, `${prefix}-database.json`),
          JSON.stringify(
            {
              orderId: id,
              warehouseId: warehouse.id,
              productId: product.id,
              before,
              reserved,
              after,
              rejectedReservationOverwrite: denied.status(),
              invoice: {
                id: invoice.id,
                currency: invoice.currency,
                total: Number(invoice.total_amount),
              },
              ingredientCost: await cachedCost(),
            },
            null,
            2
          ) + '\n'
        )
      } finally {
        await db.end()
        await restaurant.close()
        await supplier.close()
      }
    })
  }
