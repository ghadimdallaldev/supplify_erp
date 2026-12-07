import { expect, test } from '@playwright/test'
import fs from 'node:fs/promises'
import { createRequire } from 'node:module'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const web = 'http://127.0.0.1:5180'
const api = 'http://127.0.0.1:3103'
const slug = 'qa-autonomous-20261203-restaurant'
const subdir = process.env.QA_EVIDENCE_SUBDIR
  ? `${process.env.QA_EVIDENCE_SUBDIR.replace(/\/+$/, '')}/`
  : ''
const evidence = new URL(
  `../../docs/qa/autonomous-2026-12-03/evidence/web/${subdir}`,
  import.meta.url
)
await fs.mkdir(evidence, { recursive: true })

test.beforeEach(async ({ context }) => {
  await context.route('**/*', (route) =>
    [web, api].includes(new URL(route.request().url()).origin)
      ? route.continue()
      : route.abort('blockedbyclient')
  )
})

test('QA-RES-001 public booking consumes capacity and guest cancellation restores it', async ({
  page,
  request,
}) => {
  const restaurant = await (await request.get(api + '/api/public/restaurants/' + slug)).json()
  const date = new Date(Date.now() + 3 * 86_400_000).toISOString().slice(0, 10)
  const query = new URLSearchParams({ restaurantId: restaurant.data.id, date, partySize: '2' })
  const availabilityURL = api + '/api/public/reservations/availability?' + query
  const availableSlots = async () => {
    const response = await request.get(availabilityURL)
    expect(response.status()).toBe(200)
    return (await response.json()).data.slots as {
      startTime: string
      isAvailable: boolean
      capacityAvailable: number
    }[]
  }
  const before = (await availableSlots()).find((slot) => slot.isAvailable)
  expect(before?.capacityAvailable).toBe(2)
  await page.goto('/reserve/' + slug)
  await expect(page.getByTestId('public-reserve-page')).toBeVisible()
  await page.locator('#resDate').fill(date)
  await page.getByRole('button', { name: 'Check availability' }).click()
  await page.locator('button.public-slot:enabled').first().click()
  const submit = page.getByRole('button', { name: 'Confirm reservation' })
  await expect(submit).toBeDisabled()
  await page.locator('#customerName').fill('QA Reservation Guest')
  await page.locator('#customerEmail').fill('reservations@qa.invalid')
  await page.locator('#customerPhone').fill('+12025550107')
  const bookingReply = page.waitForResponse(
    (response) =>
      new URL(response.url()).pathname === '/api/public/reservations' &&
      response.request().method() === 'POST'
  )
  await submit.click()
  const booked = await bookingReply
  expect(booked.status()).toBe(201)
  const { reservation } = (await booked.json()).data
  expect(reservation.scheduledAt).toBe(before?.startTime)
  expect(
    (await availableSlots()).find((slot) => slot.startTime === reservation.scheduledAt)?.isAvailable
  ).toBe(false)

  const manage = page.getByRole('link', { name: /manage.*cancel/i })
  await expect(manage).toBeVisible()
  await page.screenshot({
    path: fileURLToPath(new URL('real-reservation-confirmed.png', evidence)),
  })
  await manage.click()
  await page.getByRole('button', { name: 'Cancel reservation', exact: true }).click()
  const cancelReply = page.waitForResponse(
    (response) =>
      new URL(response.url()).pathname === '/api/public/reservations/manage/cancel' &&
      response.request().method() === 'POST'
  )
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Cancel reservation', exact: true })
    .click()
  const canceled = await cancelReply
  expect(canceled.status()).toBe(200)
  expect((await canceled.json()).data.reservation.status).toBe('CANCELLED')
  const after = (await availableSlots()).find((slot) => slot.startTime === reservation.scheduledAt)
  expect(after?.isAvailable).toBe(true)
  expect(after?.capacityAvailable).toBe(2)
  await fs.writeFile(
    new URL('real-reservation-results.json', evidence),
    JSON.stringify(
      {
        id: reservation.id,
        scheduledAt: reservation.scheduledAt,
        before,
        availableWhileBooked: false,
        after,
        finalStatus: 'CANCELLED',
      },
      null,
      2
    ) + '\n'
  )
})

test('QA-CONSUMER-001 consumer orders a synthetic takeaway as a guest', async ({
  page,
  request,
}) => {
  await page.goto('/order/' + slug + '/menu')
  await expect(page.getByTestId('consumer-menu-page')).toBeVisible()
  await page
    .getByRole('region', { name: 'QA Menu' })
    .getByRole('button', { name: 'Add QA Tomato Salad', exact: true })
    .click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: /add.*(cart|order)/i }).click()
  await page.getByRole('button', { name: 'Checkout', exact: true }).click()
  await expect(page.locator('#guestName')).toBeVisible()
  await page.locator('#guestName').fill('QA Takeaway Guest')
  await page.locator('#guestEmail').fill('takeaway@qa.invalid')
  await page.locator('#guestPhone').fill('+12025550108')
  const orderReply = page.waitForResponse(
    (response) =>
      new URL(response.url()).pathname === `/api/public/consumer/${slug}/orders` &&
      response.request().method() === 'POST'
  )
  await page.getByRole('button', { name: /place.*order/i }).click()
  const placed = await orderReply
  expect(placed.status()).toBe(200)
  const { order, lines } = (await placed.json()).data
  expect(order.fulfillment_type).toBe('TAKEAWAY')
  expect(Number(order.total_amount)).toBe(4.75)
  expect(lines).toHaveLength(1)
  const requestBody = placed.request().postDataJSON()
  expect(requestBody.idempotencyKey).toMatch(/^[0-9a-f-]{36}$/i)
  const replay = await request.post(api + `/api/public/consumer/${slug}/orders`, {
    data: requestBody,
  })
  expect(replay.status()).toBe(200)
  expect((await replay.json()).data.order.id).toBe(order.id)
  await expect(
    page
      .getByText(/QA Tomato Salad/)
      .filter({ visible: true })
      .first()
  ).toBeVisible()
  await page.screenshot({ path: fileURLToPath(new URL('real-consumer-receipt.png', evidence)) })
  await fs.writeFile(
    new URL('real-consumer-results.json', evidence),
    JSON.stringify(
      {
        id: order.id,
        fulfillmentType: order.fulfillment_type,
        total: Number(order.total_amount),
        lines: lines.length,
        replayMatched: true,
      },
      null,
      2
    ) + '\n'
  )
})

