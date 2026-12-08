import express from 'express'
import { z } from 'zod'
import {
  requireAuth,
  requireRole,
  resolveTenantContext,
  getSupplierIdForRequest,
  requirePermission,
  requireAnyPermission,
  getRequestTenant,
  rolesIncludeOwner,
} from '../lib/rbac.js'
import {
  assertDriverAssignmentAccess,
  assertDriverStatusUpdate,
  isDriverOnlyPermissions,
  requireLinkedDriver,
} from '../lib/driver-rbac.js'
import { requireFeature } from '../lib/subscription.js'
import { logger } from '../lib/logger.js'
import {
  assignDriverToOrder,
  updateDeliveryStatus,
  reassignDriver,
  submitProofOfDelivery,
  completeDeliveryWithProof,
  confirmProofOfDelivery,
  listProofsOfDelivery,
} from '../services/driver-fulfillment.service.js'
import {
  recordDriverLocation,
  getOrderTracking,
  isGpsTrackingEnabled,
} from '../services/driver-location.service.js'
import {
  ValidationError,
  ForbiddenError,
  NotFoundError,
  sendClientError,
} from '../middlewares/errorHandler.js'
import { resolveDeliveryPodFlags } from '../lib/pod-requirement.js'
import { hasPermission } from '../lib/permissions.js'
import { PERMISSION_KEYS as P } from '../lib/permission-keys.js'
import { meterStorageFromRequest, resolveStorageReservationBytes } from '../lib/storage-upload.js'
import {
  sanitizeUploadFileName,
  assertFileExtensionMatchesMime,
  MAX_UPLOAD_BYTES,
} from '../lib/sanitize-upload.js'
import { createPresignedUpload } from '../services/storage/storage.service.js'
import { assertCleanUploadOwnership } from '../services/storage/upload-security.service.js'
import { getDriverDeliveryDetail } from '../services/driver-delivery-detail.service.js'
import { retryFailedDelivery } from '../services/delivery-retry.service.js'
import { tenantFeatureGate } from '../lib/tenant-feature-gate.js'

const router = express.Router({ mergeParams: true })

router.use(requireAuth, resolveTenantContext)
router.use(/^\/[^/]+\/(proof-of-delivery|tracking)/, tenantFeatureGate('delivery_tracking'))

const fulfillmentFeature = requireFeature(
  'fulfillment',
  (req) => req.tenantContext?.tenantId,
  (req) => req.tenantContext?.tenantType || 'SUPPLIER'
)

// Supplier-only gate is per-route — do not router.use() at mount root or POST /api/orders
// (restaurant checkout) and other tenant routes never reach handlers below.
const supplierFulfillmentGate = [requireRole(['SUPPLIER', 'ADMIN']), fulfillmentFeature]

async function resolveSupplierId(req) {
  return getSupplierIdForRequest(req)
}

const assignSchema = z.object({
  driver_id: z.string().guid(),
  warehouse_assignment_id: z.string().guid().optional().nullable(),
  assign_all_warehouse_legs: z.boolean().optional().default(false),
})
const deliveryStatusSchema = z.object({
  status: z.enum([
    'assigned',
    'picked_up',
    'out_for_delivery',
    'delivered',
    'failed',
    'rescheduled',
  ]),
  notes: z.string().optional().nullable(),
  failure_reason: z.string().optional().nullable(),
  driver_assignment_id: z.string().guid().optional().nullable(),
  warehouse_assignment_id: z.string().guid().optional().nullable(),
})
const reassignSchema = z.object({
  driver_id: z.string().guid(),
  reason: z.string().trim().min(3).max(2000),
  driver_assignment_id: z.string().guid().optional().nullable(),
  warehouse_assignment_id: z.string().guid().optional().nullable(),
})
const retryDeliverySchema = z.object({
  source_driver_assignment_id: z.string().guid(),
  driver_id: z.string().guid(),
  warehouse_id: z.string().guid().optional().nullable(),
  reason: z.string().min(3).max(2000),
})
const podSchema = z
  .object({
    file_key: z.string().optional().nullable(),
    signature_file_key: z.string().optional().nullable(),
    notes: z.string().max(2000).optional().nullable(),
    recipient_name: z.string().max(255).optional().nullable(),
    driver_assignment_id: z.string().guid().optional().nullable(),
    latitude: z.number().min(-90).max(90).optional().nullable(),
    longitude: z.number().min(-180).max(180).optional().nullable(),
  })
  .refine(
    (b) => Boolean(b.file_key || b.signature_file_key || b.recipient_name?.trim()),
    // An empty POD is not proof of anything — require a photo, a signature or a recipient.
    { message: 'Provide a delivery photo, a signature, or a recipient name' }
  )

