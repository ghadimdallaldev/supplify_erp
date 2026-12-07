import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  requireAuth,
  requireRole,
  requireOwnership,
  resolveAdminContext,
  getUserBySub,
  upsertUser,
  setAuthCookies,
  clearAuthCookies,
} from './rbac.js'
import { config } from '../config/env.js'
import { enforceBillingAccess } from '../middlewares/billingAccess.js'

vi.mock('../middlewares/billingAccess.js', () => ({
  enforceBillingAccess: vi.fn().mockResolvedValue(false),
  billingAccessMiddleware: (_req, _res, next) => next(),
}))

vi.mock('./db.js', () => ({
  query: vi.fn(),
}))

vi.mock('./auth.js', () => ({
  verifyToken: vi.fn(),
  refreshAccessToken: vi.fn(),
  refreshAccessTokenSingleFlight: vi.fn(),
  getAccessTokenExpiresAtMs: vi.fn().mockReturnValue(Date.now() + 1_200_000),
}))

vi.mock('./auth-session-events.js', () => ({
  emitAuthSessionEvent: vi.fn(),
}))

vi.mock('./logger.js', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
    warn: vi.fn(),
  },
}))

vi.mock('./cache.js', () => ({
  getCache: vi.fn().mockResolvedValue(null),
  setCache: vi.fn().mockResolvedValue(undefined),
  deleteCache: vi.fn().mockResolvedValue(undefined),
}))

const mockGetRolesForUser = vi.fn()
const mockGetPermissionsForUser = vi.fn()
vi.mock('./permissions.js', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    getRolesForUser: (...args) => mockGetRolesForUser(...args),
    getPermissionsForUser: (...args) => mockGetPermissionsForUser(...args),
  }
})

vi.mock('./tenant-roles.js', () => ({
  ensureTenantSystemRoles: vi.fn().mockResolvedValue(undefined),
  assignOwnerRoleForUser: vi.fn().mockResolvedValue(undefined),
}))

