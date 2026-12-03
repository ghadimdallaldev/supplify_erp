/**
 * Supplier organization layer: org roles, branch access, and branch lifecycle.
 */
import { query, withTransaction } from './db.js'
import { lockOrgBranchCapacity } from './org-branch-capacity.js'
import { orgRolePermissionsUnchanged, replaceOrgRolePermissions } from './org-role-permissions.js'
import { logger } from './logger.js'
import { emitRelationshipChanged, rekeyRelationshipsToOrg } from './relationship.js'
import {
  ensureTenantSystemRoles,
  assignOwnerRoleForUser,
  getOwnerRoleId,
  getAllPermissionsForTenantType,
} from './tenant-roles.js'
import { slugifyName } from './register-account.js'
import { createOrgCoveredBranchSubscription } from './billing/subscription-activation.js'
import { SUPPLIER_VIEWER } from './role-matrix.js'

export const ORG_SYSTEM_ROLES = [
  {
    name: 'Org Owner',
    description: 'Full access to all branches; can create and deactivate branches',
    branchScope: 'all',
    permissions: 'ALL',
  },
  {
    name: 'Org Manager',
    description: 'View and manage all branches; cannot create branches or change billing',
    branchScope: 'all',
    permissions: [
      'ORDERS_VIEW',
      'ORDERS_EDIT',
      'ORDERS_MANAGE',
      'CATALOG_VIEW',
      'CATALOG_EDIT',
      'INVOICES_VIEW',
      'INVENTORY_VIEW',
      'INVENTORY_MANAGE',
      'WAREHOUSES_VIEW',
      'STAFF_VIEW',
      'STAFF_MANAGE',
      'SETTINGS_VIEW',
      'SETTINGS_EDIT',
      'CHAT_VIEW',
      'CHAT_SEND',
      'FULFILLMENT_VIEW',
      'FULFILLMENT_MANAGE',
      'FULFILLMENT_TRANSFER',
    ],
  },
  {
    name: 'Org Viewer',
    description: 'Read-only across all branches — workspace data visible, no mutations',
    branchScope: 'all',
    permissions: [...SUPPLIER_VIEWER],
  },
  {
    name: 'Regional Manager',
    description: 'Full access to assigned branches only',
    branchScope: 'assigned',
    permissions: [
      'ORDERS_VIEW',
      'ORDERS_EDIT',
      'ORDERS_MANAGE',
      'CATALOG_VIEW',
      'CATALOG_EDIT',
      'CATALOG_MANAGE',
      'INVOICES_VIEW',
      'INVENTORY_VIEW',
      'INVENTORY_MANAGE',
      'WAREHOUSES_VIEW',
      'WAREHOUSES_MANAGE',
      'STAFF_VIEW',
      'STAFF_MANAGE',
      'SETTINGS_VIEW',
      'SETTINGS_EDIT',
      'CHAT_VIEW',
      'CHAT_SEND',
      'FULFILLMENT_VIEW',
      'FULFILLMENT_MANAGE',
      'FULFILLMENT_TRANSFER',
    ],
  },
]

/** Per-branch order stats (orders are customer_order + order_item by supplier_id). */
const BRANCH_ORDER_STATS_SELECT = `
  (SELECT COUNT(DISTINCT oi.order_id)::int
   FROM order_item oi
   WHERE oi.supplier_id = s.id) AS order_count,
  (SELECT MAX(co.placed_at)
   FROM order_item oi
   JOIN customer_order co ON co.id = oi.order_id
   WHERE oi.supplier_id = s.id) AS last_order_at`

function resolveOrgRolePermissions(roleDef) {
  if (roleDef.permissions === 'ALL') return getAllPermissionsForTenantType('SUPPLIER')
  return roleDef.permissions
}

