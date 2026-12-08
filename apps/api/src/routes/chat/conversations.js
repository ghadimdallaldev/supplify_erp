import express from 'express'
import {
  requireAuth,
  requireRole,
  getRequestTenant,
  resolveTenantContext,
  requirePermission,
  getRestaurantIdForRequest,
  getSupplierIdForRequest,
} from '../../lib/rbac.js'
import { chatSendGuard } from '../../lib/route-permissions.js'
import { query, withTransaction } from '../../lib/db.js'
import { logger } from '../../lib/logger.js'
import { ValidationError, NotFoundError, sendClientError } from '../../middlewares/errorHandler.js'
import {
  checkAndIncrementUsage,
  checkUsageWithWarning,
  getTenantSubscription,
  getRecommendedPlanNames,
  buildLimitExceededPayload,
} from '../../lib/subscription.js'
import { z } from 'zod'
import { notifyMessageReceived } from '../../services/notification.service.js'
import { assertChatAttachmentUrl } from '../../lib/sanitize-upload.js'
import { ChatReadOnlyError, canSendMessage } from '../../lib/chat-access.js'
import {
  OPEN_ORDER_STATUSES,
  RelationshipError,
  blockedExistsSql,
  followExistsSql,
  followRequired,
  getRelationship,
  lockRelationshipShared,
  resolveSupplierOrgId,
  restaurantNotAvailable,
} from '../../lib/relationship.js'
import { chatAttachmentPath } from './attachments.js'
import { assertCleanUploadOwnership } from '../../services/storage/upload-security.service.js'
import {
  getOrCreateConversation,
  userCanAccessConversation,
  chatFeatureGateUnlessAdmin,
  createConversationRestaurantSchema,
  createConversationSupplierSchema,
  sendMessageSchema,
  quickReplySchema,
} from './chat.helpers.js'

const router = express.Router()

router.use(
  requireAuth,
  resolveTenantContext,
  chatFeatureGateUnlessAdmin,
  requirePermission('CHAT_VIEW'),
  chatSendGuard
)

