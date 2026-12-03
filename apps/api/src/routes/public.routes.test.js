import express from 'express'
import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { publicRoutes } from './public.routes.js'

const VALID_TOKEN = '11111111-1111-1111-1111-111111111111'
const STAFF_ID = '22222222-2222-2222-2222-222222222222'
const RESTAURANT_ID = '33333333-3333-3333-3333-333333333333'
const TIME_ENTRY_ID = '44444444-4444-4444-4444-444444444444'

const queryMock = vi.fn()
const handleReservationCancelledMock = vi.fn().mockResolvedValue(null)

vi.mock('../lib/tenant-feature-gate.js', () => {
  const pass = (key) => Object.assign((_req, _res, next) => next(), { featureKey: key })
  return {
    tenantFeatureGate: pass,
    publicTenantFeatureGate: pass,
    platformFeatureGate: pass,
  }
})

vi.mock('../lib/db.js', () => ({
  query: (...args) => queryMock(...args),
}))
vi.mock('../services/waitlistPromotion.js', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    handleReservationCancelled: (...args) => handleReservationCancelledMock(...args),
  }
})
vi.mock('../services/notification.service.js', () => ({
  notifyReservationCreated: vi.fn().mockResolvedValue(null),
  notifyReservationWaitlist: vi.fn().mockResolvedValue(null),
  notifyGuestReservationConfirmation: vi.fn().mockResolvedValue(null),
  notifyReservationStaffEvent: vi.fn().mockResolvedValue(null),
}))
vi.mock('../lib/logger.js', () => ({
  logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() },
}))
vi.mock('../services/staff-portal-mail.service.js', () => ({
  sendStaffPortalMagicLink: vi.fn().mockResolvedValue({ delivered: true }),
}))
vi.mock('../services/mailer.service.js', () => ({
  isEmailConfigured: vi.fn().mockReturnValue(true),
}))

describe('POST /api/public/staff/request-link', () => {
  let app

  beforeEach(() => {
    vi.clearAllMocks()
    app = express()
    app.use(express.json())
    app.use((req, res, next) => {
      req.requestId = 'test-request'
      next()
    })
    app.use('/api/public', publicRoutes)
  })

  it('returns generic message when staff email is unknown', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] })
    const res = await request(app)
      .post('/api/public/staff/request-link')
      .send({ email: 'unknown@example.com' })
      .expect(200)
    expect(res.body.data.message).toMatch(/sign-in link has been sent/i)
    expect(res.body.data.sessionToken).toBeUndefined()
  })

  it('creates session and sends magic link when staff exists', async () => {
    const { sendStaffPortalMagicLink } = await import('../services/staff-portal-mail.service.js')
    queryMock.mockResolvedValueOnce({
      rows: [{ id: STAFF_ID, display_name: 'Jane', restaurant_id: RESTAURANT_ID }],
    })
    queryMock.mockResolvedValueOnce({
      rows: [
        {
          expires_at: new Date(Date.now() + 3600000).toISOString(),
        },
      ],
    })
    const res = await request(app)
      .post('/api/public/staff/request-link')
      .send({ email: 'jane@example.com' })
      .expect(200)
    expect(sendStaffPortalMagicLink).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'jane@example.com',
        sessionToken: expect.any(String),
      })
    )
    // The emailed token works, but only its hash is stored.
    const emailed = vi.mocked(sendStaffPortalMagicLink).mock.calls.at(-1)[0].sessionToken
    const [, stored] = queryMock.mock.calls.find(([sql]) =>
      sql.includes('INSERT INTO staff_portal_session')
    )[1]
    expect(stored).toMatch(/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/)
    expect(stored).not.toBe(emailed)
    const { ensureStaffSession } = await import('../services/staff-portal-self.service.js')
    queryMock.mockResolvedValueOnce({ rows: [{ staff_id: STAFF_ID, session_token: stored }] })
    const session = await ensureStaffSession(emailed)
    expect(queryMock.mock.calls.at(-1)[1]).toEqual([stored])
    expect(session.session_token).toBe(emailed)
    expect(res.body.data.message).toMatch(/sign-in link has been sent/i)
  })
})