export async function ensureOrgSystemRoles(organizationId, client = null) {
  if (!organizationId) return
  const db = client ? (sql, params) => client.query(sql, params) : query

  for (const def of ORG_SYSTEM_ROLES) {
    const { rows: existing } = await db(
      `SELECT id FROM org_roles
       WHERE organization_id = $1 AND name = $2 AND is_system = true`,
      [organizationId, def.name]
    )
    let roleId = existing[0]?.id
    if (!roleId) {
      const { rows: inserted } = await db(
        `INSERT INTO org_roles (organization_id, name, description, is_system)
         VALUES ($1, $2, $3, true)
         RETURNING id`,
        [organizationId, def.name, def.description]
      )
      roleId = inserted[0].id
    }
    const perms = resolveOrgRolePermissions(def)
    const permArgs = {
      permissionsTable: 'org_role_permissions',
      roleId,
      permissions: perms,
      branchScope: def.branchScope,
    }
    if (!(await orgRolePermissionsUnchanged(db, permArgs))) {
      await replaceOrgRolePermissions(db, permArgs)
    }
  }
}

export async function getOrgRoleIdByName(organizationId, roleName, client = null) {
  const db = client ? (sql, params) => client.query(sql, params) : query
  const { rows } = await db(
    `SELECT id FROM org_roles WHERE organization_id = $1 AND name = $2 LIMIT 1`,
    [organizationId, roleName]
  )
  return rows[0]?.id || null
}

export async function createSupplierOrganization({ name, slug = null }) {
  const orgSlug =
    slug ||
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 200)
  const { rows } = await query(
    `INSERT INTO supplier_organizations (name, slug)
     VALUES ($1, $2)
     ON CONFLICT (slug) DO NOTHING
     RETURNING *`,
    [name, orgSlug]
  )
  if (rows.length) {
    await ensureOrgSystemRoles(rows[0].id)
    return rows[0]
  }
  const { rows: existing } = await query(`SELECT * FROM supplier_organizations WHERE slug = $1`, [
    orgSlug,
  ])
  if (existing.length) {
    await ensureOrgSystemRoles(existing[0].id)
    return existing[0]
  }
  throw new Error('Could not create supplier organization')
}

/**
 * Ensure a supplier row has an organization_id (create + link if missing).
 * Used by team invites so single-branch / backfill-lag accounts can still invite drivers.
 */
export async function ensureSupplierOrganizationLinked(supplierId) {
  if (!supplierId) {
    throw new Error('supplierId is required')
  }
  const { rows } = await query(
    `SELECT id, name, slug, organization_id, is_main_branch FROM supplier WHERE id = $1`,
    [supplierId]
  )
  const supplier = rows[0]
  if (!supplier) {
    throw new Error('Supplier not found')
  }
  if (supplier.organization_id) {
    return { organizationId: supplier.organization_id, created: false }
  }

  const org = await createSupplierOrganization({
    name: supplier.name || 'Supplier',
    slug: supplier.slug ? `${supplier.slug}-org` : null,
  })
  const linked = await linkSupplierToOrganization(supplierId, org.id, {
    isMain: supplier.is_main_branch !== false,
  })
  if (!linked.ok) {
    const { rows: again } = await query(`SELECT organization_id FROM supplier WHERE id = $1`, [
      supplierId,
    ])
    if (again[0]?.organization_id) {
      return { organizationId: again[0].organization_id, created: false }
    }
    throw new Error('Failed to link supplier to organization')
  }
  await ensureOrgSystemRoles(org.id)
  return { organizationId: org.id, created: true }
}

export async function getUserOrgMembership(userId) {
  const { rows } = await query(
    `
    SELECT our.*, orgr.name AS role_name, orgr.is_system,
           so.id AS organization_id, so.name AS organization_name, so.slug AS organization_slug
    FROM org_user_roles our
    JOIN org_roles orgr ON orgr.id = our.role_id AND orgr.organization_id = our.organization_id
    JOIN supplier_organizations so ON so.id = our.organization_id
    WHERE our.user_id = $1
    LIMIT 1
  `,
    [userId]
  )
  return rows[0] || null
}