const completeDeliverySchema = z
  .object({
    file_key: z.string().optional().nullable(),
    signature_file_key: z.string().optional().nullable(),
    notes: z.string().max(2000).optional().nullable(),
    recipient_name: z.string().max(255).optional().nullable(),
    driver_assignment_id: z.string().guid().optional().nullable(),
    warehouse_assignment_id: z.string().guid().optional().nullable(),
    latitude: z.number().min(-90).max(90).optional().nullable(),
    longitude: z.number().min(-180).max(180).optional().nullable(),
  })
  .refine(
    (body) => Boolean(body.file_key || body.signature_file_key || body.recipient_name?.trim()),
    {
      message: 'Provide a delivery photo, a signature, or a recipient name',
    }
  )

const podPresignSchema = z.object({
  fileName: z.string().min(1),
  fileType: z.string().min(1),
  fileSize: z.number().int().nonnegative().max(MAX_UPLOAD_BYTES).optional().nullable(),
})

const locationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  accuracyMeters: z.number().optional().nullable(),
  speedMps: z.number().optional().nullable(),
  headingDegrees: z.number().optional().nullable(),
  recordedAt: z.string().datetime().optional().nullable(),
  route_id: z.string().guid().optional().nullable(),
  route_stop_id: z.string().guid().optional().nullable(),
})

router.get(
  '/:id/driver-detail',
  ...supplierFulfillmentGate,
  requireAnyPermission('FULFILLMENT_VIEW', 'DRIVER_DELIVERIES_VIEW'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) throw new ForbiddenError('Supplier not found')
      const permissions = req.tenantContext?.permissions ?? []
      let driverId = null
      if (isDriverOnlyPermissions(permissions)) {
        const access = await assertDriverAssignmentAccess({
          userId: req.userData.id,
          supplierId,
          orderId: req.params.id,
          permissions,
        })
        driverId = access?.driverId ?? null
      }
      const rawAssignmentId =
        typeof req.query.assignment_id === 'string' ? req.query.assignment_id : null
      const assignmentId =
        rawAssignmentId &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawAssignmentId)
          ? rawAssignmentId
          : null
      const detail = await getDriverDeliveryDetail(req.params.id, supplierId, {
        driverId,
        assignmentId,
      })
      res.json({ ok: true, data: detail, error: null, requestId: req.requestId })
    } catch (error) {
      next(error)
    }
  }
)
/** Proof keys are minted by the presign route as uploads/<user>/pod/<orderId>/...; bind them to this order. */
function assertProofKeyBelongsToOrder(fileKey, userId, orderId) {
  if (!String(fileKey).startsWith(`uploads/${userId}/pod/${orderId}/`)) {
    throw new ValidationError('Proof file does not belong to this order')
  }
}