describe('public.routes – staff portal time entries', () => {
  let app

  beforeEach(() => {
    vi.clearAllMocks()
    app = express()
    app.use(express.json())
    app.use((req, res, next) => {
      req.requestId = 'test-request'
      next()
    })
    app.use('/api/public', publicRoutes)
  })

  function mockStaffSession() {
    queryMock.mockResolvedValueOnce({
      rows: [
        {
          staff_id: STAFF_ID,
          restaurant_id: RESTAURANT_ID,
          session_token: VALID_TOKEN,
          expires_at: new Date(Date.now() + 86400000),
        },
      ],
    })
  }

  describe('GET /api/public/staff/time-entries', () => {
    it('returns 400 when token is missing', async () => {
      const res = await request(app).get('/api/public/staff/time-entries').expect(400)
      expect(res.body.ok).toBe(false)
    })

    it('ignores a token in the query string', async () => {
      await request(app).get(`/api/public/staff/time-entries?token=${VALID_TOKEN}`).expect(400)
    })

    it('returns 401 when session is invalid', async () => {
      queryMock.mockResolvedValueOnce({ rows: [] })
      const res = await request(app)
        .get('/api/public/staff/time-entries')
        .set('Authorization', `Bearer ${VALID_TOKEN}`)
        .expect(401)
      expect(res.body.ok).toBe(false)
      expect(res.body.error?.name).toBe('INVALID_SESSION')
    })

    it('returns time entries for valid token', async () => {
      mockStaffSession()
      const clockInAt = new Date().toISOString()
      queryMock.mockResolvedValueOnce({
        rows: [
          {
            id: TIME_ENTRY_ID,
            restaurant_id: RESTAURANT_ID,
            staff_id: STAFF_ID,
            clock_in_at: clockInAt,
            clock_out_at: null,
            clock_in_method: 'portal',
            clock_out_method: null,
            break_minutes: 0,
            note: null,
            status: 'OPEN',
            staff_name: 'Jane Doe',
            staff_role: 'Server',
            created_at: clockInAt,
            updated_at: clockInAt,
          },
        ],
      })
      const res = await request(app)
        .get('/api/public/staff/time-entries')
        .set('Authorization', `Bearer ${VALID_TOKEN}`)
        .expect(200)
      expect(res.body.ok).toBe(true)
      expect(Array.isArray(res.body.data)).toBe(true)
      expect(res.body.data).toHaveLength(1)
      expect(res.body.data[0].id).toBe(TIME_ENTRY_ID)
      expect(res.body.data[0].clockInAt).toBe(clockInAt)
      expect(res.body.data[0].clockOutAt).toBeNull()
      expect(res.body.data[0].staff?.name).toBe('Jane Doe')
    })
  })

  describe('POST /api/public/staff/check-in', () => {
    it('returns 401 when session is invalid', async () => {
      queryMock.mockResolvedValueOnce({ rows: [] })
      const res = await request(app)
        .post('/api/public/staff/check-in')
        .send({ token: VALID_TOKEN })
        .expect(401)
      expect(res.body.error?.name).toBe('INVALID_SESSION')
    })

    it('returns 409 when staff already has open time entry', async () => {
      mockStaffSession()
      queryMock.mockResolvedValueOnce({ rows: [{ id: TIME_ENTRY_ID }] })
      const res = await request(app)
        .post('/api/public/staff/check-in')
        .send({ token: VALID_TOKEN })
        .expect(409)
      expect(res.body.error?.name).toBe('TIME_ENTRY_OPEN_EXISTS')
    })

    it('creates time entry and returns 201', async () => {
      mockStaffSession()
      queryMock.mockResolvedValueOnce({ rows: [] })
      queryMock.mockResolvedValueOnce({ rows: [{ timezone: 'Asia/Beirut' }] })
      queryMock.mockResolvedValueOnce({ rows: [] })
      const clockInAt = new Date().toISOString()
      queryMock.mockResolvedValueOnce({
        rows: [
          {
            id: TIME_ENTRY_ID,
            restaurant_id: RESTAURANT_ID,
            staff_id: STAFF_ID,
            clock_in_at: clockInAt,
            clock_out_at: null,
            clock_in_method: 'portal',
            clock_out_method: null,
            break_minutes: 0,
            note: null,
            status: 'OPEN',
            created_at: clockInAt,
            updated_at: clockInAt,
          },
        ],
      })
      queryMock.mockResolvedValueOnce({
        rows: [{ staff_name: 'Jane Doe', staff_role: 'Server' }],
      })
      const res = await request(app)
        .post('/api/public/staff/check-in')
        .send({ token: VALID_TOKEN })
        .expect(201)
      expect(res.body.ok).toBe(true)
      expect(res.body.data.id).toBe(TIME_ENTRY_ID)
      expect(res.body.data.clockInMethod).toBe('portal')
      expect(res.body.data.clockOutAt).toBeNull()
    })
  })

  describe('POST /api/public/staff/time-entries/:id/check-out', () => {
    it('returns 401 when session is invalid', async () => {
      queryMock.mockResolvedValueOnce({ rows: [] })
      const res = await request(app)
        .post(`/api/public/staff/time-entries/${TIME_ENTRY_ID}/check-out`)
        .send({ token: VALID_TOKEN })
        .expect(401)
      expect(res.body.error?.name).toBe('INVALID_SESSION')
    })

    it('returns 404 when time entry not found or already closed', async () => {
      mockStaffSession()
      queryMock.mockResolvedValueOnce({ rows: [] })
      const res = await request(app)
        .post(`/api/public/staff/time-entries/${TIME_ENTRY_ID}/check-out`)
        .send({ token: VALID_TOKEN })
        .expect(404)
      expect(res.body.error?.name).toBe('TIME_ENTRY_NOT_FOUND')
    })

    it('closes time entry and returns 200', async () => {
      mockStaffSession()
      const clockOutAt = new Date().toISOString()
      queryMock.mockResolvedValueOnce({
        rows: [
          {
            id: TIME_ENTRY_ID,
            restaurant_id: RESTAURANT_ID,
            staff_id: STAFF_ID,
            clock_in_at: new Date(Date.now() - 3600000).toISOString(),
            clock_out_at: clockOutAt,
            clock_in_method: 'portal',
            clock_out_method: 'portal',
            break_minutes: 0,
            note: null,
            status: 'OPEN',
            staff_name: 'Jane Doe',
            staff_role: 'Server',
            created_at: new Date().toISOString(),
            updated_at: clockOutAt,
          },
        ],
      })
      queryMock.mockResolvedValueOnce({
        rows: [{ staff_name: 'Jane Doe', staff_role: 'Server' }],
      })
      const res = await request(app)
        .post(`/api/public/staff/time-entries/${TIME_ENTRY_ID}/check-out`)
        .send({ token: VALID_TOKEN })
        .expect(200)
      expect(res.body.ok).toBe(true)
      expect(res.body.data.clockOutAt).toBe(clockOutAt)
      expect(res.body.data.clockOutMethod).toBe('portal')
    })
  })
})