export async function getOrgRolePermissions(userId, organizationId, supplierId) {
  const { rows } = await query(
    `
    SELECT orp.permission, orp.branch_scope, orgr.name AS role_name
    FROM org_user_roles our
    JOIN org_roles orgr ON orgr.id = our.role_id AND orgr.organization_id = our.organization_id
    JOIN org_role_permissions orp ON orp.role_id = orgr.id
    WHERE our.user_id = $1 AND our.organization_id = $2
      AND ($3::uuid IS NULL OR EXISTS (SELECT 1 FROM supplier t WHERE t.id = $3 AND t.organization_id = $2))
  `,
    [userId, organizationId, supplierId ?? null]
  )
  if (!rows.length) return []

  let assigned = false
  if (supplierId && rows.some((row) => row.branch_scope === 'assigned')) {
    const { rows: access } = await query(
      `SELECT 1 FROM org_user_branch_access a
      JOIN supplier t ON t.id = a.supplier_id AND t.organization_id = a.organization_id
      WHERE a.user_id = $1 AND a.supplier_id = $2 AND a.organization_id = $3`,
      [userId, supplierId, organizationId]
    )
    assigned = access.length > 0
  }
  return [
    ...new Set(
      rows
        .filter(
          (row) => row.branch_scope === 'all' || (row.branch_scope === 'assigned' && assigned)
        )
        .map((row) => row.permission)
    ),
  ]
}

export async function userHasOrgBranchAccess(userId, supplierId, organizationId) {
  const membership = await getUserOrgMembership(userId)
  if (!membership || membership.organization_id !== organizationId) return false

  const { rows: tenantRows } = await query(
    `SELECT 1 FROM supplier WHERE id = $1 AND organization_id = $2`,
    [supplierId, organizationId]
  )
  if (!tenantRows.length) return false

  const { rows: roleRows } = await query(
    `
    SELECT orp.branch_scope, orgr.name
    FROM org_user_roles our
    JOIN org_roles orgr ON orgr.id = our.role_id AND orgr.organization_id = our.organization_id
    JOIN org_role_permissions orp ON orp.role_id = orgr.id
    WHERE our.user_id = $1 AND our.organization_id = $2
  `,
    [userId, organizationId]
  )
  if (!roleRows.length) return false

  if (roleRows.some((row) => row.branch_scope === 'all')) {
    return true
  }

  const { rows: assigned } = await query(
    `SELECT 1 FROM org_user_branch_access
     WHERE user_id = $1 AND supplier_id = $2 AND organization_id = $3`,
    [userId, supplierId, organizationId]
  )
  return assigned.length > 0
}

export async function listOrgBranches(organizationId) {
  const { rows } = await query(
    `
    SELECT s.id, s.name, s.slug, s.branch_code, s.is_main_branch, s.is_branch_active,
           s.phone, s.address_json, s.contact_email,
           (SELECT COUNT(*)::int FROM app_user u
            JOIN tenant_user_roles tur ON tur.user_id = u.id AND tur.tenant_id = s.id AND tur.tenant_type = 'SUPPLIER'
           ) AS staff_count,
           ${BRANCH_ORDER_STATS_SELECT}
    FROM supplier s
    WHERE s.organization_id = $1
    ORDER BY s.is_main_branch DESC, s.name ASC
  `,
    [organizationId]
  )
  return rows
}

