/**
 * RBAC safety guards: last owner, permission subset, self-escalation, immutable Owner role.
 */
import { query } from './db.js'
import { ForbiddenError, NotFoundError, ValidationError } from '../middlewares/errorHandler.js'
import { MAIN_ADMIN_ROLE_NAME } from './workspace-membership.js'
import {
  getAllPermissionsForTenantType,
  isOwnerRoleName,
  userHasOwnerRole,
} from './tenant-roles.js'
import { getPermissionsForUser, hasPermission } from './permissions.js'

export async function getRolePermissionSet(roleId, client = null) {
  const db = client ? (sql, params) => client.query(sql, params) : query
  const { rows: roleRows } = await db(`SELECT name, tenant_type FROM tenant_roles WHERE id = $1`, [
    roleId,
  ])
  if (!roleRows[0]) return new Set()
  if (roleRows[0].name === MAIN_ADMIN_ROLE_NAME) {
    return new Set(getAllPermissionsForTenantType(roleRows[0].tenant_type))
  }
  const { rows } = await db(`SELECT permission FROM tenant_role_permissions WHERE role_id = $1`, [
    roleId,
  ])
  return new Set(rows.map((r) => r.permission))
}

function forbidden(message) {
  return Object.assign(new ForbiddenError(message), { status: 403, statusCode: 403 })
}

/** Invitations must not hand out more access than the inviter holds. */
export async function assertRequesterCanGrantRole({
  requesterPermissions,
  requesterIsPlatformAdmin = false,
  roleId,
  client = null,
}) {
  if (requesterIsPlatformAdmin) return
  const rolePerms = await getRolePermissionSet(roleId, client)
  if (!isPermissionSubset(requesterPermissions, rolePerms)) {
    throw forbidden('You cannot invite someone to a role with permissions you do not have')
  }
}

/** Org-level user changes only apply to people who already belong to the organization. */
export async function assertUserInOrganization(
  userId,
  organizationId,
  workspaceType,
  client = null
) {
  const db = client ? (sql, params) => client.query(sql, params) : query
  const tenantTable = workspaceType === 'SUPPLIER' ? 'supplier' : 'restaurant'
  const { rows } = await db(
    `
    SELECT 1 FROM user_workspace_membership
    WHERE user_id = $1 AND organization_id = $2 AND workspace_type = $3 AND status = 'active'
    UNION ALL
    SELECT 1 FROM tenant_user_roles tur
    JOIN ${tenantTable} t ON t.id = tur.tenant_id
    WHERE tur.user_id = $1 AND tur.tenant_type = $3 AND t.organization_id = $2
    LIMIT 1
    `,
    [userId, organizationId, workspaceType]
  )
  if (!rows.length) {
    throw Object.assign(new NotFoundError('User is not a member of this organization'), {
      status: 404,
      code: 'NOT_FOUND',
    })
  }
}

export function isPermissionSubset(actorPermissions, targetPermissions) {
  const actor = new Set(actorPermissions || [])
  for (const p of targetPermissions) {
    if (!actor.has(p) && !actorHasManageWildcard(actor, p)) {
      return false
    }
  }
  return true
}

function actorHasManageWildcard(actor, permissionKey) {
  const base = String(permissionKey).replace(
    /_VIEW$|_CREATE$|_EDIT$|_SEND$|_IMPORT$|_MANAGE$|_COSTS$/,
    ''
  )
  // RECIPES_VIEW_COSTS → RECIPES_MANAGE
  const manageKey = permissionKey.endsWith('_COSTS')
    ? `${String(permissionKey).replace(/_VIEW_COSTS$/, '')}_MANAGE`
    : `${base}_MANAGE`
  return actor.has(manageKey) || actor.has(`${base}_MANAGE`)
}

export async function countOwnersInOrganization(organizationId, workspaceType, client = null) {
  if (!organizationId) return 0
  const db = client ? (sql, params) => client.query(sql, params) : query
  const tenantTable = workspaceType === 'SUPPLIER' ? 'supplier' : 'restaurant'
  const { rows } = await db(
    `
    SELECT COUNT(DISTINCT tur.user_id)::int AS count
    FROM tenant_user_roles tur
    JOIN tenant_roles tr ON tr.id = tur.role_id AND tr.tenant_id = tur.tenant_id AND tr.tenant_type = tur.tenant_type AND tr.name = $3 AND tr.is_system = TRUE
    JOIN ${tenantTable} t ON t.id = tur.tenant_id AND tur.tenant_type = $2
    WHERE t.organization_id = $1
    `,
    [organizationId, workspaceType, MAIN_ADMIN_ROLE_NAME]
  )
  return rows[0]?.count ?? 0
}

