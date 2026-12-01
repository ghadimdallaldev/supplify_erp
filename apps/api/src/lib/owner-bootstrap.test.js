import { beforeEach, describe, expect, it, vi } from 'vitest'
import { withTransaction } from './db.js'
import {
  assignOwnerRoleForUser,
  userHasOwnerRole,
  userIsVerifiedTenantOwner,
} from './tenant-roles.js'
import { bootstrapVerifiedTenantOwner } from './owner-bootstrap.js'

vi.mock('./db.js', () => ({ withTransaction: vi.fn() }))
vi.mock('./tenant-roles.js', () => ({
  assignOwnerRoleForUser: vi.fn(),
  userHasOwnerRole: vi.fn(),
  userIsVerifiedTenantOwner: vi.fn(),
}))

const client = { query: vi.fn() }

describe('verified owner provisioning', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(withTransaction).mockImplementation((callback) => callback(client))
  })

  it('leaves an already-provisioned owner off the locking path', async () => {
    vi.mocked(userHasOwnerRole).mockResolvedValue(true)
    expect(await bootstrapVerifiedTenantOwner('user', 'tenant', 'RESTAURANT')).toBe(false)
    expect(withTransaction).not.toHaveBeenCalled()
  })

  it('provisions a verified legacy contact only after taking the tenant lock', async () => {
    vi.mocked(userHasOwnerRole).mockResolvedValue(false)
    vi.mocked(userIsVerifiedTenantOwner).mockResolvedValue(true)
    vi.mocked(assignOwnerRoleForUser).mockResolvedValue(true)
    client.query
      .mockResolvedValueOnce({ rows: [{ id: 'tenant' }] })
      .mockResolvedValueOnce({ rows: [{ email: 'owner@example.test' }] })

    expect(await bootstrapVerifiedTenantOwner('user', 'tenant', 'RESTAURANT')).toBe(true)
    expect(client.query).toHaveBeenNthCalledWith(1, expect.stringContaining('FOR UPDATE'), [
      'tenant',
    ])
    expect(userIsVerifiedTenantOwner).toHaveBeenCalledWith(
      'user',
      'owner@example.test',
      'tenant',
      'RESTAURANT',
      client
    )
    expect(assignOwnerRoleForUser).toHaveBeenCalledWith(
      'user',
      'tenant',
      'RESTAURANT',
      null,
      client
    )
  })

  it('keeps the revoked-membership check and avoids duplicate provisioning', async () => {
    vi.mocked(userHasOwnerRole).mockResolvedValueOnce(false).mockResolvedValueOnce(true)
    client.query.mockResolvedValueOnce({ rows: [{ id: 'tenant' }] })
    expect(await bootstrapVerifiedTenantOwner('user', 'tenant', 'RESTAURANT')).toBe(false)
    expect(assignOwnerRoleForUser).not.toHaveBeenCalled()

    vi.mocked(userHasOwnerRole).mockResolvedValue(false)
    client.query
      .mockResolvedValueOnce({ rows: [{ id: 'tenant' }] })
      .mockResolvedValueOnce({ rows: [] })
    expect(await bootstrapVerifiedTenantOwner('user', 'tenant', 'RESTAURANT')).toBe(false)
    expect(client.query).toHaveBeenLastCalledWith(expect.stringContaining("m.status = 'revoked'"), [
      'user',
    ])
    expect(assignOwnerRoleForUser).not.toHaveBeenCalled()
  })
})