router.get('/conversations', async (req, res) => {
  try {
    const limit = Math.min(Math.max(parseInt(String(req.query.limit ?? '50'), 10) || 50, 1), 100)
    const offset = Math.max(parseInt(String(req.query.offset ?? '0'), 10) || 0, 0)

    let listQueryText
    let countQueryText
    let queryParams

    const tenant = await getRequestTenant(req)
    if (tenant?.tenantType === 'SUPPLIER') {
      listQueryText = `
        SELECT 
          c.*,
          COALESCE(cp.unread_count, 0) AS unread_count,
          cp.last_read_at,
          s.name as supplier_name,
          r.name as restaurant_name,
          r.contact_email as restaurant_email,
          COALESCE(cp.is_pinned, false) AS is_pinned,
          COALESCE(cp.is_archived, false) AS is_archived,
          COALESCE(r.name, s.name) as participant_name,
          lm.content as last_message_preview,
          (${followExistsSql('c.restaurant_id', 's')} AND NOT ${blockedExistsSql('c.restaurant_id', 's')}) AS can_send_general,
          ${blockedExistsSql('c.restaurant_id', 's')} AS is_closed_by_block,
          CASE WHEN ${blockedExistsSql('c.restaurant_id', 's')} THEN ARRAY[]::uuid[]
            ELSE ARRAY(
              SELECT o.id FROM customer_order o
              WHERE o.restaurant_id = c.restaurant_id
                AND o.status::text = ANY($4::text[])
                AND EXISTS (SELECT 1 FROM order_item oi WHERE oi.order_id = o.id AND oi.supplier_id = c.supplier_id)
              ORDER BY o.created_at DESC
              LIMIT 50
            )
          END AS open_order_ids
        FROM conversation c
        LEFT JOIN conversation_participant cp ON cp.conversation_id = c.id AND cp.participant_type = 'SUPPLIER'
        LEFT JOIN supplier s ON s.id = c.supplier_id
        LEFT JOIN restaurant r ON r.id = c.restaurant_id
        LEFT JOIN LATERAL (
          SELECT content FROM message WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1
        ) lm ON true
        WHERE c.supplier_id = $1
          AND COALESCE(c.is_admin_conversation, false) = false
          AND (cp.id IS NULL OR cp.is_archived = false)
          AND NOT ${blockedExistsSql('c.restaurant_id', 's')}
        ORDER BY COALESCE(cp.is_pinned, false) DESC, c.last_message_at DESC NULLS LAST, c.updated_at DESC
        LIMIT $2 OFFSET $3
      `
      countQueryText = `
        SELECT COUNT(*)::int AS total
        FROM conversation c
        LEFT JOIN conversation_participant cp ON cp.conversation_id = c.id AND cp.participant_type = 'SUPPLIER'
        LEFT JOIN supplier s ON s.id = c.supplier_id
        WHERE c.supplier_id = $1
          AND COALESCE(c.is_admin_conversation, false) = false
          AND (cp.id IS NULL OR cp.is_archived = false)
          AND NOT ${blockedExistsSql('c.restaurant_id', 's')}
      `
      queryParams = [tenant.tenantId, limit, offset, [...OPEN_ORDER_STATUSES]]
    } else if (tenant?.tenantType === 'RESTAURANT') {
      listQueryText = `
        SELECT 
          c.*,
          COALESCE(cp.unread_count, 0) AS unread_count,
          cp.last_read_at,
          s.name as supplier_name,
          s.contact_email as supplier_email,
          r.name as restaurant_name,
          COALESCE(cp.is_pinned, false) AS is_pinned,
          COALESCE(cp.is_archived, false) AS is_archived,
          COALESCE(s.name, r.name) as participant_name,
          lm.content as last_message_preview,
          (${followExistsSql('c.restaurant_id', 's')} AND NOT ${blockedExistsSql('c.restaurant_id', 's')}) AS can_send_general,
          ${blockedExistsSql('c.restaurant_id', 's')} AS is_closed_by_block,
          CASE WHEN ${blockedExistsSql('c.restaurant_id', 's')} THEN ARRAY[]::uuid[]
            ELSE ARRAY(
              SELECT o.id FROM customer_order o
              WHERE o.restaurant_id = c.restaurant_id
                AND o.status::text = ANY($4::text[])
                AND EXISTS (SELECT 1 FROM order_item oi WHERE oi.order_id = o.id AND oi.supplier_id = c.supplier_id)
              ORDER BY o.created_at DESC
              LIMIT 50
            )
          END AS open_order_ids
        FROM conversation c
        LEFT JOIN conversation_participant cp ON cp.conversation_id = c.id AND cp.participant_type = 'RESTAURANT'
        LEFT JOIN supplier s ON s.id = c.supplier_id
        LEFT JOIN restaurant r ON r.id = c.restaurant_id
        LEFT JOIN LATERAL (
          SELECT content FROM message WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1
        ) lm ON true
        WHERE c.restaurant_id = $1
          AND COALESCE(c.is_admin_conversation, false) = false
          AND (cp.id IS NULL OR cp.is_archived = false)
        ORDER BY COALESCE(cp.is_pinned, false) DESC, c.last_message_at DESC NULLS LAST, c.updated_at DESC
        LIMIT $2 OFFSET $3
      `
      countQueryText = `
        SELECT COUNT(*)::int AS total
        FROM conversation c
        LEFT JOIN conversation_participant cp ON cp.conversation_id = c.id AND cp.participant_type = 'RESTAURANT'
        WHERE c.restaurant_id = $1
          AND COALESCE(c.is_admin_conversation, false) = false
          AND (cp.id IS NULL OR cp.is_archived = false)
      `
      queryParams = [tenant.tenantId, limit, offset, [...OPEN_ORDER_STATUSES]]
    } else {
      return res.json({
        ok: true,
        data: {
          conversations: [],
          pagination: { total: 0, limit, offset },
        },
        error: null,
        requestId: req.requestId,
      })
    }

    const [{ rows }, { rows: countRows }] = await Promise.all([
      query(listQueryText, queryParams),
      query(countQueryText, [queryParams[0]]),
    ])

    res.json({
      ok: true,
      data: {
        conversations: rows,
        pagination: {
          total: parseInt(countRows[0]?.total ?? 0, 10),
          limit,
          offset,
        },
      },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error('List conversations error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to list conversations',
      },
      requestId: req.requestId,
    })
  }
})