export async function userIsOwnerInOrganization(
  userId,
  organizationId,
  workspaceType,
  client = null
) {
  if (!organizationId) return false
  const db = client ? (sql, params) => client.query(sql, params) : query
  const tenantTable = workspaceType === 'SUPPLIER' ? 'supplier' : 'restaurant'
  const { rows } = await db(
    `
    SELECT 1
    FROM tenant_user_roles tur
    JOIN tenant_roles tr ON tr.id = tur.role_id AND tr.tenant_id = tur.tenant_id AND tr.tenant_type = tur.tenant_type AND tr.name = $3 AND tr.is_system = TRUE
    JOIN ${tenantTable} t ON t.id = tur.tenant_id AND tur.tenant_type = $2
    WHERE t.organization_id = $1 AND tur.user_id = $4
    LIMIT 1
    `,
    [organizationId, workspaceType, MAIN_ADMIN_ROLE_NAME, userId]
  )
  return rows.length > 0
}

export async function assertNotLastOwnerRemoval({
  targetUserId,
  newRoleId,
  organizationId,
  workspaceType,
  tenantId,
  client = null,
}) {
  const db = client ? (sql, params) => client.query(sql, params) : query

  const { rows: newRoleRows } = await db(`SELECT name FROM tenant_roles WHERE id = $1`, [newRoleId])
  const newRoleName = newRoleRows[0]?.name

  const { rows: currentRows } = await db(
    `
    SELECT tr.name
    FROM tenant_user_roles tur
    JOIN tenant_roles tr ON tr.id = tur.role_id AND tr.tenant_id = tur.tenant_id AND tr.tenant_type = tur.tenant_type
    WHERE tur.user_id = $1 AND tur.tenant_id = $2 AND tur.tenant_type = $3
    `,
    [targetUserId, tenantId, workspaceType]
  )
  const wasOwner = currentRows[0]?.name === MAIN_ADMIN_ROLE_NAME
  const willBeOwner = newRoleName === MAIN_ADMIN_ROLE_NAME

  if (!wasOwner || willBeOwner) return

  const ownerCount = organizationId
    ? await countOwnersInOrganization(organizationId, workspaceType, client)
    : Number(
        (
          await db(
            `SELECT COUNT(DISTINCT ur.user_id)::int AS count FROM tenant_user_roles ur
        JOIN tenant_roles r ON r.id = ur.role_id AND r.name = 'Owner' AND r.is_system = TRUE
        WHERE ur.tenant_id = $1 AND ur.tenant_type = $2`,
            [tenantId, workspaceType]
          )
        ).rows[0]?.count ?? 0
      )
  if (ownerCount <= 1) {
    throw new ValidationError(
      'Cannot remove or downgrade the last Owner. Assign another Owner first.'
    )
  }
}

/**
 * A tenant may only change roles for users who already belong to it (existing role row or an
 * active workspace membership created by invitation acceptance). Without this, any staff member
 * with STAFF_INVITE could enrol an arbitrary user UUID (other tenants, consumers, admins) into
 * their workspace. contact_email is deliberately not accepted: it is editable tenant data.
 * Throws NotFoundError (404) so the endpoint does not reveal whether the UUID exists elsewhere.
 */
export async function assertTargetUserBelongsToTenant({
  targetUserId,
  tenantId,
  tenantType,
  client = null,
}) {
  const db = client ? (sql, params) => client.query(sql, params) : query
  const { rows } = await db(
    `
    SELECT 1 WHERE EXISTS (
      SELECT 1 FROM user_role WHERE user_id = $1 AND tenant_id = $2 AND tenant_type = $3
    ) OR EXISTS (
      SELECT 1 FROM tenant_user_roles WHERE user_id = $1 AND tenant_id = $2 AND tenant_type = $3
    ) OR EXISTS (
      SELECT 1 FROM user_workspace_membership
      WHERE user_id = $1 AND home_tenant_id = $2 AND workspace_type = $3 AND status = 'active'
    )
    `,
    [targetUserId, tenantId, tenantType]
  )
  if (!rows.length) throw new NotFoundError('User not found in this workspace')
}