router.post(
  '/:id/delivery-retry',
  ...supplierFulfillmentGate,
  requirePermission('FULFILLMENT_MANAGE'),
  async (req, res, next) => {
    try {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) throw new ForbiddenError('Supplier not found')
      const body = retryDeliverySchema.parse(req.body)
      const data = await retryFailedDelivery({
        orderId: req.params.id,
        supplierId,
        sourceDriverAssignmentId: body.source_driver_assignment_id,
        driverId: body.driver_id,
        warehouseId: body.warehouse_id,
        reason: body.reason,
        assignedByUserId: req.userData?.id,
      })
      res.status(201).json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (error) {
      next(error)
    }
  }
)
router.post(
  '/:id/assign-driver',
  ...supplierFulfillmentGate,
  requirePermission('FULFILLMENT_MANAGE'),
  async (req, res) => {
    try {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const body = assignSchema.parse(req.body)
      const assignment = await assignDriverToOrder({
        supplierId,
        orderId: req.params.id,
        driverId: body.driver_id,
        assignedByUserId: req.userData?.id,
        warehouseAssignmentId: body.warehouse_assignment_id || null,
        assignAllWarehouseLegs: Boolean(body.assign_all_warehouse_legs),
      })
      const payload = Array.isArray(assignment)
        ? { assignments: assignment, assignment: assignment[0] }
        : { assignment }
      res.status(201).json({
        ok: true,
        data: payload,
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      if (error instanceof ValidationError || error.name === 'ZodError') {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: 'VALIDATION_ERROR',
            message: error.message || 'Invalid request',
          },
          requestId: req.requestId,
        })
      }
      logger.error('Assign driver error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to assign driver' },
        requestId: req.requestId,
      })
    }
  }
)

router.patch(
  '/:id/delivery-status',
  ...supplierFulfillmentGate,
  requireAnyPermission('FULFILLMENT_MANAGE', 'DRIVER_DELIVERIES_MANAGE'),
  async (req, res) => {
    try {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const body = deliveryStatusSchema.parse(req.body)
      const perms = req.tenantContext?.permissions ?? []
      assertDriverStatusUpdate(body.status, perms)
      if (isDriverOnlyPermissions(perms)) {
        await assertDriverAssignmentAccess({
          userId: req.userData.id,
          supplierId,
          orderId: req.params.id,
          assignmentId: body.driver_assignment_id ?? null,
          permissions: perms,
        })
      }
      if (body.status === 'failed' && !body.failure_reason?.trim()) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: 'VALIDATION_ERROR',
            message: 'failure_reason is required when status is failed',
          },
          requestId: req.requestId,
        })
      }
      const assignment = await updateDeliveryStatus({
        supplierId,
        orderId: req.params.id,
        status: body.status,
        notes: body.notes,
        failureReason: body.failure_reason,
        userId: req.userData?.id,
        driverAssignmentId: body.driver_assignment_id ?? null,
        warehouseAssignmentId: body.warehouse_assignment_id ?? null,
      })
      const podFlags =
        body.status === 'delivered'
          ? await resolveDeliveryPodFlags({
              supplierId,
              orderId: req.params.id,
              deliveryStatus: body.status,
              driverAssignmentId: body.driver_assignment_id ?? assignment?.id ?? null,
            })
          : null
      res.json({
        ok: true,
        data: podFlags ? { assignment, ...podFlags } : { assignment },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      if (error instanceof ValidationError || error.name === 'ZodError') {
        // A ZodError's .message is a JSON dump of the issues; show the first issue instead.
        const issue = error.issues?.[0]
        const message =
          error.name === 'ZodError' && issue
            ? `${issue.path?.length ? `${issue.path.join('.')}: ` : ''}${issue.message}`
            : error.message || 'Invalid request'
        return res.status(400).json({
          ok: false,
          data: null,
          error: { name: 'VALIDATION_ERROR', message },
          requestId: req.requestId,
        })
      }
      if (error instanceof ForbiddenError) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: error.message || 'Forbidden' },
          requestId: req.requestId,
        })
      }
      if (error instanceof NotFoundError) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: { name: 'NOT_FOUND', message: error.message || 'Order not found' },
          requestId: req.requestId,
        })
      }
      logger.error('Update delivery status error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to update delivery status' },
        requestId: req.requestId,
      })
    }
  }
)

