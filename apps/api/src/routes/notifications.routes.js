import express from 'express'
import { requireAuth, resolveTenantContext, requirePermission } from '../lib/rbac.js'
import { notificationsMutationGuard } from '../lib/route-permissions.js'
import { getEntitlements } from '../lib/subscription.js'
import { query } from '../lib/db.js'
import { logger } from '../lib/logger.js'
import { config } from '../config/env.js'
import {
  ForbiddenError,
  NotFoundError,
  ValidationError,
  sendClientError,
} from '../middlewares/errorHandler.js'
import { z } from 'zod'
import {
  ensureNotificationPreferences,
  invalidateNotificationPreferencesCache,
  invalidateUserNotificationsListCache,
  getUserNotifications,
  getUserPreferences,
  getUnreadNotificationCount,
  sendNotification,
} from '../services/notification.service.js'
import { getTenantWebhook, upsertTenantWebhook } from '../services/notification/webhook.js'
import { isPrivateHostname } from '../lib/ssrf-guard.js'
import {
  getScopedUserNotifications,
  notificationAccessScope,
} from '../services/notification/scoped-notifications.js'
import { tenantFeatureGate } from '../lib/tenant-feature-gate.js'

const router = express.Router()

const tenantMutationGuard = [resolveTenantContext, notificationsMutationGuard]

router.use(requireAuth, resolveTenantContext, tenantFeatureGate('notification_center'))

// Validation schemas
const updatePreferencesSchema = z.object({
  // Channels
  emailEnabled: z.boolean().optional(),
  smsEnabled: z.boolean().optional(),
  whatsappEnabled: z.boolean().optional(),
  pushEnabled: z.boolean().optional(),
  inAppEnabled: z.boolean().optional(),

  // Notification types
  notifyOrderNew: z.boolean().optional(),
  notifyOrderAcknowledged: z.boolean().optional(),
  notifyOrderProcessing: z.boolean().optional(),
  notifyOrderShipped: z.boolean().optional(),
  notifyOrderDelivered: z.boolean().optional(),
  notifyOrderCancelled: z.boolean().optional(),
  notifyMessageReceived: z.boolean().optional(),
  notifyInvoiceIssued: z.boolean().optional(),
  notifyInvoiceOverdue: z.boolean().optional(),
  notifyPaymentReceived: z.boolean().optional(),
  notifyLowStock: z.boolean().optional(),
  notifyOutOfStock: z.boolean().optional(),
  notifySystemUpdates: z.boolean().optional(),
  notifyBilling: z.boolean().optional(),
  notifyPromotions: z.boolean().optional(),
  notifyReservationCreated: z.boolean().optional(),
  notifyReservationWaitlist: z.boolean().optional(),
  notifyStaffPto: z.boolean().optional(),
  notifyStaffSwap: z.boolean().optional(),
  notifyStaffClock: z.boolean().optional(),
  notifyStaffAnnouncement: z.boolean().optional(),
  notifyStaffDocument: z.boolean().optional(),
  notifyScheduledOrder: z.boolean().optional(),
  notifyReorderCadence: z.boolean().optional(),
})

