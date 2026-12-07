import { getRequestTenant } from '../lib/rbac.js'
import { resolveRequestBillingSubscription } from '../lib/request-subscription.js'
import {
  getBillingStatus,
  computeBillingAccessState,
  buildAccountLockedError,
} from '../lib/billing/billing-service.js'
import {
  isBillingRecoveryPath,
  normalizeRequestPath,
} from '../lib/billing/billing-recovery-paths.js'
import { startStage, mark } from './request-timing.js'
import { LOCK_REASON_FREE_SANDBOX_EXPIRED } from '../lib/billing/constants.js'
import { isImpersonating } from '../lib/impersonation.js'
import { logger } from '../lib/logger.js'
import { resolveRequestLocale, localizedError } from '../i18n/index.js'

/** GET paths that must stay blocked when billing locks the tenant (including read-only trial expiry). */
const SENSITIVE_GET_PREFIXES = ['/api/reports/']

function isSensitiveReadPath(path) {
  if (SENSITIVE_GET_PREFIXES.some((prefix) => path.startsWith(prefix))) return true
  if (path.includes('/export')) return true
  if (/^\/api\/invoices\/[^/]+\/pdf$/.test(path)) return true
  return false
}

function isFreeTrialExpiredLock(access) {
  if (!access?.isLocked) return false
  return (
    access.freeSandboxExpired === true || access.lockReason === LOCK_REASON_FREE_SANDBOX_EXPIRED
  )
}

/**
 * Check authenticated tenant access when the subscription account is locked.
 * Billing and read-only subscription endpoints remain available.
 * Expired Free Trial: allow GET (read-only); block writes.
 *
 * Perf: uses a single lean query to check lock state. Only falls back to full
 * getBillingStatus (payment methods + invoices) when the account is actually locked,
 * which is the rare path. The common path (not locked) costs 1 DB query.
 */
/**
 * Run the billing check from requireAuth, the first point where req.userData exists.
 * Resolves true when a response was already sent (the caller must stop).
 */
export async function enforceBillingAccess(req, res) {
  let passed = false
  let failure = null
  await billingAccessMiddleware(req, res, (err) => {
    if (err) failure = err
    else passed = true
  })
  if (failure) throw failure
  return !passed
}

export async function billingAccessMiddleware(req, res, next) {
  if (req.method === 'OPTIONS') return next()

  const path = normalizeRequestPath(req)
  if (isBillingRecoveryPath(req.method, path)) return next()

  if (!req.userData) return next()
  // Platform admins bypass locks for admin APIs; impersonation must respect tenant billing state.
  if (req.userData.role === 'ADMIN' && !isImpersonating(req)) return next()

  startStage(req, 'billing')
  try {
    const tenant = await getRequestTenant(req)
    if (!tenant) {
      mark(req, 'billing')
      return next()
    }

    const subscription = await resolveRequestBillingSubscription(req, tenant)
    // M6: Fail closed when tenant exists but has no subscription record.
    // An unlicensed tenant must not be treated as freely unlocked.
    if (!subscription) {
      mark(req, 'billing')
      return res.status(402).json({
        ok: false,
        data: null,
        error: {
          name: 'ACCOUNT_LOCKED',
          code: 'noSubscription',
          message: 'No active subscription found for this account',
        },
        requestId: req.requestId,
      })
    }
    if (subscription.status === 'SUSPENDED' && req.userData.role !== 'ADMIN') {
      mark(req, 'billing')
      return res.status(403).json({
        ok: false,
        data: null,
        error: {
          name: 'SUBSCRIPTION_SUSPENDED',
          message: 'Access is suspended. Please contact support.',
        },
        requestId: req.requestId,
      })
    }
    const access = computeBillingAccessState(subscription)
    if (!access.isLocked) {
      mark(req, 'billing')
      return next()
    }

    if (req.method === 'GET' && isFreeTrialExpiredLock(access)) {
      if (isSensitiveReadPath(path)) {
        const billing = await getBillingStatus(tenant.tenantId, tenant.tenantType)
        mark(req, 'billing')
        return res.status(402).json({
          ok: false,
          data: { billing: { access: billing.access, amountDue: billing.amountDue } },
          error: buildAccountLockedError(billing, resolveRequestLocale(req)),
          requestId: req.requestId,
        })
      }
      mark(req, 'billing')
      return next()
    }

    if (req.method === 'GET' && isSensitiveReadPath(path)) {
      const billing = await getBillingStatus(tenant.tenantId, tenant.tenantType)
      mark(req, 'billing')
      return res.status(402).json({
        ok: false,
        data: { billing: { access: billing.access, amountDue: billing.amountDue } },
        error: buildAccountLockedError(billing, resolveRequestLocale(req)),
        requestId: req.requestId,
      })
    }

    // Slow path (locked): fetch full billing status for the response payload.
    const billing = await getBillingStatus(tenant.tenantId, tenant.tenantType)
    mark(req, 'billing')
    return res.status(402).json({
      ok: false,
      data: { billing: { access: billing.access, amountDue: billing.amountDue } },
      error: buildAccountLockedError(billing, resolveRequestLocale(req)),
      requestId: req.requestId,
    })
  } catch (error) {
    mark(req, 'billing')
    if (error.code === '42P01') return next()
    logger.error('Billing access check failed', { error: error.message })
    return res.status(503).json({
      ok: false,
      data: null,
      error: localizedError(
        resolveRequestLocale(req),
        'BILLING_CHECK_UNAVAILABLE',
        'errors.checkUnavailable',
        {},
        'billing'
      ),
      requestId: req.requestId,
    })
  }
}