router.delete('/conversations/:conversationId', requireAuth, async (req, res) => {
  try {
    const { conversationId } = req.params
    const role = req.userData.role

    if (!['SUPPLIER', 'RESTAURANT', 'ADMIN'].includes(role)) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: {
          name: 'FORBIDDEN',
          message: 'Only suppliers, restaurants, or admins can manage conversations',
        },
        requestId: req.requestId,
      })
    }

    const { rows: conversations } = await query(
      `
        SELECT id, supplier_id, restaurant_id
        FROM conversation
        WHERE id = $1
      `,
      [conversationId]
    )

    if (!conversations.length) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: 'Conversation not found' },
        requestId: req.requestId,
      })
    }

    const conversation = conversations[0]

    if (!(await userCanAccessConversation(req, conversation))) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: {
          name: 'FORBIDDEN',
          message: 'Conversation does not belong to this account',
        },
        requestId: req.requestId,
      })
    }

    const participantTypeFilter =
      role === 'SUPPLIER' ? 'SUPPLIER' : role === 'RESTAURANT' ? 'RESTAURANT' : null

    const updateParams = participantTypeFilter
      ? [conversationId, participantTypeFilter]
      : [conversationId]
    const updateQuery = `
      UPDATE conversation_participant
      SET is_archived = true,
          is_pinned = false,
          updated_at = now()
      WHERE conversation_id = $1
        ${participantTypeFilter ? 'AND participant_type = $2' : ''}
      RETURNING id
    `

    const { rowCount } = await query(updateQuery, updateParams)

    if (rowCount === 0) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: 'Conversation participant not found' },
        requestId: req.requestId,
      })
    }

    // Admins can optionally hard-delete the conversation (including messages) by passing ?hard=true
    if (role === 'ADMIN' && req.query.hard === 'true' && conversation.is_admin_conversation) {
      await query(`DELETE FROM conversation WHERE id = $1`, [conversationId])
    }

    res.json({ ok: true, data: { archived: true }, error: null, requestId: req.requestId })
  } catch (error) {
    logger.error('Delete conversation error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to delete conversation',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

// Get or create conversation
router.post(
  '/conversations',
  requireAuth,
  requireRole(['SUPPLIER', 'RESTAURANT']),
  async (req, res) => {
    try {
      if (req.userData.role === 'SUPPLIER') {
        const { restaurantId } = createConversationSupplierSchema.parse(req.body)
        const supplierId = await getSupplierIdForRequest(req)
        if (!supplierId) {
          return res.status(403).json({
            ok: false,
            data: null,
            error: {
              name: 'FORBIDDEN',
              message: 'Supplier not found',
            },
            requestId: req.requestId,
          })
        }

        // Unknown, blocked and never-followed restaurants get the same answer (no enumeration).
        const { rows: restaurants } = await query('SELECT id FROM restaurant WHERE id = $1', [
          restaurantId,
        ])
        if (restaurants.length === 0) return restaurantNotAvailable(res, req)
        const rel = await getRelationship(restaurantId, supplierId)
        if (rel.blocked) return restaurantNotAvailable(res, req)
        if (!rel.following) {
          const { rows: existing } = await query(
            'SELECT id FROM conversation WHERE supplier_id = $1 AND restaurant_id = $2',
            [supplierId, restaurantId]
          )
          if (!existing.length) return restaurantNotAvailable(res, req)
        }

        const conversation = await getOrCreateConversation(supplierId, restaurantId)

        res.status(201).json({
          ok: true,
          data: { conversation },
          error: null,
          requestId: req.requestId,
        })
        return
      }

      if (req.userData.role === 'RESTAURANT') {
        const { supplierId } = createConversationRestaurantSchema.parse(req.body)
        const restaurantId = await getRestaurantIdForRequest(req)
        if (!restaurantId) {
          return res.status(403).json({
            ok: false,
            data: null,
            error: {
              name: 'FORBIDDEN',
              message: 'Restaurant not found',
            },
            requestId: req.requestId,
          })
        }

        const { rows: suppliers } = await query('SELECT id, name FROM supplier WHERE id = $1', [
          supplierId,
        ])

        if (suppliers.length === 0) {
          return res.status(404).json({
            ok: false,
            data: null,
            error: {
              name: 'NOT_FOUND',
              message: 'Supplier not found',
            },
            requestId: req.requestId,
          })
        }

        // Starting a chat needs a follow; an existing conversation stays readable.
        const rel = await getRelationship(restaurantId, supplierId)
        if (rel.blocked || !rel.following) {
          const { rows: existing } = await query(
            'SELECT id FROM conversation WHERE supplier_id = $1 AND restaurant_id = $2',
            [supplierId, restaurantId]
          )
          if (!existing.length) return followRequired(res, req, [suppliers[0]])
        }

        const conversation = await getOrCreateConversation(supplierId, restaurantId)

        res.status(201).json({
          ok: true,
          data: { conversation },
          error: null,
          requestId: req.requestId,
        })
        return
      }

      res.status(403).json({
        ok: false,
        data: null,
        error: {
          name: 'NOT_SUPPORTED',
          message: 'Role not supported',
        },
        requestId: req.requestId,
      })
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: 'VALIDATION_ERROR',
            message: 'Invalid conversation data',
            details: error.issues,
          },
          requestId: req.requestId,
        })
      }

      logger.error('Create conversation error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to create conversation',
        },
        requestId: req.requestId,
      })
    }
  }
)

