import { describe, it, expect, vi, beforeEach } from 'vitest'
import { errorHandler, ValidationError, NotFoundError, ForbiddenError } from './errorHandler.js'

vi.mock('../lib/logger.js', () => ({
  logger: {
    error: vi.fn(),
    warn: vi.fn(),
  },
}))

describe('Error Handler Middleware', () => {
  let req, res, next

  beforeEach(() => {
    req = {
      requestId: 'test-request-id',
    }
    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    }
    next = vi.fn()
  })

  describe('ValidationError', () => {
    it('should handle validation errors with 400 status', () => {
      const error = new ValidationError('Invalid input')

      errorHandler(error, req, res, next)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          ok: false,
          error: expect.objectContaining({
            name: 'VALIDATION_ERROR',
            message: 'Invalid input',
          }),
          requestId: 'test-request-id',
        })
      )
    })
  })

  describe('NotFoundError', () => {
    it('should handle not found errors with 404 status', () => {
      const error = new NotFoundError('Resource not found')

      errorHandler(error, req, res, next)

      expect(res.status).toHaveBeenCalledWith(404)
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          ok: false,
          error: expect.objectContaining({
            name: 'NOT_FOUND',
            message: 'Resource not found',
          }),
          requestId: 'test-request-id',
        })
      )
    })
  })

  describe('ForbiddenError', () => {
    it('should handle forbidden errors with 403 status', () => {
      const error = new ForbiddenError('Access denied')

      errorHandler(error, req, res, next)

      expect(res.status).toHaveBeenCalledWith(403)
      const jsonCall = res.json.mock.calls[0][0]
      expect(jsonCall.ok).toBe(false)
      expect(jsonCall.error.name).toBe('FORBIDDEN')
      expect(['Forbidden', 'Access denied']).toContain(jsonCall.error.message)
      expect(jsonCall.requestId).toBe('test-request-id')
    })
  })

  describe('LimitExceededError', () => {
    it('should handle plan limit errors with 403 status and details', () => {
      const error = new Error('Plan limit exceeded')
      error.name = 'LimitExceededError'
      error.code = 'LIMIT_EXCEEDED'
      error.status = 403
      error.details = { limitKey: 'active_customer_locations_monthly' }

      errorHandler(error, req, res, next)

      expect(res.status).toHaveBeenCalledWith(403)
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          ok: false,
          error: expect.objectContaining({
            name: 'LIMIT_EXCEEDED',
            message: 'Plan limit exceeded',
            details: { limitKey: 'active_customer_locations_monthly' },
          }),
          requestId: 'test-request-id',
        })
      )
    })
  })
  describe('Generic Error', () => {
    it('should handle generic errors with 500 status', () => {
      const error = new Error('Internal server error')

      errorHandler(error, req, res, next)

      expect(res.status).toHaveBeenCalledWith(500)
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          ok: false,
          error: expect.objectContaining({
            name: 'INTERNAL_ERROR',
            message: 'Internal server error',
          }),
          requestId: 'test-request-id',
        })
      )
    })

    it('should include requestId in error response', () => {
      const error = new Error('Test error')

      errorHandler(error, req, res, next)

      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          requestId: 'test-request-id',
        })
      )
    })
  })
})

describe('client error mapping', () => {
  const res = () => ({
    headersSent: false,
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  })

  it('maps PostgreSQL data exceptions (class 22) to 400', async () => {
    const { resolveHttpError } = await import('./errorHandler.js')
    for (const code of ['22P02', '22007', '22003', '22008']) {
      expect(resolveHttpError(Object.assign(new Error('pg'), { code })).statusCode).toBe(400)
    }
    expect(resolveHttpError(Object.assign(new Error('pg'), { code: '23505' })).statusCode).toBe(409)
    expect(resolveHttpError(Object.assign(new Error('pg'), { code: '57014' })).statusCode).toBe(500)
  })

  it('sendClientError answers known client errors and leaves real faults to the caller', async () => {
    const { sendClientError, ValidationError, NotFoundError } = await import('./errorHandler.js')
    const { z } = await import('zod')
    const req = { requestId: 'r1' }

    const zodRes = res()
    const zodError = z.object({ name: z.string() }).safeParse({}).error
    expect(sendClientError(req, zodRes, zodError)).toBe(true)
    expect(zodRes.status).toHaveBeenCalledWith(400)
    expect(zodRes.json.mock.calls[0][0].error.name).toBe('VALIDATION_ERROR')

    const notFoundRes = res()
    expect(sendClientError(req, notFoundRes, new NotFoundError('Quick list not found'))).toBe(true)
    expect(notFoundRes.status).toHaveBeenCalledWith(404)

    const validationRes = res()
    expect(
      sendClientError(req, validationRes, new ValidationError('Quantity must be positive'))
    ).toBe(true)
    expect(validationRes.json.mock.calls[0][0].error.message).toBe('Quantity must be positive')

    const faultRes = res()
    expect(sendClientError(req, faultRes, new Error('connection reset'))).toBe(false)
    expect(faultRes.status).not.toHaveBeenCalled()

    const sentRes = { ...res(), headersSent: true }
    expect(sendClientError(req, sentRes, new ValidationError('late'))).toBe(false)
  })
})
