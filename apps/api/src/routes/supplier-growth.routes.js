import express from 'express'
import { z } from 'zod'
import {
  requireAuth,
  requireRole,
  resolveTenantContext,
  requirePermission,
  getSupplierIdForRequest,
} from '../lib/rbac.js'
import {
  previewCustomerImport,
  executeCustomerImport,
  buildCustomerImportErrorReportCsv,
} from '../services/supplier-customer-import.service.js'
import { listProspects } from '../services/supplier-customer-matching.service.js'
import {
  createGrowthInvitation,
  getReferralInvitePublic,
} from '../services/supplier-growth-invitation.service.js'
import {
  sponsorProspect,
  getSponsorshipLimitForSupplier,
  getSponsorshipUsage,
  canCreateSponsorship,
  quoteSponsorship,
  createSponsorshipOffer,
  listSupplierSponsorships,
  getSupplierSponsorship,
  cancelSponsorship,
  initiateSupplierPayment,
  retrySupplierPayment,
} from '../services/supplier-sponsorship.service.js'
import { getSupplierGrowthMetrics } from '../services/supplier-growth-metrics.service.js'
import { getReferralProgramConfig } from '../lib/platform-settings.js'
import { query } from '../lib/db.js'
import { ValidationError } from '../middlewares/errorHandler.js'
import rateLimit from 'express-rate-limit'
import { config } from '../config/env.js'
import { createRateLimitStore } from '../lib/rate-limit-store.js'
import { requireFeature } from '../lib/subscription.js'
import { writeAuditLog } from '../lib/audit.js'
import { platformFeatureGate } from '../lib/tenant-feature-gate.js'
import { partialPatch } from '../lib/zod-partial.js'

const router = express.Router()

const supplierGrowthGate = requireFeature(
  'supplier_growth',
  (req) => req.tenantContext?.tenantId,
  (req) => req.tenantContext?.tenantType
)

router.use(requireAuth, resolveTenantContext, requireRole(['SUPPLIER']), supplierGrowthGate)

async function resolveSupplierId(req) {
  const id = await getSupplierIdForRequest(req)
  if (!id) throw Object.assign(new Error('Supplier not found'), { name: 'NOT_FOUND' })
  return id
}

const importSchema = z.object({ csv: z.string().min(1) })

/** Rows per import request (Interfaces, Plan A Task 10). */
export const MAX_IMPORT_ROWS = 500

function assertImportRowCap(csv) {
  const dataRows = String(csv)
    .split(/\r?\n/)
    .slice(1)
    .filter((line) => line.trim() !== '').length
  if (dataRows > MAX_IMPORT_ROWS) {
    throw new ValidationError(`An import can contain at most ${MAX_IMPORT_ROWS} rows`)
  }
}

// 10 import requests per supplier per hour, on the shared rate-limit store.
const importLimiter = config.RATE_LIMIT_ENABLED
  ? rateLimit({
      windowMs: 60 * 60 * 1000,
      max: 10,
      standardHeaders: true,
      legacyHeaders: false,
      keyGenerator: (req) => `supplier:${req.tenantContext?.tenantId || req.ip}`,
      message: {
        ok: false,
        data: null,
        error: { name: 'RATE_LIMITED', message: 'Too many imports, please try again later.' },
      },
      ...(createRateLimitStore('rl:customer-import')
        ? { store: createRateLimitStore('rl:customer-import') }
        : {}),
    })
  : (_req, _res, next) => next()

/** Guard LIMIT/OFFSET: a negative offset made Postgres throw and surfaced as a 500. */
function parsePaging(reqQuery, { defaultLimit = 50, maxLimit = 200 } = {}) {
  const rawLimit = Number(reqQuery.limit)
  const rawOffset = Number(reqQuery.offset)
  return {
    limit: Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, maxLimit) : defaultLimit,
    offset: Number.isFinite(rawOffset) && rawOffset > 0 ? Math.floor(rawOffset) : 0,
  }
}