test('QA-STAFF-001 staff link hides account existence and a valid session can clock in and out', async ({
  page,
  request,
}) => {
  const { Client } = createRequire(new URL('../../apps/api/package.json', import.meta.url))('pg')
  const db = new Client({ connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e' })
  await db.connect()
  const email = `staff-clock-${randomUUID()}@qa.invalid`
  try {
    const {
      rows: [identity],
    } = await db.query('SELECT current_database() AS name, inet_server_port() AS port')
    expect(identity).toEqual({ name: 'web_e2e', port: 55463 })
    const {
      rows: [staff],
    } = await db.query(
      `
      INSERT INTO staff_member
        (restaurant_id, first_name, last_name, display_name, email, role, portal_access_enabled)
      SELECT id, 'QA', 'Clock', 'QA Clock Staff', $1, 'Host', true
      FROM restaurant WHERE slug = $2
      RETURNING id, restaurant_id
    `,
      [email, slug]
    )
    await db.query(
      `
      INSERT INTO staff_shift (restaurant_id, staff_id, role, shift_date, starts_at, ends_at)
      VALUES ($1, $2, 'Host', (now() AT TIME ZONE 'Asia/Beirut')::date,
              now() - interval '30 minutes', now() + interval '2 hours')
    `,
      [staff.restaurant_id, staff.id]
    )

    await page.goto('/staff/login')
    await page.getByRole('textbox', { name: 'Work email' }).fill(email)
    const linkReply = page.waitForResponse(
      (response) =>
        new URL(response.url()).pathname === '/api/public/staff/request-link' &&
        response.request().method() === 'POST'
    )
    await page.getByRole('button', { name: 'Email me a sign-in link' }).click()
    const link = await linkReply
    const sent = (await link.json()).data
    expect(link.status()).toBe(200)
    const unknown = await request.post(api + '/api/public/staff/request-link', {
      data: { email: `unknown-${randomUUID()}@qa.invalid` },
    })
    expect(unknown.status()).toBe(200)
    expect((await unknown.json()).data).toEqual(sent)
    expect(Object.keys(sent)).toEqual(['message'])
    const {
      rows: [session],
    } = await db.query('SELECT session_token FROM staff_portal_session WHERE staff_id = $1', [
      staff.id,
    ])
    expect(Boolean(session?.session_token)).toBe(true)
    try {
      await page.goto('/staff/dashboard?token=' + encodeURIComponent(session.session_token))
    } catch {
      throw new Error('Local staff link navigation failed.')
    }
    const clockIn = page.getByRole('button', { name: 'Clock in', exact: true })
    const clockOut = page.getByRole('button', { name: 'Clock out', exact: true })
    await expect(clockIn).toBeVisible()
    expect(new URL(page.url()).searchParams.has('token')).toBe(false)
    await page.reload()
    await expect(clockIn).toBeVisible()
    await clockIn.click()
    await expect(clockOut).toBeVisible()
    await clockOut.click()
    await expect(clockIn).toBeVisible()
    const { rows: entries } = await db.query(
      `
      SELECT id, clock_in_at IS NOT NULL AS clocked_in,
             clock_out_at >= clock_in_at AS clocked_out_in_order
      FROM staff_time_entry WHERE staff_id = $1
    `,
      [staff.id]
    )
    expect(entries).toHaveLength(1)
    expect(entries[0]).toMatchObject({ clocked_in: true, clocked_out_in_order: true })
    await db.query(
      "UPDATE staff_portal_session SET expires_at = now() - interval '1 minute' WHERE staff_id = $1",
      [staff.id]
    )
    const expired = await request.get(api + '/api/public/staff/dashboard', {
      headers: { authorization: `Bearer ${session.session_token}` },
    })
    expect(expired.status()).toBe(401)
    await page.reload()
    await expect(page.getByRole('heading', { name: 'Staff portal' })).toBeVisible()
    await fs.writeFile(
      new URL('real-staff-results.json', evidence),
      JSON.stringify(
        {
          staffId: staff.id,
          anonymousResponseMatches: true,
          timeEntryId: entries[0].id,
          clockedIn: entries[0].clocked_in,
          clockedOut: entries[0].clocked_out_in_order,
          expiredStatus: expired.status(),
        },
        null,
        2
      ) + '\n'
    )
  } finally {
    await db.end()
  }
})