export async function listOrgBranchesForUser(userId, organizationId) {
  const membership = await getUserOrgMembership(userId)
  if (!membership || membership.organization_id !== organizationId) return []

  const { rows: scopes } = await query(
    `SELECT orp.branch_scope
    FROM org_user_roles our
    JOIN org_roles orgr ON orgr.id = our.role_id AND orgr.organization_id = our.organization_id
    JOIN org_role_permissions orp ON orp.role_id = orgr.id
    WHERE our.user_id = $1 AND our.organization_id = $2`,
    [userId, organizationId]
  )
  if (!scopes.length) return []
  const isAllScope = scopes.some((row) => row.branch_scope === 'all')

  if (isAllScope) {
    const { rows } = await query(
      `
      SELECT s.id, s.name, s.slug, s.branch_code, s.is_main_branch, s.is_branch_active,
             s.phone, s.address_json, s.contact_email,
             (SELECT COUNT(*)::int FROM app_user u
              JOIN tenant_user_roles tur ON tur.user_id = u.id AND tur.tenant_id = s.id AND tur.tenant_type = 'SUPPLIER'
             ) AS staff_count,
             ${BRANCH_ORDER_STATS_SELECT}
      FROM supplier s
      WHERE s.organization_id = $1
      ORDER BY s.is_main_branch DESC, s.name ASC
    `,
      [organizationId]
    )
    return rows
  }

  const { rows } = await query(
    `
    SELECT s.id, s.name, s.slug, s.branch_code, s.is_main_branch, s.is_branch_active,
           s.phone, s.address_json, s.contact_email,
           (SELECT COUNT(*)::int FROM tenant_user_roles tur WHERE tur.tenant_id = s.id AND tur.tenant_type = 'SUPPLIER') AS staff_count,
           ${BRANCH_ORDER_STATS_SELECT}
    FROM supplier s
    JOIN org_user_branch_access ouba ON ouba.supplier_id = s.id AND ouba.organization_id = s.organization_id AND ouba.user_id = $1
    WHERE s.organization_id = $2 AND s.is_branch_active = true
    ORDER BY s.name ASC
  `,
    [userId, organizationId]
  )
  return rows
}

export async function assignOrgUserRole({
  userId,
  organizationId,
  roleName,
  assignedBy = null,
  client = null,
}) {
  await ensureOrgSystemRoles(organizationId, client)
  const roleId = await getOrgRoleIdByName(organizationId, roleName, client)
  if (!roleId) throw new Error(`Org role not found: ${roleName}`)

  const db = client ? (sql, params) => client.query(sql, params) : query
  await db(
    `
    INSERT INTO org_user_roles (user_id, organization_id, role_id, assigned_by)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (user_id, organization_id)
    DO UPDATE SET role_id = EXCLUDED.role_id, assigned_by = EXCLUDED.assigned_by, assigned_at = NOW()
  `,
    [userId, organizationId, roleId, assignedBy]
  )

  if (!client) {
    await invalidateOrgPermissionCaches(userId, organizationId)
  }
}

/**
 * Backfill org membership for branch staff invited before org access was granted on accept.
 */
export async function ensureOrgAccessForBranchStaff(userId, supplierId) {
  if (!userId || !supplierId) return false

  const { rows: branchRows } = await query(
    `SELECT organization_id FROM supplier WHERE id = $1 AND organization_id IS NOT NULL`,
    [supplierId]
  )
  const organizationId = branchRows[0]?.organization_id
  if (!organizationId) return false

  const { rows: orgMembership } = await query(
    `SELECT 1 FROM org_user_roles WHERE user_id = $1 AND organization_id = $2`,
    [userId, organizationId]
  )
  if (orgMembership.length > 0) return false

  const { rows: tenantMembership } = await query(
    `
    SELECT tr.name AS role_name
    FROM tenant_user_roles tur
    JOIN tenant_roles tr ON tr.id = tur.role_id AND tr.tenant_id = tur.tenant_id AND tr.tenant_type = tur.tenant_type
    WHERE tur.user_id = $1 AND tur.tenant_id = $2 AND tur.tenant_type = 'SUPPLIER'
    LIMIT 1
    `,
    [userId, supplierId]
  )
  if (!tenantMembership.length) return false

  const inviteRoleName = tenantMembership[0]?.role_name || null
  const orgRoleName =
    inviteRoleName === 'Driver' || inviteRoleName === 'Viewer' ? 'Org Viewer' : 'Regional Manager'

  await assignOrgUserRole({
    userId,
    organizationId,
    roleName: orgRoleName,
  })
  await grantOrgBranchAccess({
    userId,
    supplierId,
    organizationId,
  })
  return true
}