// Get conversation messages
router.get('/conversations/:conversationId/messages', requireAuth, async (req, res, next) => {
  try {
    const { conversationId } = req.params
    const limit = String(
      Math.min(Math.max(parseInt(String(req.query.limit ?? '50'), 10) || 50, 1), 100)
    )
    const offset = String(Math.max(parseInt(String(req.query.offset ?? '0'), 10) || 0, 0))

    // Verify conversation exists and current user is a participant (tenant scoping)
    const { rows: conversations } = await query(
      `
      SELECT id, supplier_id, restaurant_id FROM conversation WHERE id = $1
    `,
      [conversationId]
    )

    if (conversations.length === 0) {
      throw new NotFoundError('Conversation not found')
    }

    const conversation = conversations[0]

    if (!(await userCanAccessConversation(req, conversation))) {
      throw new NotFoundError('Conversation not found')
    }

    // Get messages with reply information
    const { rows: messages } = await query(
      `
      SELECT 
        m.*,
        s.name as supplier_name,
        r.name as restaurant_name,
        rm.content as reply_to_content,
        rm.sender_type as reply_to_sender_type,
        rs.name as reply_to_supplier_name,
        rr.name as reply_to_restaurant_name
      FROM message m
      LEFT JOIN supplier s ON s.id = m.sender_id AND m.sender_type = 'SUPPLIER'
      LEFT JOIN restaurant r ON r.id = m.sender_id AND m.sender_type = 'RESTAURANT'
      LEFT JOIN message rm ON rm.id = m.reply_to
      LEFT JOIN supplier rs ON rs.id = rm.sender_id AND rm.sender_type = 'SUPPLIER'
      LEFT JOIN restaurant rr ON rr.id = rm.sender_id AND rm.sender_type = 'RESTAURANT'
      WHERE m.conversation_id = $1
      ORDER BY m.created_at DESC
      LIMIT $2 OFFSET $3
    `,
      [conversationId, limit, offset]
    )

    // Get attachments for messages
    const messageIds = messages.map((m) => m.id)
    let attachments = []

    if (messageIds.length > 0) {
      const { rows: attRows } = await query(
        `
        SELECT id, message_id,
               file_type AS "fileType",
               file_name AS "fileName",
               file_size AS "fileSize",
               created_at AS "createdAt"
        FROM message_attachment
        WHERE message_id = ANY($1)
      `,
        [messageIds]
      )
      // Stored object URLs are never returned; the attachment endpoint re-checks access.
      attachments = attRows.map((att) => ({ ...att, fileUrl: chatAttachmentPath(att.id) }))
    }

    // Group attachments by message_id
    const attachmentsByMessage = {}
    attachments.forEach((att) => {
      if (!attachmentsByMessage[att.message_id]) {
        attachmentsByMessage[att.message_id] = []
      }
      attachmentsByMessage[att.message_id].push(att)
    })

    // Add attachments to messages
    const messagesWithAttachments = messages.map((msg) => ({
      ...msg,
      attachments: attachmentsByMessage[msg.id] || [],
    }))

    res.json({
      ok: true,
      data: { messages: messagesWithAttachments.reverse() }, // Return in chronological order
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof NotFoundError) {
      return next(error)
    }
    logger.error('Get messages error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to get messages',
      },
      requestId: req.requestId,
    })
  }
})

