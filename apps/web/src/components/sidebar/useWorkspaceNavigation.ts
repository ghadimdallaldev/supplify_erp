import { useAppSelector } from '../../hooks/redux'
import { useImpersonation } from '../../hooks/useImpersonation'
import { usePermissions } from '../../hooks/usePermissions'
import { useWorkspaceRole } from '../../hooks/useWorkspaceRole'
import { canViewSupplierGrowth } from '../../lib/tenantRoles'
import { isEntitlementFeatureEnabled, meetsIntelligenceTier } from '../../lib/planLimits'
import {
  canUseFinanceInvoices,
  canUseFulfillment,
  canUseGlobalReports,
  canUseQuickLists,
  canUseRecipeCosting,
  canUseSupplierDeals,
  canUseSupplierGrowth,
  isDefaultOnFeatureEnabled,
} from '../../lib/planFeatureGates'
import { useGetEntitlementsQuery } from '../../services/api'
import { buildSidebarSections } from './sidebarNavConfig'

type Entitlements = NonNullable<ReturnType<typeof useGetEntitlementsQuery>['data']>['entitlements']

export function useWorkspaceNavigation(entitlements: Entitlements | undefined) {
  const { user } = useAppSelector((state) => state.auth)
  const { can, canAny } = usePermissions()
  const { isDriverRole, persona } = useWorkspaceRole()
  const { isEffectiveRestaurant, isEffectiveSupplier, isImpersonating, isPlatformAdmin } =
    useImpersonation()

  return buildSidebarSections({
    can,
    canAny,
    persona,
    isRestaurant: isEffectiveRestaurant,
    isSupplier: isEffectiveSupplier,
    impersonatingRestaurant: isImpersonating && isEffectiveRestaurant,
    impersonatingSupplier: isImpersonating && isEffectiveSupplier,
    hasAdminNavAccess: isPlatformAdmin && !isImpersonating,
    isImpersonating,
    isDriverRole,
    reportsEnabled: canUseGlobalReports(entitlements),
    supplierDealsEnabled: canUseSupplierDeals(entitlements),
    financeInvoicesEnabled: canUseFinanceInvoices(entitlements),
    fulfillmentEnabled: canUseFulfillment(entitlements),
    quickListsEnabled: canUseQuickLists(entitlements),
    recipeCostingEnabled: canUseRecipeCosting(entitlements),
    priceIntelligenceEnabled: meetsIntelligenceTier(entitlements, 'advanced'),
    disputesEnabled: isEntitlementFeatureEnabled(entitlements, 'disputes_returns'),
    promotionsEnabled: isEntitlementFeatureEnabled(entitlements, 'promotions'),
    supplierGrowthEnabled: canUseSupplierGrowth(entitlements) && canViewSupplierGrowth(user, can),
    featureOn: (key) => isDefaultOnFeatureEnabled(entitlements, key),
  })
}