export async function grantOrgBranchAccess({
  userId,
  supplierId,
  organizationId,
  grantedBy = null,
}) {
  const { rows: owned } = await query(
    `SELECT 1 FROM supplier WHERE id = $1 AND organization_id = $2`,
    [supplierId, organizationId]
  )
  if (!owned.length) {
    const error = new Error('Branch is not part of this organization')
    error.code = 'NOT_FOUND'
    throw error
  }
  await query(
    `
    INSERT INTO org_user_branch_access (user_id, supplier_id, organization_id, granted_by)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (user_id, supplier_id) DO NOTHING
  `,
    [userId, supplierId, organizationId, grantedBy]
  )
  await invalidateOrgPermissionCaches(userId, organizationId)
}

export async function revokeOrgBranchAccess(userId, supplierId, organizationId) {
  if (!organizationId) {
    const error = new Error('Branch is not part of this organization')
    error.code = 'NOT_FOUND'
    throw error
  }
  const { rows: owned } = await query(
    `SELECT 1 FROM supplier WHERE id = $1 AND organization_id = $2`,
    [supplierId, organizationId]
  )
  if (!owned.length) {
    const error = new Error('Branch is not part of this organization')
    error.code = 'NOT_FOUND'
    throw error
  }
  await query(
    `DELETE FROM org_user_branch_access
     WHERE user_id = $1 AND supplier_id = $2 AND organization_id = $3`,
    [userId, supplierId, organizationId]
  )
  await invalidateOrgPermissionCaches(userId, organizationId)
}

export async function invalidateOrgPermissionCaches(userId, organizationId) {
  const { invalidateUserPermissionCache } = await import('./permissions.js')
  const { rows } = await query(`SELECT id FROM supplier WHERE organization_id = $1`, [
    organizationId,
  ])
  await Promise.all(
    rows.map((branch) => invalidateUserPermissionCache(userId, branch.id, 'SUPPLIER'))
  )
}

async function uniqueSupplierSlug(client, baseSlug) {
  let slug = baseSlug
  let n = 0
  while (n < 100) {
    const candidate = n === 0 ? slug : `${slug}-${n}`
    const { rows } = await client.query(`SELECT 1 FROM supplier WHERE slug = $1`, [candidate])
    if (!rows.length) return candidate
    n += 1
  }
  throw new Error('Could not generate unique supplier slug')
}

export async function createOrgBranch({
  organizationId,
  branchName,
  branchCode = null,
  phone = null,
  address = null,
  ownerUserId,
  ownerEmail,
}) {
  const normalizedEmail = (ownerEmail || '').trim().toLowerCase()
  const name = branchName.trim()

  return withTransaction(async (client) => {
    await lockOrgBranchCapacity(client, organizationId, 'SUPPLIER')

    const slug = await uniqueSupplierSlug(client, slugifyName(name))
    const addressJson = address ? JSON.stringify(address) : '{}'

    const { rows: branchRows } = await client.query(
      `
      INSERT INTO supplier (name, slug, contact_email, phone, address_json, organization_id, is_main_branch, branch_code)
      VALUES ($1, $2, $3, $4, $5::jsonb, $6, false, $7)
      RETURNING *
    `,
      [name, slug, normalizedEmail, phone, addressJson, organizationId, branchCode]
    )
    const branch = branchRows[0]

    await client.query(`INSERT INTO catalog (supplier_id, name, is_active) VALUES ($1, $2, true)`, [
      branch.id,
      `${name} Catalog`,
    ])

    await createOrgCoveredBranchSubscription(client, branch.id, 'SUPPLIER', 'free')

    // Role seeding inside the same transaction so failed post-steps cannot leave orphan tenants
    await ensureTenantSystemRoles(branch.id, 'SUPPLIER', client)
    if (ownerUserId) {
      await assignOwnerRoleForUser(ownerUserId, branch.id, 'SUPPLIER', null, client, {
        rolesAlreadyEnsured: true,
      })
    }

    return branch
  })
}

export async function branchHasPendingOrders(supplierId, db = query) {
  const { rows } = await db(
    `
    SELECT COUNT(DISTINCT co.id)::int AS count
    FROM customer_order co
    INNER JOIN order_item oi ON oi.order_id = co.id
    WHERE oi.supplier_id = $1
      AND co.status::text NOT IN (
        'DELIVERED', 'CANCELLED', 'REJECTED', 'COMPLETED',
        'INVOICED', 'RECEIVED_FULL', 'RECEIVED_PARTIAL', 'RECEIVED_WITH_DISPUTE'
      )
  `,
    [supplierId]
  )
  return Number(rows[0]?.count || 0) > 0
}