describe('RBAC Utilities', () => {
  let req, res, next

  beforeEach(() => {
    vi.clearAllMocks()
    // Deterministic regardless of the developer's local .env
    config.AUTH_EMAIL_OTP_ENABLED = false
    req = {
      cookies: {},
      headers: {},
      user: null,
      userData: null,
      requestId: 'test-req-id',
    }
    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
      cookie: vi.fn(),
      clearCookie: vi.fn(),
    }
    next = vi.fn()
  })

  describe('requireAuth', () => {
    it('should allow authenticated user', async () => {
      req.cookies = { access_token: 'valid-token' }
      req.requestId = 'test-request-id'

      const { verifyToken } = await import('./auth.js')
      const { query } = await import('./db.js')

      verifyToken.mockResolvedValueOnce({ sub: 'sub-123' })
      query.mockResolvedValueOnce({
        rows: [{ id: 'user-1', email: 'test@example.com', keycloak_sub: 'sub-123' }],
      })

      await requireAuth(req, res, next)

      expect(next).toHaveBeenCalled()
      expect(res.status).not.toHaveBeenCalled()
    })

    it('should reject unauthenticated user', async () => {
      req.cookies = {}
      req.requestId = 'test-request-id'

      await requireAuth(req, res, next)

      expect(res.status).toHaveBeenCalledWith(401)
      expect(next).not.toHaveBeenCalled()
    })

    it('should allow bearer-authenticated user', async () => {
      req.headers = { authorization: 'Bearer valid-bearer-token' }
      req.requestId = 'test-request-id'

      const { verifyToken } = await import('./auth.js')
      const { query } = await import('./db.js')

      verifyToken.mockResolvedValueOnce({ sub: 'sub-123' })
      query.mockResolvedValueOnce({
        rows: [
          { id: 'user-1', email: 'test@example.com', keycloak_sub: 'sub-123', role: 'RESTAURANT' },
        ],
      })

      await requireAuth(req, res, next)

      expect(verifyToken).toHaveBeenCalledWith('valid-bearer-token')
      expect(req.authMethod).toBe('bearer')
      expect(enforceBillingAccess).toHaveBeenCalledWith(req, res)
      expect(req.userData).toMatchObject({ id: 'user-1', role: 'RESTAURANT' })
      expect(next).toHaveBeenCalled()
      expect(res.status).not.toHaveBeenCalled()
    })

    it('blocks bearer sessions with an unverified email when email OTP is enabled', async () => {
      req.headers = { authorization: 'Bearer unverified-token' }
      const { verifyToken } = await import('./auth.js')
      config.AUTH_EMAIL_OTP_ENABLED = true
      verifyToken.mockResolvedValueOnce({ sub: 'sub-123', email_verified: false })
      await requireAuth(req, res, next)

      expect(res.status).toHaveBeenCalledWith(403)
      expect(res.json.mock.calls[0][0].error.name).toBe('EMAIL_NOT_VERIFIED')
      expect(next).not.toHaveBeenCalled()
    })

    it('should reject expired bearer without cookie refresh', async () => {
      req.headers = { authorization: 'Bearer expired-token' }
      req.requestId = 'test-request-id'

      const { verifyToken } = await import('./auth.js')

      verifyToken.mockRejectedValueOnce(new Error('expired'))

      await requireAuth(req, res, next)

      expect(res.status).toHaveBeenCalledWith(401)
      expect(res.json.mock.calls[0][0].error.name).toBe('JWT_EXPIRED')
      expect(next).not.toHaveBeenCalled()
    })
  })

  describe('requireRole', () => {
    it('should allow user with required role', () => {
      req.userData = { role: 'RESTAURANT' }
      const middleware = requireRole(['RESTAURANT', 'SUPPLIER'])

      middleware(req, res, next)

      expect(next).toHaveBeenCalled()
    })

    it('should reject user without required role', () => {
      req.userData = { role: 'RESTAURANT' }
      const middleware = requireRole(['ADMIN'])

      middleware(req, res, next)

      expect(res.status).toHaveBeenCalledWith(403)
      expect(next).not.toHaveBeenCalled()
    })
  })

  describe('requireOwnership', () => {
    it('should allow owner access', () => {
      req.userData = { id: 'user-1', role: 'RESTAURANT' }
      req.requestId = 'test-request-id'

      const middleware = requireOwnership('RESTAURANT')
      middleware(req, res, next)

      expect(next).toHaveBeenCalled()
    })

    it('should reject non-owner access', () => {
      req.userData = { id: 'user-1', role: 'RESTAURANT' }
      req.requestId = 'test-request-id'

      const middleware = requireOwnership('SUPPLIER')
      middleware(req, res, next)

      expect(res.status).toHaveBeenCalledWith(403)
      expect(next).not.toHaveBeenCalled()
    })

    it('should allow admin access to any resource', () => {
      req.userData = { id: 'user-1', role: 'ADMIN' }
      req.requestId = 'test-request-id'

      const middleware = requireOwnership('SUPPLIER')
      middleware(req, res, next)

      expect(next).toHaveBeenCalled()
    })
  })

  describe('upsertUser', () => {
    it('updates existing user matched by email when keycloak_sub differs (seed placeholder)', async () => {
      const { query } = await import('./db.js')
      const linkedUser = {
        id: 'user-admin',
        keycloak_sub: 'real-keycloak-uuid',
        email: 'admin@supplify.com',
        display_name: 'Admin User',
        role: 'ADMIN',
      }
      query.mockResolvedValueOnce({ rows: [{ role: 'ADMIN', keycloak_sub: 'admin-sub' }] })
      query.mockResolvedValueOnce({ rows: [linkedUser] })

      const user = await upsertUser(
        {
          sub: 'real-keycloak-uuid',
          email: 'admin@supplify.com',
          given_name: 'Admin',
          family_name: 'User',
          email_verified: true,
        },
        ['admin']
      )

      expect(user).toEqual(linkedUser)
    })

    it('refuses to link an existing account by email when email_verified is not true', async () => {
      const { query } = await import('./db.js')
      query.mockResolvedValueOnce({ rows: [{ role: 'RESTAURANT', keycloak_sub: 'admin-sub' }] })

      await expect(
        upsertUser({ sub: '11111111-1111-4111-8111-111111111111', email: 'victim@example.com' }, [])
      ).rejects.toMatchObject({ code: 'EMAIL_NOT_VERIFIED' })
      expect(query).toHaveBeenCalledTimes(1)
    })

    it('never overwrites an existing real (UUID) keycloak_sub by email match', async () => {
      const { query } = await import('./db.js')
      query.mockResolvedValueOnce({
        rows: [{ role: 'RESTAURANT', keycloak_sub: '22222222-2222-4222-8222-222222222222' }],
      })

      await expect(
        upsertUser(
          {
            sub: '11111111-1111-4111-8111-111111111111',
            email: 'victim@example.com',
            email_verified: true,
          },
          []
        )
      ).rejects.toMatchObject({ code: 'ACCOUNT_LINK_CONFLICT' })
      expect(query).toHaveBeenCalledTimes(1)
    })

    it('does not auto-grant ADMIN to seeded admin emails on a production-built (hosted dev) image', async () => {
      const { query } = await import('./db.js')
      const originalNodeEnv = process.env.NODE_ENV
      process.env.NODE_ENV = 'production'
      try {
        query.mockResolvedValueOnce({ rows: [] })
        query.mockResolvedValueOnce({ rows: [{ id: 'u', role: 'PENDING' }] })

        await upsertUser({ sub: 'sub-y', email: 'admin@supplify.com', email_verified: true }, [])
      } finally {
        process.env.NODE_ENV = originalNodeEnv
      }

      const insertCall = query.mock.calls.find((call) => String(call[0]).includes('INSERT INTO'))
      expect(insertCall?.[1]?.[3]).toBeNull()
      expect(insertCall?.[1]?.[4]).toBe('PENDING')
    })

    it('does not auto-grant ADMIN to seeded admin emails when email is unverified', async () => {
      const { query } = await import('./db.js')
      query.mockResolvedValueOnce({ rows: [] })
      query.mockResolvedValueOnce({ rows: [{ id: 'u', role: 'PENDING' }] })

      await upsertUser({ sub: 'sub-x', email: 'admin@supplify.com' }, [])

      const insertCall = query.mock.calls.find((call) => String(call[0]).includes('INSERT INTO'))
      expect(insertCall?.[1]?.[3]).toBeNull()
      expect(insertCall?.[1]?.[4]).toBe('PENDING')
    })

    it('preserves RESTAURANT role when Keycloak only reports staff_portal', async () => {
      const { query } = await import('./db.js')
      const linkedUser = {
        id: 'user-mgr',
        keycloak_sub: 'dual-role-sub',
        email: 'manager@example.com',
        display_name: 'Manager User',
        role: 'RESTAURANT',
      }
      query.mockResolvedValueOnce({ rows: [{ role: 'RESTAURANT', keycloak_sub: 'dual-role-sub' }] })
      query.mockResolvedValueOnce({ rows: [linkedUser] })

      const user = await upsertUser(
        {
          sub: 'dual-role-sub',
          email: 'manager@example.com',
          given_name: 'Manager',
          family_name: 'User',
        },
        ['staff_portal']
      )

      expect(user.role).toBe('RESTAURANT')
      const upsertCall = query.mock.calls.find((call) =>
        String(call[0]).includes('UPDATE app_user')
      )
      expect(upsertCall?.[1]?.[3]).toBeNull()
    })

    it('inserts new user when no row matches sub or email', async () => {
      const { query } = await import('./db.js')
      const newUser = {
        id: 'user-new',
        keycloak_sub: 'sub-new',
        email: 'new@example.com',
        display_name: 'New User',
        role: 'PENDING',
      }
      query.mockResolvedValueOnce({ rows: [] })
      query.mockResolvedValueOnce({ rows: [newUser] })

      const user = await upsertUser(
        { sub: 'sub-new', email: 'new@example.com', given_name: 'New', family_name: 'User' },
        []
      )

      expect(user).toEqual(newUser)
      expect(query).toHaveBeenCalledWith(expect.stringContaining('INSERT INTO app_user'), [
        'sub-new',
        'new@example.com',
        'New User',
        null,
        'PENDING',
      ])
    })
  })

  it('normalizes identity email before lookup and write', async () => {
    const { query } = await import('./db.js')
    query.mockResolvedValueOnce({ rows: [] })
    query.mockResolvedValueOnce({ rows: [{ id: 'user-normalized', email: 'new@example.com' }] })

    await upsertUser({ sub: 'sub-normalized', email: '  New@Example.COM ', given_name: 'New' }, [])

    expect(query.mock.calls[0][1]).toEqual(['sub-normalized', 'new@example.com'])
    expect(query.mock.calls[1][1][1]).toBe('new@example.com')
  })
  describe('getUserBySub', () => {
    it('should return user by Keycloak sub', async () => {
      const { query } = await import('./db.js')
      const { getCache, setCache } = await import('./cache.js')
      vi.mocked(getCache).mockResolvedValueOnce(null)
      query.mockResolvedValueOnce({
        rows: [{ id: 'user-1', keycloak_sub: 'sub-123', email: 'test@example.com' }],
      })

      const user = await getUserBySub('sub-123')

      expect(user).toBeDefined()
      expect(user.email).toBe('test@example.com')
      expect(query.mock.calls[0][0]).toContain('SELECT * FROM app_user WHERE keycloak_sub = $1')
      expect(query.mock.calls[0][0]).toContain('COALESCE(is_active, TRUE) = TRUE')
      expect(query.mock.calls[0][1]).toEqual(['sub-123'])
      expect(setCache).not.toHaveBeenCalled()
    })

    it('should return null for non-existent user', async () => {
      const { query } = await import('./db.js')
      const { getCache } = await import('./cache.js')
      vi.mocked(getCache).mockResolvedValueOnce(null)
      query.mockResolvedValueOnce({
        rows: [],
      })

      const user = await getUserBySub('non-existent')

      expect(user).toBeNull()
      expect(query).toHaveBeenCalledTimes(1)
    })

    it('ignores cached identity after deactivation', async () => {
      const { query } = await import('./db.js')
      const { getCache } = await import('./cache.js')
      vi.mocked(getCache).mockResolvedValueOnce({
        id: 'user-1',
        keycloak_sub: 'sub-cached',
        email: 'cached@example.com',
      })

      query.mockResolvedValueOnce({ rows: [] })
      const user = await getUserBySub('sub-cached')
      expect(user).toBeNull()
      expect(query).toHaveBeenCalledTimes(1)
    })
  })

  describe('setAuthCookies', () => {
    it('should set access and refresh token cookies', () => {
      setAuthCookies(res, 'access-token', 'refresh-token')

      expect(res.cookie).toHaveBeenCalledWith(
        'access_token',
        'access-token',
        expect.objectContaining({
          httpOnly: true,
        })
      )
      expect(res.cookie).toHaveBeenCalledWith(
        'refresh_token',
        'refresh-token',
        expect.objectContaining({
          httpOnly: true,
        })
      )
    })

    it('should set id_token cookie when provided for silent Keycloak logout', () => {
      setAuthCookies(res, 'access-token', 'refresh-token', 'id-token')

      expect(res.cookie).toHaveBeenCalledWith(
        'id_token',
        'id-token',
        expect.objectContaining({
          httpOnly: true,
        })
      )
    })
  })

  describe('clearAuthCookies', () => {
    it('should clear auth cookies', () => {
      clearAuthCookies(res)

      expect(res.clearCookie).toHaveBeenCalledWith(
        'access_token',
        expect.objectContaining({ path: '/' })
      )
      expect(res.clearCookie).toHaveBeenCalledWith(
        'refresh_token',
        expect.objectContaining({ path: '/' })
      )
      expect(res.clearCookie).toHaveBeenCalledWith(
        'id_token',
        expect.objectContaining({ path: '/' })
      )
    })
  })

  describe('resolveAdminContext', () => {
    it('sets adminContext with roles and permissions when user is ADMIN', async () => {
      req.userData = { id: 'admin-1', role: 'ADMIN' }
      mockGetRolesForUser.mockResolvedValueOnce(['SUPER_ADMIN'])
      mockGetPermissionsForUser.mockResolvedValueOnce(['ADMIN_ACCESS', 'ADMIN_TENANTS'])

      await resolveAdminContext(req, res, next)

      expect(req.adminContext).toEqual({
        roles: ['SUPER_ADMIN'],
        permissions: ['ADMIN_ACCESS', 'ADMIN_TENANTS'],
      })
      expect(next).toHaveBeenCalledTimes(1)
      expect(mockGetRolesForUser).toHaveBeenCalledWith('admin-1', null, 'ADMIN')
      expect(mockGetPermissionsForUser).toHaveBeenCalledWith('admin-1', null, 'ADMIN')
    })

    it('sets adminContext null and calls next when user is not ADMIN', async () => {
      req.userData = { id: 'user-1', role: 'RESTAURANT' }

      await resolveAdminContext(req, res, next)

      expect(req.adminContext).toBeNull()
      expect(next).toHaveBeenCalledTimes(1)
      expect(mockGetRolesForUser).not.toHaveBeenCalled()
    })

    it('sets empty adminContext and calls next on error (no 500)', async () => {
      req.userData = { id: 'admin-1', role: 'ADMIN' }
      mockGetRolesForUser.mockRejectedValueOnce(new Error('DB error'))

      await resolveAdminContext(req, res, next)

      expect(req.adminContext).toEqual({ roles: [], permissions: [] })
      expect(next).toHaveBeenCalledTimes(1)
      expect(res.status).not.toHaveBeenCalled()
    })
  })
})
