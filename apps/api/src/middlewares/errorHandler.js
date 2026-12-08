import { logger } from '../lib/logger.js'
import { syncRequestLogContext } from '../lib/request-log-context.js'
import { writeSystemEvent } from '../lib/systemEvent.js'
import { resolveRequestLocale, t } from '../i18n/index.js'

/** Map thrown errors to HTTP status + error envelope (shared by handler and system_event). */
export function resolveHttpError(err) {
  let statusCode = 500
  let errorName = 'INTERNAL_ERROR'
  let message = 'Internal server error'

  if (err.isCatalogError) {
    // Catalog rules (lib/catalog-errors.js): name + code + message are the public contract.
    statusCode = err.statusCode
    errorName = err.name
    message = err.message
  } else if (err.expose === true && err.code && err.statusCode) {
    // Domain errors that carry their own public contract (e.g. FOLLOW_REQUIRED, SUPPLIER_BLOCKED).
    statusCode = err.statusCode
    errorName = err.code
    message = err.message
  } else if (
    err.name === 'SponsorshipError' ||
    (err.code && String(err.code).startsWith('SPONSORSHIP_'))
  ) {
    statusCode = err.statusCode || 400
    errorName = err.code || 'SPONSORSHIP_INVALID_STATE'
    message = err.message
  } else if (
    err.name === 'PromotionAdError' ||
    (err.code && String(err.code).startsWith('PROMOTION_AD_'))
  ) {
    statusCode = err.statusCode || 400
    errorName = err.code || 'PROMOTION_AD_INVALID_STATE'
    message = err.message
  } else if (err.name === 'ValidationError') {
    statusCode = 400
    errorName = 'VALIDATION_ERROR'
    message = err.message
  } else if (err.name === 'LimitExceededError' || err.code === 'LIMIT_EXCEEDED') {
    statusCode = err.status || 403
    errorName = 'LIMIT_EXCEEDED'
    message = err.message || 'Plan limit exceeded'
  } else if (
    err.name === 'UnauthorizedError' ||
    err.name === 'JWTExpired' ||
    err.code === 'ERR_JWT_EXPIRED'
  ) {
    statusCode = 401
    errorName = 'JWT_EXPIRED'
    message = err.message || 'Token has expired. Please log in again.'
  } else if (err.name === 'ForbiddenError') {
    statusCode = 403
    errorName = 'FORBIDDEN'
    message = 'Forbidden'
  } else if (err.name === 'NotFoundError') {
    statusCode = 404
    errorName = 'NOT_FOUND'
    message = 'Resource not found'
  } else if (err.name === 'ConflictError') {
    statusCode = 409
    errorName = err.code || 'CONFLICT'
    message = err.message || 'Resource conflict'
  } else if (err.code === '23505') {
    statusCode = 409
    errorName = 'CONFLICT'
    message = 'Resource already exists'
  } else if (err.code === '42P01') {
    statusCode = 503
    errorName = 'SCHEMA_NOT_READY'
    message = 'Database schema is not up to date. Retry after the API finishes migrating.'
  } else if (typeof err.code === 'string' && /^22[0-9A-Z]{3}$/.test(err.code)) {
    // PostgreSQL class 22 (data exception): malformed UUID, bad date, number out of range.
    // These come from client-supplied values, so they are a bad request, not a server fault.
    statusCode = 400
    errorName = 'VALIDATION_ERROR'
    message = 'Invalid identifier or value format'
  } else if (err.code === '23503') {
    statusCode = 400
    errorName = 'VALIDATION_ERROR'
    message = 'Referenced resource does not exist'
  } else if (err.name === 'ZodError') {
    statusCode = 400
    errorName = 'VALIDATION_ERROR'
    message = err.issues?.map((e) => e.message).join('; ') || 'Validation failed'
  }

  return { statusCode, errorName, message }
}

/**
 * For route-local catch blocks: when `err` is a known client error (validation, Zod, not found,
 * forbidden, conflict, malformed id), send the same 4xx envelope errorHandler would and return
 * true. Return false for real faults so the caller keeps its own 500 handling and logging.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {unknown} err
 * @returns {boolean}
 */
export function sendClientError(req, res, err) {
  if (!err || typeof err !== 'object' || res.headersSent) return false
  const { statusCode, errorName, message } = resolveHttpError(err)
  if (statusCode >= 500) return false
  res.status(statusCode).json({
    ok: false,
    data: null,
    error: {
      name: errorName,
      ...(err.isCatalogError && { code: err.code }),
      message,
      ...(err.details && { details: err.details }),
    },
    requestId: req.requestId,
  })
  return true
}

// Error handling middleware
export function errorHandler(err, req, res, next) {
  const ids = syncRequestLogContext(req)
  const requestId = ids.requestId || 'unknown'
  const { statusCode, errorName, message: publicMessage } = resolveHttpError(err)

  writeSystemEvent({
    type: 'api_error',
    severity: 'error',
    source: req.url?.split('?')[0] || 'unknown',
    payload: {
      ...ids,
      method: req.method,
      message: err.message,
      statusCode,
      errorName,
    },
  }).catch(() => {})

  logger.error('Unhandled error:', {
    error: err.message,
    stack: err.stack,
    ...ids,
    url: req.url,
    method: req.method,
    ip: req.ip,
  })

  const isDevelopment = process.env.NODE_ENV === 'development'

  // Send error response only if headers haven't been sent
  if (!res.headersSent) {
    res.status(statusCode).json({
      ok: false,
      data: null,
      error: {
        name: errorName,
        ...(err.isCatalogError && { code: err.code }),
        message: err.isCatalogError
          ? t(`catalog.errors.${err.code}`, resolveRequestLocale(req))
          : isDevelopment
            ? err.message
            : publicMessage,
        ...(isDevelopment && { stack: err.stack }),
        ...(err.details && { details: err.details }),
      },
      requestId,
    })
  } else {
    // If headers already sent, just log the error
    logger.error('Headers already sent, cannot send error response')
  }
}

// Custom error classes
export class ValidationError extends Error {
  constructor(message, details = null) {
    super(message)
    this.name = 'ValidationError'
    this.details = details
  }
}

export class UnauthorizedError extends Error {
  constructor(message = 'Unauthorized') {
    super(message)
    this.name = 'UnauthorizedError'
  }
}

export class ForbiddenError extends Error {
  constructor(message = 'Forbidden') {
    super(message)
    this.name = 'ForbiddenError'
  }
}

export class NotFoundError extends Error {
  constructor(message = 'Resource not found') {
    super(message)
    this.name = 'NotFoundError'
    this.statusCode = 404
  }
}

export class ConflictError extends Error {
  constructor(message = 'Resource conflict', details = null) {
    super(message)
    this.name = 'ConflictError'
    this.details = details
  }
}

/** Domain errors for supplier-paid sponsorship (code becomes API error.name). */
export class SponsorshipError extends Error {
  constructor(code, message, { statusCode = 400, details = null } = {}) {
    super(message)
    this.name = 'SponsorshipError'
    this.code = code
    this.statusCode = statusCode
    this.details = details
  }
}

/** Domain errors for deal boost / featured placement ad billing. */
export class PromotionAdError extends Error {
  constructor(code, message, { statusCode = 400, details = null } = {}) {
    super(message)
    this.name = 'PromotionAdError'
    this.code = code
    this.statusCode = statusCode
    this.details = details
  }
}
