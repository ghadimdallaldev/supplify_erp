import { describe, expect, it } from 'vitest'
import { getSystemRoleDefinitions, resolveRolePermissionList } from './tenant-roles.js'

// Role assignment refuses a role holding permissions the assigner lacks (assertCanAssignRole), so
// a system role with a key outside its tenant's Owner set cannot be assigned even by the Owner.
describe.each(['SUPPLIER', 'RESTAURANT'])('%s system roles', (tenantType) => {
  const roles = getSystemRoleDefinitions(tenantType)
  const owner = new Set(
    resolveRolePermissionList(
      roles.find((r) => r.name === 'Owner'),
      tenantType
    )
  )

  it.each(roles.filter((r) => r.name !== 'Owner').map((r) => [r.name, r]))(
    '%s holds only permissions the Owner holds',
    (_name, role) => {
      const outside = resolveRolePermissionList(role, tenantType).filter((p) => !owner.has(p))
      expect(outside).toEqual([])
    }
  )
})