router.post(
  '/:id/reassign-driver',
  ...supplierFulfillmentGate,
  requirePermission('FULFILLMENT_MANAGE'),
  async (req, res) => {
    try {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const body = reassignSchema.parse(req.body)
      const assignment = await reassignDriver({
        supplierId,
        orderId: req.params.id,
        driverId: body.driver_id,
        reason: body.reason,
        assignedByUserId: req.userData?.id,
        driverAssignmentId: body.driver_assignment_id ?? null,
        warehouseAssignmentId: body.warehouse_assignment_id ?? null,
      })
      res.json({
        ok: true,
        data: { assignment },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      if (error instanceof ValidationError || error.name === 'ZodError') {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: 'VALIDATION_ERROR',
            message: error.message || 'Invalid request',
          },
          requestId: req.requestId,
        })
      }
      logger.error('Reassign driver error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to reassign driver' },
        requestId: req.requestId,
      })
    }
  }
)

router.post(
  '/:id/proof-of-delivery/presign',
  ...supplierFulfillmentGate,
  requireAnyPermission('FULFILLMENT_MANAGE', 'DRIVER_DELIVERIES_MANAGE'),
  async (req, res) => {
    try {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const perms = req.tenantContext?.permissions ?? []
      if (isDriverOnlyPermissions(perms)) {
        await assertDriverAssignmentAccess({
          userId: req.userData.id,
          supplierId,
          orderId: req.params.id,
          permissions: perms,
        })
      }
      const body = podPresignSchema.parse(req.body)
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
      if (!allowedTypes.includes(body.fileType)) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: { name: 'VALIDATION_ERROR', message: 'File type not allowed' },
          requestId: req.requestId,
        })
      }
      const sizeBytes = body.fileSize ? Number(body.fileSize) : 0
      const reservationBytes = resolveStorageReservationBytes(sizeBytes, MAX_UPLOAD_BYTES)
      if (sizeBytes > MAX_UPLOAD_BYTES) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: { name: 'VALIDATION_ERROR', message: 'File size too large (max 10MB)' },
          requestId: req.requestId,
        })
      }
      let safeFileName
      try {
        safeFileName = sanitizeUploadFileName(body.fileName)
        assertFileExtensionMatchesMime(safeFileName, body.fileType)
      } catch (err) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: { name: 'VALIDATION_ERROR', message: err?.message || 'Invalid file name' },
          requestId: req.requestId,
        })
      }
      const storageMeter = await meterStorageFromRequest(req, reservationBytes)
      if (!storageMeter.ok) {
        return res.status(storageMeter.status).json({
          ok: false,
          data: null,
          error: storageMeter.error,
          requestId: req.requestId,
        })
      }
      const fileKey = `uploads/${req.userData.id}/pod/${req.params.id}/${Date.now()}-${safeFileName}`
      const tenant = await getRequestTenant(req)
      const { presignedUrl, publicUrl } = await createPresignedUpload({
        fileKey,
        fileSize: reservationBytes,
        fileType: body.fileType,
        userId: req.userData.id,
        tenantId: tenant?.tenantId || supplierId,
        tenantType: tenant?.tenantType || 'SUPPLIER',
        useApiUpload: true,
      })
      res.json({
        ok: true,
        data: {
          presignedUrl,
          url: presignedUrl,
          publicUrl,
          fileKey,
          fileName: body.fileName,
          fileType: body.fileType,
          storageMetered: true,
        },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      if (error instanceof ValidationError || error.name === 'ZodError') {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: 'VALIDATION_ERROR',
            message: error.message || 'Invalid request',
          },
          requestId: req.requestId,
        })
      }
      logger.error('POD presign error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to generate upload URL' },
        requestId: req.requestId,
      })
    }
  }
)