export async function deactivateOrgBranch(supplierId, organizationId = null, client = null) {
  if (!client) {
    const result = await withTransaction((tx) =>
      deactivateOrgBranch(supplierId, organizationId, tx)
    )
    if (result.ok) {
      const { invalidateCachesForSupplierBranchLifecycle } = await import(
        './branch-lifecycle-guards.js'
      )
      await invalidateCachesForSupplierBranchLifecycle(supplierId, result.organizationId)
    }
    return result
  }
  const db = (sql, params) => client.query(sql, params)
  const { rows } = await db(
    `SELECT is_main_branch, organization_id FROM supplier WHERE id = $1 FOR UPDATE`,
    [supplierId]
  )
  if (!rows.length) return { ok: false, reason: 'NOT_FOUND' }
  if (organizationId && rows[0].organization_id !== organizationId) {
    return { ok: false, reason: 'NOT_FOUND' }
  }
  if (rows[0].is_main_branch) return { ok: false, reason: 'MAIN_BRANCH' }

  const { getSupplierDeactivationBlockers } = await import('./branch-lifecycle-guards.js')

  const blockers = await getSupplierDeactivationBlockers(supplierId, {
    hasPendingOrders: await branchHasPendingOrders(supplierId, db),
    db,
  })
  if (blockers.length) {
    return { ok: false, reason: blockers[0].code, blockers }
  }

  await db(
    `UPDATE supplier
     SET is_branch_active = false, deactivated_at = NOW(), updated_at = NOW()
     WHERE id = $1`,
    [supplierId]
  )

  return { ok: true, organizationId: rows[0].organization_id }
}

export async function reactivateOrgBranch(supplierId, organizationId = null, client = null) {
  if (!client) {
    const result = await withTransaction((tx) =>
      reactivateOrgBranch(supplierId, organizationId, tx)
    )
    if (result.ok) {
      const { invalidateCachesForSupplierBranchLifecycle } = await import(
        './branch-lifecycle-guards.js'
      )
      await invalidateCachesForSupplierBranchLifecycle(supplierId, result.organizationId)
    }
    return result
  }
  const db = (sql, params) => client.query(sql, params)
  const { rows: initial } = await db('SELECT organization_id FROM supplier WHERE id = $1', [
    supplierId,
  ])
  if (!initial.length || (organizationId && initial[0].organization_id !== organizationId))
    return { ok: false, reason: 'NOT_FOUND' }
  if (!initial[0].organization_id) return { ok: false, reason: 'DETACHED' }
  await lockOrgBranchCapacity(client, initial[0].organization_id, 'SUPPLIER')
  const { rows } = await db(
    'SELECT organization_id, is_branch_active FROM supplier WHERE id = $1 FOR UPDATE',
    [supplierId]
  )
  if (rows[0]?.organization_id !== initial[0].organization_id)
    return { ok: false, reason: 'NOT_FOUND' }
  if (rows[0].is_branch_active !== false) return { ok: false, reason: 'ALREADY_ACTIVE' }
  await db(
    'UPDATE supplier SET is_branch_active = TRUE, deactivated_at = NULL, updated_at = now() WHERE id = $1',
    [supplierId]
  )
  return { ok: true, organizationId: rows[0].organization_id }
}

/**
 * Unlink a Branch Account from its organization. Retains the tenant and history.
 */