// Get user's notifications
router.get('/', async (req, res) => {
  try {
    const userId = req.userData.id
    const userType = req.userData.role
    const { limit = '50', offset = '0', unreadOnly = 'false' } = req.query

    const parsedLimit = Number.parseInt(limit, 10)
    const parsedOffset = Number.parseInt(offset, 10)
    const options = {
      limit: Number.isFinite(parsedLimit) ? Math.min(Math.max(parsedLimit, 1), 200) : 50,
      offset: Number.isFinite(parsedOffset) ? Math.max(parsedOffset, 0) : 0,
      unreadOnly: unreadOnly === 'true',
    }
    const result = ['SUPPLIER', 'RESTAURANT'].includes(userType)
      ? await getScopedUserNotifications(userId, userType, req.tenantContext, options)
      : await getUserNotifications(userId, userType, options)

    res.json({
      ok: true,
      data: result,
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error({
      message: 'Get notifications error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to get notifications',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

// Lightweight unread count for badge polling
router.get('/unread-count', async (req, res) => {
  try {
    const userId = req.userData.id
    const userType = req.userData.role

    const result = ['SUPPLIER', 'RESTAURANT'].includes(userType)
      ? await getScopedUserNotifications(userId, userType, req.tenantContext, { limit: 0 })
      : await getUnreadNotificationCount(userId, userType)

    res.json({
      ok: true,
      data: result,
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error({
      message: 'Get unread notification count error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to get unread notification count',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

// Get notification preferences
router.get('/preferences', async (req, res) => {
  try {
    const userId = req.userData.id
    const userType = req.userData.role

    const prefs = await getUserPreferences(userId, userType)

    res.json({
      ok: true,
      data: { preferences: prefs },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error({
      message: 'Get preferences error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to get preferences',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

// Update notification preferences
router.patch('/preferences', ...tenantMutationGuard, async (req, res) => {
  try {
    const userId = req.userData.id
    const userType = req.userData.role
    const updateData = updatePreferencesSchema.parse(req.body)

    await ensureNotificationPreferences(userId, userType)

    // Build update query dynamically
    const updateFields = []
    const updateValues = []
    let paramIndex = 1

    Object.entries(updateData).forEach(([key, value]) => {
      // Convert camelCase to snake_case for database
      const dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase()
      updateFields.push(`${dbKey} = $${paramIndex++}`)
      updateValues.push(value)
    })

    if (updateFields.length === 0) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: 'No fields to update' },
        requestId: req.requestId,
      })
    }

    updateFields.push('updated_at = now()')
    updateValues.push(userId, userType)

    const { rowCount } = await query(
      `
      UPDATE notification_preferences
      SET ${updateFields.join(', ')}
      WHERE user_id = $${paramIndex} AND user_type = $${paramIndex + 1}
      RETURNING *
    `,
      updateValues
    )

    if (rowCount === 0) {
      throw new NotFoundError('Notification preferences not found')
    }

    await invalidateNotificationPreferencesCache(userId, userType)
    const prefs = await getUserPreferences(userId, userType)

    res.json({
      ok: true,
      data: { preferences: prefs },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: {
          name: 'VALIDATION_ERROR',
          message: 'Invalid preferences data',
          details: error.issues,
        },
        requestId: req.requestId,
      })
    }

    logger.error({
      message: 'Update preferences error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to update preferences',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

const webhookSchema = z.object({
  url: z
    .string()
    .url()
    .refine((u) => u.startsWith('https://'), 'Webhook URL must use https')
    .refine((u) => {
      // Reject loopback/RFC1918/link-local targets up front (SSRF). Delivery
      // re-checks this and refuses redirects, since DNS can change after save.
      try {
        return !isPrivateHostname(new URL(u).hostname)
      } catch {
        return false
      }
    }, 'Webhook URL must not point to a private or local address'),
  enabled: z.boolean().optional(),
  secret: z.string().max(200).optional(),
})

async function resolveWebhookAccess(req) {
  const tenantId = req.tenantContext?.tenantId
  const tenantType = req.tenantContext?.tenantType
  if (!tenantId || !tenantType) return { allowed: false, tenantId: null, tenantType: null }
  let allowed = false
  try {
    const entitlements = await getEntitlements(tenantId, tenantType)
    allowed = entitlements?.features?.notifications === 'email_whatsapp_webhook'
  } catch (error) {
    logger.warn('Failed to resolve webhook entitlements', { error: error.message })
  }
  return { allowed, tenantId, tenantType }
}

// Get outbound notification webhook config (Scale tier)
router.get(
  '/webhook',
  resolveTenantContext,
  requirePermission('SETTINGS_VIEW'),
  async (req, res, next) => {
    try {
      const { allowed, tenantId, tenantType } = await resolveWebhookAccess(req)
      const webhook = allowed ? await getTenantWebhook(tenantId, tenantType) : null
      res.json({
        ok: true,
        data: {
          allowed,
          webhook: webhook
            ? { url: webhook.url, enabled: webhook.enabled, hasSecret: Boolean(webhook.secret) }
            : null,
        },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      next(error)
    }
  }
)

// Create/update outbound notification webhook config (Scale tier)
router.put('/webhook', ...tenantMutationGuard, async (req, res, next) => {
  try {
    const { allowed, tenantId, tenantType } = await resolveWebhookAccess(req)
    if (!tenantId || !tenantType) {
      throw new ValidationError('Tenant context required')
    }
    if (!allowed) {
      throw new ForbiddenError('Notification webhooks require a Scale plan')
    }
    const body = webhookSchema.parse(req.body ?? {})
    const saved = await upsertTenantWebhook(tenantId, tenantType, {
      url: body.url,
      enabled: body.enabled ?? true,
      secret: body.secret,
    })
    res.json({
      ok: true,
      data: {
        webhook: {
          url: saved.url,
          enabled: saved.enabled,
          hasSecret: Boolean(saved.has_secret),
        },
      },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    next(error)
  }
})

// Mark notification as read
router.post('/:id/read', async (req, res) => {
  try {
    const { id } = req.params
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: 'Notification not found' },
        requestId: req.requestId,
      })
    }
    const userId = req.userData.id
    const userType = req.userData.role

    const scope = ['SUPPLIER', 'RESTAURANT'].includes(userType)
      ? notificationAccessScope(userId, userType, req.tenantContext)
      : null
    const marked = scope
      ? await query(
          `UPDATE notification_log SET is_read = TRUE, read_at = now()
      WHERE ${scope.clause} AND id = $6 RETURNING id`,
          [...scope.params, id]
        )
      : await query(
          `
      UPDATE notification_log
      SET is_read = true, read_at = now()
      WHERE id = $1 AND user_id = $2 AND user_type = $3
    `,
          [id, userId, userType]
        )

    if (scope && !marked.rowCount)
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: 'Notification not found in this workspace' },
        requestId: req.requestId,
      })

    await invalidateUserNotificationsListCache(userId, userType)

    res.json({
      ok: true,
      data: { id },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error({
      message: 'Mark read error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to mark notification as read',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

// Mark all notifications as read
router.post('/read-all', async (req, res) => {
  try {
    const userId = req.userData.id
    const userType = req.userData.role

    const scope = ['SUPPLIER', 'RESTAURANT'].includes(userType)
      ? notificationAccessScope(userId, userType, req.tenantContext)
      : null
    const { rowCount } = scope
      ? await query(
          `UPDATE notification_log SET is_read = TRUE, read_at = now()
      WHERE ${scope.clause} AND is_read = FALSE`,
          scope.params
        )
      : await query(
          `
      UPDATE notification_log
      SET is_read = true, read_at = now()
      WHERE user_id = $1 AND user_type = $2 AND is_read = false
    `,
          [userId, userType]
        )

    await invalidateUserNotificationsListCache(userId, req.userData.role)

    res.json({
      ok: true,
      data: { markedRead: rowCount },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error({
      message: 'Mark all read error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to mark all as read',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

// Test notification endpoint (dev/debug only)
router.post('/test', ...tenantMutationGuard, async (req, res) => {
  if (!config.ENABLE_DEBUG_ROUTES) {
    return res.status(404).json({ ok: false, error: { name: 'NOT_FOUND', message: 'Not found' } })
  }
  try {
    const {
      title,
      message,
      notificationType = 'TEST',
      notificationCategory = 'test',
      emailTo,
    } = req.body

    if (emailTo) {
      const { sendTemplateEmail } = await import('../services/email/email.service.js')
      const emailResult = await sendTemplateEmail({
        to: emailTo,
        template: 'auth.test',
        subject: title || 'Supplify email test',
        data: { message: message || 'Test email from Supplify' },
        eventType: 'test',
        eventKey: `test:${emailTo}:${Date.now()}`,
        skipDedup: true,
      })
      return res.json({
        ok: true,
        data: { emailResult },
        error: null,
        requestId: req.requestId,
      })
    }

    const notification = await sendNotification({
      userId: req.userData.id,
      userType: req.userData.role,
      notificationType,
      notificationCategory,
      title: title || 'Supplify test notification',
      message: message || 'This is a test notification from Supplify.',
      metadata: { test: true },
    })

    res.json({
      ok: true,
      data: { notification },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error({
      message: 'Test notification error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to send test notification',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

export { router as notificationsRoutes }
