import express from 'express'
import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { reservationsRoutes } from './reservations.routes.js'
import { requireRestaurantId } from '../lib/tenant-resolve.js'

const mockUser = {
  id: 'user-1',
  email: 'orders@goldenfork.com',
  role: 'RESTAURANT',
}

vi.mock('../lib/tenant-feature-gate.js', () => {
  const pass = (key) => Object.assign((_req, _res, next) => next(), { featureKey: key })
  return {
    tenantFeatureGate: pass,
    publicTenantFeatureGate: pass,
    platformFeatureGate: pass,
  }
})

vi.mock('../lib/tenant-resolve.js', () => ({
  requireRestaurantId: vi.fn().mockResolvedValue('restaurant-1'),
}))

vi.mock('../lib/rbac.js', async (importOriginal) => {
  const { loadRbacRouteMock } = await import('../test/rbac-route-mock.js')
  return loadRbacRouteMock(importOriginal)
})

const queryMock = vi.fn()
const lockMock = vi.fn()
const withTransactionMock = vi.fn((handler) =>
  handler({
    query: async (...args) => {
      if (/FROM restaurant WHERE id = \$1 FOR UPDATE/.test(args[0])) {
        lockMock(queryMock.mock.calls.length)
        return { rows: [] }
      }
      return queryMock(...args)
    },
  })
)

vi.mock('../lib/db.js', () => ({
  query: (...args) => queryMock(...args),
  withTransaction: (handler) => withTransactionMock(handler),
}))

vi.mock('../lib/subscription.js', () => ({
  requireFeature: () => (req, res, next) => next(),
}))

vi.mock('../services/notification.service.js', () => ({
  notifyReservationCreated: vi.fn().mockResolvedValue(null),
  notifyReservationWaitlist: vi.fn().mockResolvedValue(null),
  notifyGuestReservationConfirmation: vi.fn().mockResolvedValue({ email: true, whatsapp: false }),
  notifyReservationStaffEvent: vi.fn().mockResolvedValue(null),
}))

vi.mock('../services/waitlistPromotion.js', () => ({
  handleReservationCancelled: vi.fn().mockResolvedValue(null),
  manuallyPromoteWaitlistEntry: vi.fn(),
  assignWaitlistPosition: vi.fn(),
}))