export async function unlinkSupplierFromOrganization(
  supplierId,
  { client = null, organizationId = null } = {}
) {
  if (!client)
    return withTransaction((transactionClient) =>
      unlinkSupplierFromOrganization(supplierId, { client: transactionClient, organizationId })
    )
  const db = (sql, params) => client.query(sql, params)
  const { rows } = await db(
    `SELECT is_main_branch, organization_id FROM supplier WHERE id = $1 FOR UPDATE`,
    [supplierId]
  )
  if (!rows.length) return { ok: false, reason: 'NOT_FOUND' }
  if (!organizationId || rows[0].organization_id !== organizationId) {
    return { ok: false, reason: 'NOT_FOUND' }
  }
  if (rows[0].is_main_branch) return { ok: false, reason: 'MAIN_BRANCH' }
  if (!rows[0].organization_id) return { ok: false, reason: 'DETACHED' }

  await db(`DELETE FROM org_user_branch_access WHERE supplier_id = $1`, [supplierId])
  // Setting NULL fires supplier_ensure_organization (0238): the detached branch becomes the
  // main branch of a new single-branch organisation. Follows stay with the old organisation.
  const { rows: detached } = await db(
    `UPDATE supplier
     SET organization_id = NULL, is_main_branch = false, is_branch_active = true,
         deactivated_at = NULL, updated_at = NOW()
     WHERE id = $1
     RETURNING organization_id`,
    [supplierId]
  )
  if (detached[0]?.organization_id) await ensureOrgSystemRoles(detached[0].organization_id, client)
  return { ok: true, organizationId, supplierId }
}

/**
 * Move a standalone supplier (the only branch of its organisation) into `organizationId`.
 * Its follows and blocks are re-keyed and merged onto the target organisation under the
 * exclusive relationship locks; the emptied organisation is closed, never deleted.
 */
export async function linkSupplierToOrganization(
  supplierId,
  organizationId,
  { isMain = false, client = null } = {}
) {
  if (!client)
    return withTransaction((tx) =>
      linkSupplierToOrganization(supplierId, organizationId, { isMain, client: tx })
    )
  await lockOrgBranchCapacity(client, organizationId, 'SUPPLIER', { initializingMain: isMain })
  const db = (sql, params) => client.query(sql, params)
  const { rows } = await db(
    `SELECT s.organization_id,
            EXISTS (SELECT 1 FROM supplier o
                    WHERE o.organization_id = s.organization_id AND o.id <> s.id) AS has_siblings
     FROM supplier s WHERE s.id = $1 FOR UPDATE OF s`,
    [supplierId]
  )
  const current = rows[0]
  if (!current || current.organization_id === organizationId || current.has_siblings) {
    return { ok: false }
  }
  const fromOrgId = current.organization_id
  await db(
    `
    UPDATE supplier
    SET organization_id = $2, is_main_branch = $3, is_branch_active = true,
        deactivated_at = NULL, updated_at = NOW()
    WHERE id = $1
  `,
    [supplierId, organizationId, isMain]
  )
  const restaurantIds = fromOrgId
    ? await rekeyRelationshipsToOrg(client, fromOrgId, organizationId)
    : []
  if (fromOrgId) {
    await db(
      `UPDATE supplier_organizations
       SET closed_at = NOW(), close_reason = 'merged_into:' || $2::text, updated_at = NOW()
       WHERE id = $1 AND closed_at IS NULL
         AND NOT EXISTS (SELECT 1 FROM supplier WHERE organization_id = $1)`,
      [fromOrgId, organizationId]
    )
  }
  for (const restaurantId of restaurantIds) {
    await emitRelationshipChanged({ restaurantId, supplierOrgId: organizationId, kind: 'rekey' })
  }
  return { ok: true, previousOrganizationId: fromOrgId }
}

export async function isOrgMigrationComplete() {
  const { rows } = await query(`
    SELECT
      (SELECT COUNT(*)::int FROM supplier WHERE organization_id IS NULL) AS suppliers_without_org,
      (SELECT COUNT(*)::int FROM supplier s
       WHERE s.organization_id IS NOT NULL
         AND NOT EXISTS (
           SELECT 1 FROM org_roles r
           WHERE r.organization_id = s.organization_id AND r.is_system = true AND r.name = 'Org Owner'
         )) AS orgs_missing_roles
  `)
  const r = rows[0] || {}
  return Number(r.suppliers_without_org) === 0 && Number(r.orgs_missing_roles) === 0
}