router.post(
  '/:id/proof-of-delivery',
  ...supplierFulfillmentGate,
  requireAnyPermission('FULFILLMENT_MANAGE', 'DRIVER_DELIVERIES_MANAGE'),
  async (req, res) => {
    try {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const body = podSchema.parse(req.body)
      const perms = req.tenantContext?.permissions ?? []
      let driverAssignmentId = body.driver_assignment_id
      if (isDriverOnlyPermissions(perms)) {
        const access = await assertDriverAssignmentAccess({
          userId: req.userData.id,
          supplierId,
          orderId: req.params.id,
          assignmentId: body.driver_assignment_id ?? null,
          permissions: perms,
        })
        driverAssignmentId = access.assignment.id
      }
      const tenant = await getRequestTenant(req)
      for (const key of [body.file_key, body.signature_file_key].filter(Boolean)) {
        assertProofKeyBelongsToOrder(key, req.userData.id, req.params.id)
        await assertCleanUploadOwnership(key, {
          userId: req.userData.id,
          tenantId: tenant?.tenantId || supplierId,
          tenantType: tenant?.tenantType || 'SUPPLIER',
        })
      }
      const proof = await submitProofOfDelivery({
        orderId: req.params.id,
        supplierId,
        fileKey: body.file_key,
        signatureFileKey: body.signature_file_key,
        notes: body.notes,
        recipientName: body.recipient_name,
        driverAssignmentId,
        userId: req.userData?.id,
        latitude: body.latitude,
        longitude: body.longitude,
      })
      res.status(201).json({
        ok: true,
        data: { proof },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      if (
        error instanceof ValidationError ||
        error.name === 'ZodError' ||
        error.name === 'UPLOAD_NOT_CLEAN'
      ) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: 'VALIDATION_ERROR',
            message: error.issues?.[0]?.message || error.message || 'Invalid request',
          },
          requestId: req.requestId,
        })
      }
      if (error instanceof ForbiddenError) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: error.message },
          requestId: req.requestId,
        })
      }
      if (error instanceof NotFoundError) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: { name: 'NOT_FOUND', message: error.message },
          requestId: req.requestId,
        })
      }
      logger.error('Submit POD error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to submit proof of delivery' },
        requestId: req.requestId,
      })
    }
  }
)

router.post(
  '/:id/complete-delivery',
  ...supplierFulfillmentGate,
  requireAnyPermission('FULFILLMENT_MANAGE', 'DRIVER_DELIVERIES_MANAGE'),
  async (req, res) => {
    try {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) throw new ForbiddenError('Supplier not found')
      const body = completeDeliverySchema.parse(req.body)
      const perms = req.tenantContext?.permissions ?? []
      if (isDriverOnlyPermissions(perms)) {
        if (!body.driver_assignment_id) {
          throw new ValidationError(
            'driver_assignment_id is required to complete a driver delivery'
          )
        }
        await assertDriverAssignmentAccess({
          userId: req.userData.id,
          supplierId,
          orderId: req.params.id,
          assignmentId: body.driver_assignment_id,
          permissions: perms,
        })
      }
      const tenant = await getRequestTenant(req)
      for (const key of [body.file_key, body.signature_file_key].filter(Boolean)) {
        assertProofKeyBelongsToOrder(key, req.userData.id, req.params.id)
        await assertCleanUploadOwnership(key, {
          userId: req.userData.id,
          tenantId: tenant?.tenantId || supplierId,
          tenantType: tenant?.tenantType || 'SUPPLIER',
        })
      }
      const data = await completeDeliveryWithProof({
        orderId: req.params.id,
        supplierId,
        fileKey: body.file_key,
        signatureFileKey: body.signature_file_key,
        notes: body.notes,
        recipientName: body.recipient_name,
        driverAssignmentId: body.driver_assignment_id,
        warehouseAssignmentId: body.warehouse_assignment_id,
        userId: req.userData?.id,
        latitude: body.latitude,
        longitude: body.longitude,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (error) {
      const status =
        error instanceof ValidationError ||
        error.name === 'ZodError' ||
        error.name === 'UPLOAD_NOT_CLEAN'
          ? 400
          : error instanceof ForbiddenError
            ? 403
            : error instanceof NotFoundError
              ? 404
              : 500
      logger.error({
        event: 'delivery.completion.failed',
        requestId: req.requestId,
        orderId: req.params.id,
        error: error?.message || 'Unknown error',
      })
      res.status(status).json({
        ok: false,
        data: null,
        error: {
          name:
            status === 400
              ? 'VALIDATION_ERROR'
              : status === 403
                ? 'FORBIDDEN'
                : status === 404
                  ? 'NOT_FOUND'
                  : 'INTERNAL_ERROR',
          message: status === 500 ? 'Failed to complete delivery' : error.message,
        },
        requestId: req.requestId,
      })
    }
  }
)

router.get('/:id/proof-of-delivery', requireAuth, resolveTenantContext, async (req, res) => {
  try {
    const tenant = await getRequestTenant(req)
    let proofs = []
    if (tenant?.tenantType === 'SUPPLIER') {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const perms = req.tenantContext?.permissions ?? []
      const canView =
        rolesIncludeOwner(req.tenantContext?.roles) ||
        hasPermission(perms, P.FULFILLMENT_VIEW) ||
        hasPermission(perms, P.DRIVER_DELIVERIES_VIEW)
      if (!canView) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Permission denied' },
          requestId: req.requestId,
        })
      }
      const access = isDriverOnlyPermissions(perms)
        ? await assertDriverAssignmentAccess({
            userId: req.userData.id,
            supplierId,
            orderId: req.params.id,
            permissions: perms,
          })
        : null
      proofs = await listProofsOfDelivery(req.params.id, {
        supplierId,
        driverId: access?.driverId ?? null,
      })
    } else if (tenant?.tenantType === 'RESTAURANT') {
      const perms = req.tenantContext?.permissions ?? []
      if (
        !hasPermission(perms, P.ORDERS_VIEW) &&
        !hasPermission(perms, P.RECEIVING_VIEW) &&
        !rolesIncludeOwner(req.tenantContext?.roles)
      ) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Permission denied' },
          requestId: req.requestId,
        })
      }
      proofs = await listProofsOfDelivery(req.params.id, { restaurantId: tenant.tenantId })
    } else {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'Access denied' },
        requestId: req.requestId,
      })
    }
    res.json({
      ok: true,
      data: { proof: proofs[0] ?? null, proofs },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: error.message },
        requestId: req.requestId,
      })
    }
    logger.error('Get POD error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to get proof of delivery' },
      requestId: req.requestId,
    })
  }
})

