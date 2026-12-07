import { beforeEach, describe, expect, it, vi } from 'vitest'

const queryMock = vi.fn()

const seedMissingMock = vi.fn().mockResolvedValue({ seeded: 1, transferredFromInactive: 0 })

vi.mock('./db.js', () => ({
  query: (...args) => queryMock(...args),
  withTransaction: vi.fn(),
}))

vi.mock('../services/supplier-stock.service.js', () => ({
  seedMissingWarehouseInventoryForSupplier: (...args) => seedMissingMock(...args),
}))

describe('assertWarehouseOwnedBySupplier', () => {
  beforeEach(async () => {
    queryMock.mockReset()
    const { __resetWarehouseColumnCacheForTests } = await import('./warehouse-helpers.js')
    __resetWarehouseColumnCacheForTests()
  })

  it('skips lookup when warehouseId is empty', async () => {
    const { assertWarehouseOwnedBySupplier } = await import('./warehouse-helpers.js')
    await expect(assertWarehouseOwnedBySupplier(null, 'sup-1')).resolves.toBeNull()
    expect(queryMock).not.toHaveBeenCalled()
  })

  it('rejects a warehouse that is not owned by the supplier', async () => {
    const { assertWarehouseOwnedBySupplier } = await import('./warehouse-helpers.js')
    queryMock
      .mockResolvedValueOnce({ rows: [{ column_name: 'supplier_id' }] })
      .mockResolvedValueOnce({ rows: [] })

    await expect(assertWarehouseOwnedBySupplier('wh-foreign', 'sup-1')).rejects.toMatchObject({
      name: 'ValidationError',
      message: 'Warehouse not found for this supplier',
    })
  })
})

describe('createDefaultWarehouseForSupplier', () => {
  beforeEach(async () => {
    queryMock.mockReset()
    seedMissingMock.mockClear()
    const { __resetWarehouseColumnCacheForTests } = await import('./warehouse-helpers.js')
    __resetWarehouseColumnCacheForTests()
  })

  it('seeds legacy product inventory into the newly created default warehouse', async () => {
    const { createDefaultWarehouseForSupplier } = await import('./warehouse-helpers.js')
    const client = {
      query: vi
        .fn()
        .mockResolvedValueOnce({ rows: [{ column_name: 'supplier_id' }] })
        .mockResolvedValueOnce({ rows: [{ id: 'wh-main' }] })
        .mockResolvedValueOnce({ rows: [] }),
    }

    const whId = await createDefaultWarehouseForSupplier(client, {
      id: 'sup-1',
      name: 'Acme Foods',
      address_json: { city: 'Beirut' },
    })

    expect(whId).toBe('wh-main')
    expect(seedMissingMock).toHaveBeenCalledWith('sup-1', 'wh-main', { client })
  })
})
