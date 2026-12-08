import express from 'express'
import { assertRequesterCanGrantRole, userIsOwnerInOrganization } from '../lib/rbac-guards.js'
import { getPermissionsForUser, hasPermission } from '../lib/permissions.js'
import { query as dbQuery } from '../lib/db.js'
import { sendClientError } from '../middlewares/errorHandler.js'

const INVITE_PERMISSIONS = ['STAFF_MANAGE', 'STAFF_INVITE', 'SETTINGS_MANAGE']

/**
 * The org comes from the caller's active branch, so check the target branch separately:
 * returns the caller's permissions there, or null when they may not manage its invitations.
 */
async function branchInvitePermissions(req, supplierId) {
  if (req.userData.role === 'ADMIN') return { admin: true, permissions: [] }
  if (await userIsOwnerInOrganization(req.userData.id, req.orgContext.organizationId, 'SUPPLIER')) {
    return { admin: true, permissions: [] }
  }
  const permissions =
    supplierId === req.tenantContext?.tenantId
      ? req.tenantContext?.permissions || []
      : await getPermissionsForUser(req.userData.id, supplierId, 'SUPPLIER')
  return INVITE_PERMISSIONS.some((key) => hasPermission(permissions, key))
    ? { admin: false, permissions }
    : null
}

async function invitationSupplierId(invitationId, organizationId) {
  const { rows } = await dbQuery(
    `SELECT supplier_id FROM branch_invitations WHERE id = $1 AND organization_id = $2`,
    [invitationId, organizationId]
  )
  return rows[0]?.supplier_id ?? null
}

function invitationNotFound(res, req) {
  return res.status(404).json({
    ok: false,
    data: null,
    error: { name: 'NOT_FOUND', message: 'Invitation not found' },
    requestId: req.requestId,
  })
}
import { tenantFeatureGate } from '../lib/tenant-feature-gate.js'
import {
  requireAuth,
  requireRole,
  resolveTenantContext,
  resolveAdminContext,
  requireAnyPermission,
} from '../lib/rbac.js'
import { getEffectiveTenant } from '../lib/impersonation.js'
import { query } from '../lib/db.js'
import { logger } from '../lib/logger.js'
import {
  assertSupplierInOrg,
  createBranchInvitation,
  listBranchInvitations,
  regenerateBranchInvitation,
  revokeBranchInvitation,
  validateBranchRoleForSupplier,
} from '../lib/branch-invitations.js'
import { ensureTenantSystemRoles } from '../lib/tenant-roles.js'
import { ensureSupplierOrganizationLinked } from '../lib/supplier-org.js'

const router = express.Router()

// Team/staff invitations (including Driver) must work on single-branch plans.
// `multi_branch` only gates branch creation / org switcher — not inviting teammates.

async function resolveOrgContextFromTenant(req, res, next) {
  try {
    if (req.userData?.role === 'ADMIN') {
      const requestedOrgId =
        (typeof req.query.organization_id === 'string' && req.query.organization_id.trim()) ||
        (typeof req.body?.organization_id === 'string' && req.body.organization_id.trim()) ||
        null
      const effectiveTenant = getEffectiveTenant(req)
      let organizationId = null
      if (requestedOrgId && !effectiveTenant) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Impersonate a tenant to access this organization' },
          requestId: req.requestId,
        })
      }
      if (effectiveTenant?.tenantType === 'SUPPLIER' && effectiveTenant.tenantId) {
        const { rows } = await query(`SELECT organization_id FROM supplier WHERE id = $1`, [
          effectiveTenant.tenantId,
        ])
        organizationId = rows[0]?.organization_id || null
      }
      if (requestedOrgId && effectiveTenant && organizationId !== requestedOrgId) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: { name: 'BAD_REQUEST', message: 'Tenant context required' },
          requestId: req.requestId,
        })
      }
      if (!organizationId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Organization context required' },
          requestId: req.requestId,
        })
      }
      const { rows } = await query(
        `SELECT id FROM supplier WHERE organization_id = $1 AND is_main_branch = true LIMIT 1`,
        [organizationId]
      )
      req.orgContext = {
        organizationId,
        primarySupplierId: rows[0]?.id || null,
      }
      return next()
    }

    const tenantId = req.tenantContext?.tenantId
    if (!tenantId) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'Supplier context required' },
        requestId: req.requestId,
      })
    }

    let { rows } = await query(`SELECT organization_id, name, slug FROM supplier WHERE id = $1`, [
      tenantId,
    ])
    let organizationId = rows[0]?.organization_id
    if (!organizationId) {
      const linked = await ensureSupplierOrganizationLinked(tenantId)
      organizationId = linked.organizationId
      ;({ rows } = await query(`SELECT organization_id FROM supplier WHERE id = $1`, [tenantId]))
      organizationId = rows[0]?.organization_id || organizationId
    }
    if (!organizationId) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: {
          name: 'FORBIDDEN',
          message: 'Organization context required for branch invitations',
        },
        requestId: req.requestId,
      })
    }

    const { rows: mainRows } = await query(
      `SELECT id FROM supplier WHERE organization_id = $1 AND is_main_branch = true LIMIT 1`,
      [organizationId]
    )

    req.orgContext = {
      organizationId,
      primarySupplierId: mainRows[0]?.id || tenantId,
    }
    next()
  } catch (error) {
    logger.error('resolveOrgContextFromTenant error:', error)
    next(error)
  }
}