const RESERVATION_PUBLIC_TOKEN = '99999999-9999-9999-9999-999999999999'

describe('POST /api/public/reservations/manage/cancel', () => {
  let app

  beforeEach(() => {
    vi.clearAllMocks()
    handleReservationCancelledMock.mockResolvedValue(null)
    app = express()
    app.use(express.json())
    app.use((req, res, next) => {
      req.requestId = 'test-request'
      next()
    })
    app.use('/api/public', publicRoutes)
  })

  it('sets cancellation metadata and triggers waitlist promotion', async () => {
    const cancelled = {
      id: 'res-cancel-1',
      status: 'CANCELLED',
      restaurant_id: RESTAURANT_ID,
      party_size: 4,
      cancelled_at: new Date().toISOString(),
      cancellation_reason: 'Guest cancelled',
    }
    const scheduledFarAhead = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString()
    queryMock
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'res-cancel-1',
            status: 'CONFIRMED',
            public_token: RESERVATION_PUBLIC_TOKEN,
            restaurant_id: RESTAURANT_ID,
            party_size: 4,
            scheduled_at: scheduledFarAhead,
          },
        ],
      })
      .mockResolvedValueOnce({
        rows: [{ operating_hours: { booking: { cancelWindowHours: 2 } } }],
      })
      .mockResolvedValueOnce({ rows: [cancelled] })

    const res = await request(app)
      .post('/api/public/reservations/manage/cancel')
      .send({ token: RESERVATION_PUBLIC_TOKEN })
      .expect(200)

    expect(res.body.ok).toBe(true)
    expect(res.body.data.reservation.cancellation_reason).toBe('Guest cancelled')
    expect(handleReservationCancelledMock).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'res-cancel-1' }),
      { cancellationReason: 'Guest cancelled' }
    )
    const updateSql = String(queryMock.mock.calls[2][0])
    expect(updateSql).toContain('cancelled_at')
    expect(updateSql).toContain('cancellation_reason')
    expect(updateSql).toContain('status = ANY')
  })

  it('does not cancel a reservation the host has already seated', async () => {
    queryMock.mockResolvedValueOnce({
      rows: [
        {
          id: 'res-seated-1',
          status: 'SEATED',
          public_token: RESERVATION_PUBLIC_TOKEN,
          restaurant_id: RESTAURANT_ID,
          scheduled_at: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
        },
      ],
    })

    const res = await request(app)
      .post('/api/public/reservations/manage/cancel')
      .send({ token: RESERVATION_PUBLIC_TOKEN })
      .expect(409)

    expect(res.body.error.name).toBe('RESERVATION_NOT_CANCELLABLE')
    expect(queryMock).toHaveBeenCalledTimes(1)
  })
})