// Send a message
router.post(
  '/conversations/:conversationId/messages',
  requireAuth,
  requireRole(['SUPPLIER', 'RESTAURANT', 'ADMIN']),
  requirePermission('CHAT_SEND'),
  async (req, res) => {
    try {
      const messageData = sendMessageSchema.parse(req.body)

      const { conversationId } = req.params

      // Verify conversation and access
      const { rows: conversations } = await query(
        `
      SELECT * FROM conversation WHERE id = $1
    `,
        [conversationId]
      )

      if (conversations.length === 0) {
        throw new NotFoundError('Conversation not found')
      }

      const conversation = conversations[0]

      if (!(await userCanAccessConversation(req, conversation))) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Access denied',
          },
          requestId: req.requestId,
        })
      }

      // Relationship pre-check before a chat slot is reserved; re-checked under lock below.
      if (req.userData.role !== 'ADMIN' && !conversation.is_admin_conversation) {
        const access = await canSendMessage({
          conversation,
          orderId: messageData.orderId || null,
          actorRole: req.userData.role,
        })
        if (!access.allowed) throw new ChatReadOnlyError(access.openOrderIds)
      }

      // Check daily chat limit before sending message
      const tenant = await getRequestTenant(req)
      const tenantId = tenant?.tenantId
      const tenantType = tenant?.tenantType

      if (tenantId && tenantType) {
        const usageCheck = await checkUsageWithWarning(tenantId, tenantType, 'chats_per_day')
        if (usageCheck.isWarning) {
          req.chatWarning = true
          req.chatWarningPercent = usageCheck.usagePercent
        }
        // Atomic check and reserve one chat slot (avoids race conditions)
        const usageResult = await checkAndIncrementUsage(tenantId, tenantType, 'chats_per_day', 1)
        if (!usageResult.allowed) {
          const [subscription, recommendedPlans] = await Promise.all([
            getTenantSubscription(tenantId, tenantType),
            getRecommendedPlanNames(tenantType),
          ])
          const limitCheck = { current: usageResult.current, limit: usageResult.limit }
          const err = buildLimitExceededPayload(
            limitCheck,
            'chats_per_day',
            subscription?.plan_name || subscription?.plan_display_name,
            recommendedPlans,
            undefined,
            tenantType
          )
          err.name = 'CHAT_LIMIT_EXCEEDED'
          err.message = `Daily chat limit reached (${usageResult.current}/${usageResult.limit}). Upgrade your plan to send more chats.`
          return res.status(403).json({
            ok: false,
            data: null,
            error: err,
            requestId: req.requestId,
          })
        }
      }

      if (messageData.attachments?.length) {
        for (const attachment of messageData.attachments) {
          const fileKey = assertChatAttachmentUrl(attachment.fileUrl, req.userData.id)
          await assertCleanUploadOwnership(fileKey, {
            userId: req.userData.id,
            tenantId: tenantId || null,
            tenantType: tenantId ? tenantType : null,
          })
        }
      }

      const senderType = req.userData.role === 'ADMIN' ? 'ADMIN' : req.userData.role
      const senderId = req.userData.role === 'ADMIN' ? req.userData.id : tenantId
      if (!senderId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Access denied',
          },
          requestId: req.requestId,
        })
      }

      // Verify reply_to message exists and is in the same conversation (before transaction)
      if (messageData.replyTo) {
        const { rows: replyMessages } = await query(
          `
        SELECT id, conversation_id FROM message WHERE id = $1
      `,
          [messageData.replyTo]
        )

        if (replyMessages.length === 0) {
          return res.status(400).json({
            ok: false,
            data: null,
            error: {
              name: 'VALIDATION_ERROR',
              message: 'Reply to message not found',
            },
            requestId: req.requestId,
          })
        }

        if (replyMessages[0].conversation_id !== conversationId) {
          return res.status(400).json({
            ok: false,
            data: null,
            error: {
              name: 'VALIDATION_ERROR',
              message: 'Reply to message must be in the same conversation',
            },
            requestId: req.requestId,
          })
        }
      }

      const message = await withTransaction(async (client) => {
        // Shared relationship lock + re-check in the same transaction as the insert, so an
        // unfollow or block that commits first is seen (spec §11.2).
        if (!conversation.is_admin_conversation) {
          const orgId = await resolveSupplierOrgId(conversation.supplier_id, client)
          await lockRelationshipShared(client, conversation.restaurant_id, orgId)
          const access = await canSendMessage(
            {
              conversation,
              orderId: messageData.orderId || null,
              actorRole: req.userData.role,
            },
            client
          )
          if (!access.allowed) throw new ChatReadOnlyError(access.openOrderIds)
        }

        // Create message
        const { rows: messages } = await client.query(
          `
        INSERT INTO message (
          conversation_id, sender_type, sender_id, content, message_type, order_id, reply_to
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
      `,
          [
            conversationId,
            senderType,
            senderId,
            messageData.content,
            messageData.messageType,
            messageData.orderId || null,
            messageData.replyTo || null,
          ]
        )

        const message = messages[0]

        // Usage already reserved atomically in checkAndIncrementUsage above (no second increment)

        // Add attachments if any — batch insert avoids N+1 for multi-attachment messages
        if (messageData.attachments && messageData.attachments.length > 0) {
          const attVals = []
          const attParams = []
          let ap = 1
          for (const attachment of messageData.attachments) {
            attVals.push(`($${ap},$${ap + 1},$${ap + 2},$${ap + 3},$${ap + 4})`)
            attParams.push(
              message.id,
              attachment.fileUrl,
              attachment.fileType,
              attachment.fileName,
              attachment.fileSize || null
            )
            ap += 5
          }
          await client.query(
            `INSERT INTO message_attachment (message_id, file_url, file_type, file_name, file_size) VALUES ${attVals.join(', ')}`,
            attParams
          )
        }

        return message
      })

      notifyMessageReceived({
        conversationId,
        senderType: req.userData.role,
        messagePreview: messageData.content?.slice(0, 100) || '',
      }).catch((err) => logger.warn('Message received notification failed', { err: err.message }))

      // Fetch message with attachments
      const { rows: fullMessages } = await query(
        `
        SELECT 
          m.*,
          rm.content as reply_to_content,
          rm.sender_type as reply_to_sender_type,
          COALESCE(
            json_agg(
              json_build_object(
                'id', ma.id,
                'fileUrl', '/api/chat/attachments/' || ma.id::text,
                'fileType', ma.file_type,
                'fileName', ma.file_name,
                'fileSize', ma.file_size
              )
            ) FILTER (WHERE ma.id IS NOT NULL),
            '[]'::json
          ) as attachments
        FROM message m
        LEFT JOIN message rm ON rm.id = m.reply_to
        LEFT JOIN message_attachment ma ON ma.message_id = m.id
        WHERE m.id = $1
        GROUP BY m.id, rm.content, rm.sender_type
      `,
        [message.id]
      )

      logger.info('Message sent', {
        messageId: message.id,
        conversationId,
        actor: req.userData.id,
      })

      // Notify all clients in the conversation so they refetch messages (ensures persistence is visible)
      try {
        const { getIO, emitAuthorizedRoom } = await import('../../lib/socket.js')
        const io = getIO()
        if (io) {
          await emitAuthorizedRoom(`conversation_${conversationId}`, 'new_message', {
            conversationId,
            messageId: message.id,
            senderId: senderId,
            senderType,
            content: messageData.content,
            timestamp: new Date().toISOString(),
          })
        }
      } catch (socketError) {
        logger.warn('Failed to emit new_message after send:', socketError)
      }

      // Include warning in response if applicable
      const responseData = { message: fullMessages[0] }
      if (req.chatWarning) {
        responseData.warning = {
          message: `You've used ${req.chatWarningPercent.toFixed(0)}% of your daily chat limit. Consider upgrading your plan.`,
          usagePercent: req.chatWarningPercent,
        }
      }

      res.status(201).json({
        ok: true,
        data: responseData,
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
            message: 'Invalid message data',
            details: error.issues,
          },
          requestId: req.requestId,
        })
      }
      if (error instanceof ValidationError || error?.name === 'UPLOAD_NOT_CLEAN') {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: error.name || 'VALIDATION_ERROR',
            message: error.message || 'Invalid attachment',
          },
          requestId: req.requestId,
        })
      }

      if (error instanceof RelationshipError) {
        return res.status(error.statusCode).json({
          ok: false,
          data: null,
          error: { name: error.code, message: error.message, details: error.details },
          requestId: req.requestId,
        })
      }

      logger.error('Send message error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to send message',
        },
        requestId: req.requestId,
      })
    }
  }
)