router.use(
  requireAuth,
  requireRole(['SUPPLIER', 'ADMIN']),
  resolveTenantContext,
  resolveAdminContext,
  tenantFeatureGate('team_invitations'),
  requireAnyPermission('STAFF_MANAGE', 'STAFF_INVITE', 'SETTINGS_MANAGE'),
  resolveOrgContextFromTenant
)

router.post('/', async (req, res) => {
  try {
    const {
      supplier_id: supplierId,
      invited_name: invitedName,
      invited_email: invitedEmail,
      role_id: roleId,
    } = req.body

    if (!supplierId || !roleId) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: 'supplier_id and role_id are required' },
        requestId: req.requestId,
      })
    }

    if (!invitedEmail || !String(invitedEmail).trim()) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: 'invited_email is required' },
        requestId: req.requestId,
      })
    }

    const inOrg = await assertSupplierInOrg(supplierId, req.orgContext.organizationId)
    if (!inOrg) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: 'Branch does not belong to this organization' },
        requestId: req.requestId,
      })
    }

    const validRole = await validateBranchRoleForSupplier(roleId, supplierId)
    if (!validRole) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: 'Invalid branch role' },
        requestId: req.requestId,
      })
    }

    const access = await branchInvitePermissions(req, supplierId)
    if (!access) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'You cannot invite people to this branch' },
        requestId: req.requestId,
      })
    }
    await assertRequesterCanGrantRole({
      requesterPermissions: access.permissions,
      requesterIsPlatformAdmin: access.admin,
      roleId,
    })

    const result = await createBranchInvitation({
      supplierId,
      organizationId: req.orgContext.organizationId,
      invitedBy: req.userData.id,
      invitedName,
      invitedEmail,
      roleId,
    })

    res.status(201).json({
      ok: true,
      data: {
        invitation_id: result.invitation.id,
        invite_url: result.invite_url,
        expires_at: result.expires_at,
      },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error('POST /api/org/invitations error:', error)
    const isSeat = error.code === 'USER_LIMIT_REACHED'
    const isWorkspace =
      error.name === 'WORKSPACE_MEMBERSHIP_CONFLICT' || error.name === 'ConflictError'
    const status = error.status || error.statusCode || (isSeat ? 403 : isWorkspace ? 409 : 500)
    res.status(status).json({
      ok: false,
      data: null,
      error: {
        name: isSeat
          ? 'USER_LIMIT_REACHED'
          : isWorkspace
            ? 'WORKSPACE_MEMBERSHIP_CONFLICT'
            : 'INTERNAL_ERROR',
        message: error.message || 'Failed to create invitation',
        details: error.limitCheck || undefined,
      },
      requestId: req.requestId,
    })
  }
})

router.get('/roles', async (req, res) => {
  try {
    const supplierId = req.query.supplier_id
    if (!supplierId) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: 'supplier_id is required' },
        requestId: req.requestId,
      })
    }
    const inOrg = await assertSupplierInOrg(supplierId, req.orgContext.organizationId)
    if (!inOrg) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: 'Invalid branch' },
        requestId: req.requestId,
      })
    }
    await ensureTenantSystemRoles(supplierId, 'SUPPLIER')
    const { rows } = await query(
      `
      SELECT id, name, description
      FROM tenant_roles
      WHERE tenant_id = $1 AND tenant_type = 'SUPPLIER' AND is_system = true
        AND name != 'Owner'
      ORDER BY name ASC
      `,
      [supplierId]
    )
    res.json({ ok: true, data: { roles: rows }, error: null, requestId: req.requestId })
  } catch (error) {
    logger.error('GET /api/org/invitations/roles error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to list roles' },
      requestId: req.requestId,
    })
  }
})

router.get('/', async (req, res) => {
  try {
    if (!req.orgContext?.organizationId) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: {
          name: 'BAD_REQUEST',
          message: 'Organization context required for branch invitations',
        },
        requestId: req.requestId,
      })
    }
    const supplierId = req.query.supplier_id || null
    const invitations = await listBranchInvitations(req.orgContext.organizationId, {
      supplierId,
    })
    res.json({
      ok: true,
      data: { invitations },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error('GET /api/org/invitations error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to list invitations' },
      requestId: req.requestId,
    })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const targetSupplierId = await invitationSupplierId(
      req.params.id,
      req.orgContext.organizationId
    )
    if (!targetSupplierId || !(await branchInvitePermissions(req, targetSupplierId))) {
      return invitationNotFound(res, req)
    }
    const revoked = await revokeBranchInvitation(req.params.id, req.orgContext.organizationId)
    if (!revoked) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: 'Pending invitation not found' },
        requestId: req.requestId,
      })
    }
    res.json({ ok: true, data: { revoked: true }, error: null, requestId: req.requestId })
  } catch (error) {
    logger.error('DELETE /api/org/invitations error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to revoke invitation' },
      requestId: req.requestId,
    })
  }
})

router.post('/:id/regenerate', async (req, res) => {
  try {
    const targetSupplierId = await invitationSupplierId(
      req.params.id,
      req.orgContext.organizationId
    )
    if (!targetSupplierId || !(await branchInvitePermissions(req, targetSupplierId))) {
      return invitationNotFound(res, req)
    }
    const result = await regenerateBranchInvitation(req.params.id, req.orgContext.organizationId)
    if (!result) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: 'Invitation not found or cannot be regenerated' },
        requestId: req.requestId,
      })
    }
    res.json({
      ok: true,
      data: {
        invitation_id: result.invitation.id,
        invite_url: result.invite_url,
        expires_at: result.expires_at,
      },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error('POST /api/org/invitations regenerate error:', error)
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to regenerate invitation' },
      requestId: req.requestId,
    })
  }
})

export default router