router.post(
  '/:id/location',
  ...supplierFulfillmentGate,
  requireAnyPermission('FULFILLMENT_MANAGE', 'DRIVER_DELIVERIES_MANAGE'),
  async (req, res) => {
    try {
      if (!isGpsTrackingEnabled()) {
        return res.json({
          ok: true,
          data: { trackingEnabled: false, stored: false, reason: 'gps_disabled' },
          error: null,
          requestId: req.requestId,
        })
      }
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const body = locationSchema.parse(req.body)
      const perms = req.tenantContext?.permissions ?? []
      let driverId = null
      if (isDriverOnlyPermissions(perms)) {
        driverId = await requireLinkedDriver(req.userData.id, supplierId)
        await assertDriverAssignmentAccess({
          userId: req.userData.id,
          supplierId,
          orderId: req.params.id,
          permissions: perms,
        })
      } else if (
        hasPermission(perms, P.FULFILLMENT_MANAGE) ||
        rolesIncludeOwner(req.tenantContext?.roles)
      ) {
        const { getActiveDriverAssignment } = await import(
          '../services/driver-fulfillment.service.js'
        )
        const assignment = await getActiveDriverAssignment(req.params.id)
        driverId = assignment?.driver_id
        if (!driverId) {
          throw new ValidationError('No driver assigned to this order')
        }
      } else {
        throw new ForbiddenError('Not allowed to update location')
      }

      const result = await recordDriverLocation({
        supplierId,
        orderId: req.params.id,
        driverId,
        latitude: body.latitude,
        longitude: body.longitude,
        accuracyMeters: body.accuracyMeters,
        speedMps: body.speedMps,
        headingDegrees: body.headingDegrees,
        recordedAt: body.recordedAt,
        routeId: body.route_id,
        routeStopId: body.route_stop_id,
      })
      res.json({
        ok: true,
        data: result,
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      if (error instanceof ValidationError || error.name === 'ZodError') {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: 'VALIDATION_ERROR',
            message: error.message || 'Invalid request',
          },
          requestId: req.requestId,
        })
      }
      if (error instanceof ForbiddenError) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: error.message },
          requestId: req.requestId,
        })
      }
      if (error instanceof NotFoundError) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: { name: 'NOT_FOUND', message: error.message },
          requestId: req.requestId,
        })
      }
      logger.error('Record driver location error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to record location' },
        requestId: req.requestId,
      })
    }
  }
)