// Mark conversation as read
router.patch('/conversations/:conversationId/read', requireAuth, async (req, res) => {
  try {
    const { conversationId } = req.params
    const { rows: conversations } = await query(
      'SELECT id, supplier_id, restaurant_id FROM conversation WHERE id = $1',
      [conversationId]
    )
    if (!conversations.length || !(await userCanAccessConversation(req, conversations[0]))) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: 'Conversation not found' },
        requestId: req.requestId,
      })
    }

    // Reset unread count
    const participantType = req.userData.role === 'SUPPLIER' ? 'SUPPLIER' : 'RESTAURANT'

    // Mark all unread messages in this conversation as read for the current participant
    const { rows: updatedMessages } = await query(
      `
      UPDATE message
      SET is_read = true,
          read_at = now(),
          updated_at = now()
      WHERE conversation_id = $1
        AND sender_type != $2
        AND is_read = false
      RETURNING id
    `,
      [conversationId, participantType]
    )

    await query(
      `
      UPDATE conversation_participant
      SET unread_count = 0,
          last_read_at = now(),
          updated_at = now()
      WHERE conversation_id = $1 AND participant_type = $2
    `,
      [conversationId, participantType]
    )

    // Emit socket event for real-time read receipt updates
    try {
      const { getIO, emitAuthorizedRoom } = await import('../../lib/socket.js')
      const io = getIO()
      if (io && updatedMessages.length > 0) {
        await emitAuthorizedRoom(`conversation_${conversationId}`, 'messages_read_update', {
          conversationId,
          messageIds: updatedMessages.map((m) => m.id),
          timestamp: new Date().toISOString(),
        })
      }
    } catch (socketError) {
      logger.warn('Failed to emit read receipt updates:', socketError)
    }

    res.json({
      ok: true,
      data: { message: 'Conversation marked as read' },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error('Mark as read error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to mark as read',
      },
      requestId: req.requestId,
    })
  }
})