describe('reservations.routes', () => {
  let app

  beforeEach(() => {
    vi.clearAllMocks()
    queryMock.mockReset()
    requireRestaurantId.mockResolvedValue('restaurant-1')
    app = express()
    app.use(express.json())
    app.use((req, res, next) => {
      req.requestId = 'test-request'
      next()
    })
    app.use('/api/reservations', reservationsRoutes)
  })

  it('returns reservation board data', async () => {
    queryMock
      .mockResolvedValueOnce({ rows: [] }) // fetchTables
      .mockResolvedValueOnce({ rows: [{ timezone: 'Asia/Beirut' }] })
      .mockResolvedValueOnce({ rows: [] }) // fetchReservations
      .mockResolvedValueOnce({ rows: [] }) // waitlist

    const response = await request(app).get('/api/reservations/board').expect(200)
    expect(response.body.ok).toBe(true)
    expect(response.body.data.tables).toEqual([])
  })

  it('creates reservation with auto-confirm when utilisation low', async () => {
    mockUser.role = 'RESTAURANT'
    queryMock
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [{ id: 't1', capacity: 4, is_active: true }] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'new-reservation',
            status: 'CONFIRMED',
            tables: ['t1'],
            customer_name: 'Test Guest',
            party_size: 2,
            scheduled_at: new Date().toISOString(),
            waitlist: false,
          },
        ],
      })
      .mockResolvedValue({ rows: [] })

    const response = await request(app).post('/api/reservations').send({
      customerName: 'Test Guest',
      partySize: 2,
      scheduledAt: new Date().toISOString(),
    })
    expect(response.status).toBe(201)

    expect(response.body.data.reservation.status).toBe('CONFIRMED')
    expect(Array.isArray(response.body.data.reservation.tables)).toBe(true)
    expect(response.body.data.reservation.tables).toEqual(['t1'])
  })

  it('rejects a staff booking on a blackout date', async () => {
    queryMock.mockResolvedValueOnce({ rows: [{ reason: 'Private event' }] })

    const response = await request(app).post('/api/reservations').send({
      customerName: 'Test Guest',
      partySize: 2,
      scheduledAt: new Date().toISOString(),
    })

    expect(response.status).toBe(400)
    expect(response.body.error.message).toBe('This date is closed: Private event')
    // The booking lock is taken before anything is read.
    expect(lockMock).toHaveBeenLastCalledWith(0)
  })

  it('returns normalized tables on status update', async () => {
    queryMock.mockResolvedValueOnce({ rows: [{ status: 'CONFIRMED' }] }).mockResolvedValueOnce({
      rows: [
        {
          id: 'res-1',
          status: 'SEATED',
          tables: '{aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa}',
          party_size: 2,
        },
      ],
    })

    const response = await request(app)
      .patch('/api/reservations/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa')
      .send({ status: 'SEATED' })
      .expect(200)

    expect(response.body.data.reservation.tables).toEqual(['aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'])
  })

  it('marks reservation NO_SHOW and sets no_show_marked_at', async () => {
    queryMock.mockResolvedValueOnce({ rows: [{ status: 'CONFIRMED' }] }).mockResolvedValueOnce({
      rows: [
        {
          id: 'res-no-show',
          status: 'NO_SHOW',
          guest_id: null,
          tables: [],
          party_size: 4,
        },
      ],
    })

    const response = await request(app)
      .patch('/api/reservations/res-no-show')
      .send({ status: 'NO_SHOW', notes: 'Guest did not arrive' })
      .expect(200)

    expect(response.body.data.reservation.status).toBe('NO_SHOW')
    const updateCall = queryMock.mock.calls.find((call) =>
      String(call[0]).includes('no_show_marked_at')
    )
    expect(updateCall?.[1]?.[0]).toBe('NO_SHOW')
  })

  it('refuses to restore a no-show onto a table that is already booked', async () => {
    const tableId = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
    queryMock
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'res-no-show',
            status: 'NO_SHOW',
            tables: [tableId],
            scheduled_at: new Date().toISOString(),
            duration_minutes: 90,
            party_size: 2,
            branch_id: null,
            guest_id: null,
          },
        ],
      })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'res-other',
            status: 'CONFIRMED',
            tables: [tableId],
            scheduled_at: new Date().toISOString(),
            duration_minutes: 90,
            party_size: 2,
          },
        ],
      })
      .mockResolvedValueOnce({
        rows: [{ id: tableId, capacity: 4, is_active: true }],
      })

    const response = await request(app)
      .patch('/api/reservations/res-no-show')
      .send({ status: 'CONFIRMED' })

    expect(response.status).toBe(409)
    expect(response.body.error.message).toMatch(/already booked/i)
  })

  it('lists reservation blackouts for the restaurant', async () => {
    queryMock.mockResolvedValueOnce({
      rows: [
        {
          id: 'bo-1',
          restaurant_id: 'restaurant-1',
          branch_id: null,
          blackout_date: '2026-09-15',
          reason: 'Private event',
        },
      ],
    })

    const response = await request(app).get('/api/reservations/blackouts').expect(200)

    expect(response.body.ok).toBe(true)
    expect(response.body.data.blackouts).toHaveLength(1)
    expect(response.body.data.blackouts[0].reason).toBe('Private event')
  })

  it('creates a reservation blackout date', async () => {
    queryMock.mockResolvedValueOnce({
      rows: [
        {
          id: 'bo-new',
          restaurant_id: 'restaurant-1',
          blackout_date: '2026-09-20',
          reason: 'Renovation',
        },
      ],
    })

    const response = await request(app)
      .post('/api/reservations/blackouts')
      .send({ blackoutDate: '2026-09-20', reason: 'Renovation' })
      .expect(201)

    expect(response.body.data.blackout.blackout_date).toBe('2026-09-20')
    const insertCall = queryMock.mock.calls.find((call) =>
      String(call[0]).includes('INSERT INTO reservation_blackout')
    )
    expect(insertCall?.[1]).toEqual(['restaurant-1', null, '2026-09-20', 'Renovation'])
  })

  it('rejects invalid branchId on guest intelligence', async () => {
    const response = await request(app)
      .get('/api/reservations/guest-intelligence')
      .query({ branchId: 'not-a-uuid' })
      .expect(400)

    expect(response.body.ok).toBe(false)
  })

  it('filters board waitlist by branchId', async () => {
    const branchId = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
    queryMock
      .mockResolvedValueOnce({ rows: [{ id: branchId }] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [{ id: branchId }] })
      .mockResolvedValueOnce({ rows: [{ timezone: 'Asia/Beirut' }] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })

    await request(app).get('/api/reservations/board').query({ branchId }).expect(200)

    const waitlistCall = queryMock.mock.calls.find((call) =>
      String(call[0]).includes('reservation_waitlist')
    )
    expect(waitlistCall?.[0]).toContain('branch_id')
  })

  it('rejects a branchId that does not belong to the restaurant', async () => {
    const branchId = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
    queryMock.mockResolvedValueOnce({ rows: [] })

    const response = await request(app)
      .get('/api/reservations/board')
      .query({ branchId })
      .expect(400)

    expect(response.body.ok).toBe(false)
    expect(response.body.error.message).toMatch(/Branch not found/)
  })

  it('returns guest intelligence summary', async () => {
    queryMock.mockResolvedValueOnce({
      rows: [
        {
          customer_name: 'Repeat Guest',
          customer_phone: '+96170000000',
          customer_email: null,
          visit_count: '3',
          last_visit: '2026-05-10T12:00:00.000Z',
          total_covers: '8',
          upcoming_count: '1',
        },
      ],
    })

    const response = await request(app).get('/api/reservations/guest-intelligence').expect(200)

    expect(response.body.ok).toBe(true)
    expect(response.body.data.vipGuests.length).toBe(1)
    expect(response.body.data.followUps.length).toBeGreaterThan(0)
  })
})