router.post(
  '/customers/import/preview',
  requirePermission('CUSTOMERS_IMPORT'),
  async (req, res, next) => {
    try {
      await resolveSupplierId(req)
      const body = importSchema.parse(req.body)
      assertImportRowCap(body.csv)
      const data = previewCustomerImport(body.csv)
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/customers/import',
  requirePermission('CUSTOMERS_IMPORT'),
  importLimiter,
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      const body = importSchema.parse(req.body)
      assertImportRowCap(body.csv)
      const result = await executeCustomerImport(supplierId, body.csv, {
        userId: req.userData.id,
      })
      await writeAuditLog(req, {
        action_type: 'customers.import.completed',
        tenant_type: 'SUPPLIER',
        tenant_id: supplierId,
        target_id: result.batchId,
        payload_json: {
          resource_type: 'supplier_customer_import_batch',
          summary: {
            created: result.created,
            skipped: result.skipped,
            failed: result.failed,
          },
        },
      })
      res.json({ ok: true, data: result, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post('/customers/import/error-report', requirePermission('CUSTOMERS_IMPORT'), (req, res) => {
  const csv = buildCustomerImportErrorReportCsv(req.body?.errors || [])
  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', 'attachment; filename="customer-import-errors.csv"')
  res.send(csv)
})

router.get('/customers/prospects', requirePermission('GROWTH_VIEW'), async (req, res, next) => {
  try {
    const supplierId = await resolveSupplierId(req)
    const { limit, offset } = parsePaging(req.query)
    const data = await listProspects(supplierId, {
      limit,
      offset,
      lifecycleStatus:
        typeof req.query.lifecycleStatus === 'string' ? req.query.lifecycleStatus : null,
      search: typeof req.query.search === 'string' ? req.query.search : null,
    })
    res.json({ ok: true, data, error: null, requestId: req.requestId })
  } catch (err) {
    next(err)
  }
})

const inviteSchema = z.object({ channel: z.enum(['email', 'whatsapp', 'link']).default('link') })

router.post(
  '/customers/prospects/:id/invite',
  requirePermission('CUSTOMERS_MANAGE'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      const body = inviteSchema.parse(req.body || {})
      const data = await createGrowthInvitation(supplierId, req.params.id, {
        channel: body.channel,
        req,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

const sponsorSchema = z.object({
  planCode: z.enum(['silver', 'gold', 'platinum']).optional(),
  planId: z.string().guid().optional(),
  idempotencyKey: z.string().max(128).optional(),
})

router.post(
  '/customers/prospects/:id/sponsor',
  requirePermission('CUSTOMERS_MANAGE'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      const body = sponsorSchema.parse(req.body || {})
      let data
      if (body.planId) {
        data = await createSponsorshipOffer(supplierId, {
          prospectId: req.params.id,
          suggestedPlanId: body.planId,
          idempotencyKey: body.idempotencyKey || null,
          offeredByUserId: req.userData?.id || null,
          req,
        })
      } else {
        data = await sponsorProspect(supplierId, req.params.id, {
          planCode: body.planCode || 'silver',
          req,
        })
      }
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

const createSponsorshipSchema = z.object({
  prospectId: z.string().guid(),
  planCode: z.enum(['silver', 'gold', 'platinum']).optional(),
  restaurantId: z.string().guid().optional().nullable(),
  invitationId: z.string().guid().optional().nullable(),
  suggestedPlanId: z.string().guid().optional().nullable(),
  idempotencyKey: z.string().max(128).optional().nullable(),
})

router.get('/sponsorships', requirePermission('GROWTH_VIEW'), async (req, res, next) => {
  try {
    const supplierId = await resolveSupplierId(req)
    const { limit, offset } = parsePaging(req.query)
    const data = await listSupplierSponsorships(supplierId, {
      limit,
      offset,
      status: typeof req.query.status === 'string' ? req.query.status : null,
    })
    res.json({ ok: true, data, error: null, requestId: req.requestId })
  } catch (err) {
    next(err)
  }
})

router.get(
  '/sponsorships/eligibility',
  requirePermission('CUSTOMERS_MANAGE'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      const data = await canCreateSponsorship(supplierId, {
        prospectId: req.query.prospectId || null,
        restaurantId: req.query.restaurantId || null,
      })
      const usage = await getSponsorshipUsage(supplierId)
      res.json({
        ok: true,
        data: { ...data, usage },
        error: null,
        requestId: req.requestId,
      })
    } catch (err) {
      next(err)
    }
  }
)

const quoteSchema = z.object({
  planId: z.string().guid(),
  prospectId: z.string().guid().optional().nullable(),
})

router.post(
  '/sponsorships/quote',
  requirePermission('CUSTOMERS_MANAGE'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      const body = quoteSchema.parse(req.body)
      const data = await quoteSponsorship(supplierId, body)
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post('/sponsorships', requirePermission('CUSTOMERS_MANAGE'), async (req, res, next) => {
  try {
    const supplierId = await resolveSupplierId(req)
    const body = createSponsorshipSchema.parse(req.body)
    const data = await createSponsorshipOffer(supplierId, {
      ...body,
      offeredByUserId: req.userData?.id || null,
      req,
    })
    res.status(201).json({ ok: true, data, error: null, requestId: req.requestId })
  } catch (err) {
    next(err)
  }
})

router.get('/sponsorships/:id', requirePermission('GROWTH_VIEW'), async (req, res, next) => {
  try {
    const supplierId = await resolveSupplierId(req)
    const data = await getSupplierSponsorship(supplierId, req.params.id)
    res.json({ ok: true, data, error: null, requestId: req.requestId })
  } catch (err) {
    next(err)
  }
})

router.post(
  '/sponsorships/:id/cancel',
  requirePermission('CUSTOMERS_MANAGE'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      const data = await cancelSponsorship(supplierId, req.params.id, {
        reason: req.body?.reason || 'cancelled_by_supplier',
        req,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

const paySchema = z.object({
  paymentMethodId: z.string().guid().optional().nullable(),
  idempotencyKey: z.string().min(8).max(128),
})

router.post(
  '/sponsorships/:id/payment',
  requirePermission('CUSTOMERS_MANAGE'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      const body = paySchema.parse(req.body)
      const data = await initiateSupplierPayment(supplierId, req.params.id, {
        ...body,
        req,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/sponsorships/:id/retry-payment',
  requirePermission('CUSTOMERS_MANAGE'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      const body = partialPatch(paySchema).parse(req.body || {})
      const data = await retrySupplierPayment(supplierId, req.params.id, {
        paymentMethodId: body.paymentMethodId,
        idempotencyKey: body.idempotencyKey,
        req,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.get('/metrics', requirePermission('GROWTH_VIEW'), async (req, res, next) => {
  try {
    const supplierId = await resolveSupplierId(req)
    const [metrics, sponsorshipLimit, referralConfig, usage] = await Promise.all([
      getSupplierGrowthMetrics(supplierId),
      getSponsorshipLimitForSupplier(supplierId),
      getReferralProgramConfig(),
      getSponsorshipUsage(supplierId),
    ])
    res.json({
      ok: true,
      data: {
        ...metrics,
        sponsorshipLimit,
        sponsorshipUsage: usage,
        eligibleSponsorPlans: referralConfig.eligibleSponsorPlans ?? [],
      },
      error: null,
      requestId: req.requestId,
    })
  } catch (err) {
    next(err)
  }
})

export { router as supplierGrowthRoutes }

export const growthPublicRoutes = express.Router()

growthPublicRoutes.get(
  '/referral/:token',
  platformFeatureGate('referral_landing'),
  async (req, res, next) => {
    try {
      const data = await getReferralInvitePublic(req.params.token)
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)