// Mark message as read
router.patch('/messages/:messageId/read', requireAuth, async (req, res) => {
  try {
    const { messageId } = req.params

    // Verify message exists and get conversation
    const { rows: messages } = await query(
      `
      SELECT * FROM message WHERE id = $1
    `,
      [messageId]
    )

    if (messages.length === 0) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: {
          name: 'NOT_FOUND',
          message: 'Message not found',
        },
        requestId: req.requestId,
      })
    }

    const message = messages[0]
    const { rows: conversations } = await query(
      'SELECT id, supplier_id, restaurant_id FROM conversation WHERE id = $1',
      [message.conversation_id]
    )
    if (!conversations.length || !(await userCanAccessConversation(req, conversations[0]))) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: 'Message not found' },
        requestId: req.requestId,
      })
    }

    // Only mark as read if the current user is the receiver (not the sender)
    const participantType = req.userData.role === 'SUPPLIER' ? 'SUPPLIER' : 'RESTAURANT'
    if (message.sender_type === participantType) {
      // User is the sender, can't mark their own message as read
      return res.json({
        ok: true,
        data: { message: 'Message already read' },
        error: null,
        requestId: req.requestId,
      })
    }

    // Mark message as read and keep participant unread_count in sync
    const { rows: marked } = await query(
      `
      UPDATE message
      SET is_read = true,
          read_at = now(),
          updated_at = now()
      WHERE id = $1 AND is_read = false
      RETURNING id
    `,
      [messageId]
    )

    if (marked.length > 0) {
      await query(
        `
        UPDATE conversation_participant
        SET unread_count = GREATEST(unread_count - 1, 0),
            last_read_at = now(),
            updated_at = now()
        WHERE conversation_id = $1 AND participant_type = $2
      `,
        [message.conversation_id, participantType]
      )
    }

    // Emit socket event for real-time read receipt update
    try {
      const { getIO, emitAuthorizedRoom } = await import('../../lib/socket.js')
      const io = getIO()
      if (io) {
        await emitAuthorizedRoom(`conversation_${message.conversation_id}`, 'message_read_update', {
          conversationId: message.conversation_id,
          messageId: messageId,
          timestamp: new Date().toISOString(),
        })
      }
    } catch (socketError) {
      logger.warn('Failed to emit read receipt update:', socketError)
    }

    res.json({
      ok: true,
      data: { message: 'Message marked as read' },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error('Mark message as read error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to mark message as read',
      },
      requestId: req.requestId,
    })
  }
})