export async function assertCanAssignRole({
  requesterId,
  requesterIsPlatformAdmin,
  requesterPermissions,
  targetUserId,
  roleId,
  tenantId,
  tenantType,
  organizationId,
  client = null,
}) {
  const db = client ? (sql, params) => client.query(sql, params) : query
  const { rows: roleRows } = await db(
    `SELECT id, name, tenant_id, tenant_type, is_system FROM tenant_roles WHERE id = $1`,
    [roleId]
  )
  if (!roleRows[0]) throw new ValidationError('Role not found')
  const role = roleRows[0]

  if (role.tenant_id !== tenantId || role.tenant_type !== tenantType) {
    throw new ValidationError('Role does not belong to this tenant')
  }

  if (isOwnerRoleName(role.name)) {
    if (!requesterIsPlatformAdmin) {
      const requesterIsTenantOwner = await userHasOwnerRole(
        requesterId,
        tenantId,
        tenantType,
        client
      )
      const requesterIsOrgOwner = organizationId
        ? await userIsOwnerInOrganization(requesterId, organizationId, tenantType, client)
        : false
      if (!requesterIsTenantOwner && !requesterIsOrgOwner) {
        throw new ForbiddenError('Only an Owner can assign the Owner role')
      }
    }
    return role
  }

  if (!requesterIsPlatformAdmin) {
    const rolePerms = await getRolePermissionSet(roleId, client)
    if (!isPermissionSubset(requesterPermissions, rolePerms)) {
      throw new ForbiddenError('You cannot assign a role with permissions you do not have')
    }
  }

  // Only an Owner may change an Owner's role.
  if (targetUserId !== requesterId && !requesterIsPlatformAdmin) {
    const targetIsOwner = await userHasOwnerRole(targetUserId, tenantId, tenantType, client)
    if (targetIsOwner) {
      const requesterIsOwner =
        (await userHasOwnerRole(requesterId, tenantId, tenantType, client)) ||
        (organizationId
          ? await userIsOwnerInOrganization(requesterId, organizationId, tenantType, client)
          : false)
      if (!requesterIsOwner) {
        throw new ForbiddenError("Only an Owner can change another Owner's role")
      }
    }
  }

  if (targetUserId === requesterId && !requesterIsPlatformAdmin) {
    const { rows: current } = await db(
      `
      SELECT tr.name, tur.role_id
      FROM tenant_user_roles tur
      JOIN tenant_roles tr ON tr.id = tur.role_id AND tr.tenant_id = tur.tenant_id AND tr.tenant_type = tur.tenant_type
      WHERE tur.user_id = $1 AND tur.tenant_id = $2 AND tur.tenant_type = $3
      `,
      [targetUserId, tenantId, tenantType]
    )
    const currentName = current[0]?.name
    if (currentName === MAIN_ADMIN_ROLE_NAME) {
      throw new ForbiddenError('Owners cannot change their own role')
    }
    if (role.name === MAIN_ADMIN_ROLE_NAME) {
      throw new ForbiddenError('You cannot assign yourself the Owner role')
    }
    if (current[0]?.role_id) {
      const currentPerms = await getRolePermissionSet(current[0].role_id, client)
      const newPerms = await getRolePermissionSet(roleId, client)
      if (!isPermissionSubset([...currentPerms], newPerms)) {
        throw new ForbiddenError('You cannot change your own role to gain more access')
      }
    }
  }

  await assertNotLastOwnerRemoval({
    targetUserId,
    newRoleId: roleId,
    organizationId,
    workspaceType: tenantType,
    tenantId,
    client,
  })

  return role
}

export function assertCanGrantPermissions(
  requesterPermissions,
  permissionsToGrant,
  requesterIsPlatformAdmin
) {
  if (requesterIsPlatformAdmin) return
  if (!isPermissionSubset(requesterPermissions, permissionsToGrant)) {
    throw new ForbiddenError('You cannot grant permissions you do not have')
  }
}

export async function requireTenantPermission(userId, tenantId, tenantType, permissionKey) {
  const permissions = await getPermissionsForUser(userId, tenantId, tenantType)
  if (!hasPermission(permissions, permissionKey)) {
    throw new ForbiddenError(`Missing permission: ${permissionKey}`)
  }
}

export async function requireSupplierPermission(userId, supplierId, permissionKey) {
  return requireTenantPermission(userId, supplierId, 'SUPPLIER', permissionKey)
}

export async function requireRestaurantPermission(userId, restaurantId, permissionKey) {
  return requireTenantPermission(userId, restaurantId, 'RESTAURANT', permissionKey)
}