router.get('/:id/tracking', requireAuth, resolveTenantContext, async (req, res) => {
  try {
    const tenant = await getRequestTenant(req)
    const orderId = req.params.id
    let tracking = null

    if (tenant?.tenantType === 'RESTAURANT') {
      const perms = req.tenantContext?.permissions ?? []
      if (
        !hasPermission(perms, P.ORDERS_VIEW) &&
        !hasPermission(perms, P.RECEIVING_VIEW) &&
        !rolesIncludeOwner(req.tenantContext?.roles)
      ) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Missing permission to view tracking' },
          requestId: req.requestId,
        })
      }
      tracking = await getOrderTracking({
        orderId,
        restaurantId: tenant.tenantId,
      })
    } else if (tenant?.tenantType === 'SUPPLIER' || req.userData?.role === 'ADMIN') {
      const supplierId = await resolveSupplierId(req)
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const perms = req.tenantContext?.permissions ?? []
      if (isDriverOnlyPermissions(perms)) {
        await assertDriverAssignmentAccess({
          userId: req.userData.id,
          supplierId,
          orderId,
          permissions: perms,
        })
      } else if (
        !rolesIncludeOwner(req.tenantContext?.roles) &&
        !hasPermission(perms, P.FULFILLMENT_VIEW) &&
        !hasPermission(perms, P.DRIVER_DELIVERIES_VIEW) &&
        req.userData?.role !== 'ADMIN'
      ) {
        throw new ForbiddenError('Missing permission to view tracking')
      }
      tracking = await getOrderTracking({
        orderId,
        supplierId,
        exposeDriverPhone: hasPermission(perms, P.FULFILLMENT_MANAGE),
      })
    } else {
      throw new ForbiddenError('Not allowed to view tracking')
    }

    res.json({
      ok: true,
      data: tracking,
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: error.message },
        requestId: req.requestId,
      })
    }
    if (error instanceof NotFoundError) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: error.message },
        requestId: req.requestId,
      })
    }
    logger.error('Get order tracking error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to load tracking' },
      requestId: req.requestId,
    })
  }
})

router.post(
  '/:id/proof-of-delivery/confirm',
  requireAuth,
  resolveTenantContext,
  async (req, res) => {
    try {
      const tenant = await getRequestTenant(req)
      if (tenant?.tenantType !== 'RESTAURANT') {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Only restaurants can confirm receipt' },
          requestId: req.requestId,
        })
      }
      const perms = req.tenantContext?.permissions ?? []
      if (
        !hasPermission(perms, P.ORDERS_EDIT) &&
        !hasPermission(perms, P.ORDERS_MANAGE) &&
        !hasPermission(perms, P.RECEIVING_MANAGE) &&
        !rolesIncludeOwner(req.tenantContext?.roles)
      ) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Missing permission to confirm receipt' },
          requestId: req.requestId,
        })
      }
      const proof = await confirmProofOfDelivery(req.params.id, tenant.tenantId, req.userData?.id)
      res.json({
        ok: true,
        data: { proof },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      // No POD yet (or not this restaurant's order) is a 404, not a server fault.
      if (error instanceof NotFoundError) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: { name: 'NOT_FOUND', message: error.message },
          requestId: req.requestId,
        })
      }
      logger.error('Confirm POD error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to confirm proof of delivery' },
        requestId: req.requestId,
      })
    }
  }
)

export { router as ordersDriverRoutes }