// Quick reply templates (for suppliers)
router.get('/quick-replies', requireAuth, requireRole(['SUPPLIER']), async (req, res) => {
  try {
    const supplierId = await getSupplierIdForRequest(req)

    if (!supplierId) {
      return res.json({
        ok: true,
        data: { templates: [] },
        error: null,
        requestId: req.requestId,
      })
    }

    const { rows } = await query(
      `
      SELECT * FROM quick_reply_template
      WHERE supplier_id = $1 AND is_active = true
      ORDER BY usage_count DESC, title ASC
    `,
      [supplierId]
    )

    res.json({
      ok: true,
      data: { templates: rows },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error('Get quick replies error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to get quick replies',
      },
      requestId: req.requestId,
    })
  }
})

// Create quick reply template
router.post('/quick-replies', requireAuth, requireRole(['SUPPLIER']), async (req, res) => {
  try {
    const templateData = quickReplySchema.parse(req.body)

    const supplierId = await getSupplierIdForRequest(req)
    if (!supplierId) {
      throw new ValidationError('Supplier not found')
    }

    const { rows } = await query(
      `
      INSERT INTO quick_reply_template (supplier_id, title, content, category)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `,
      [supplierId, templateData.title, templateData.content, templateData.category || null]
    )

    res.status(201).json({
      ok: true,
      data: { template: rows[0] },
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
          message: 'Invalid template data',
          details: error.issues,
        },
        requestId: req.requestId,
      })
    }

    logger.error('Create quick reply error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to create quick reply',
      },
      requestId: req.requestId,
    })
  }
})

export default router
