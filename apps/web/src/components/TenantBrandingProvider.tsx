import { useEffect, type ReactNode } from 'react'
import { useGetTenantBrandingQuery, useGetEntitlementsQuery } from '../services/api'
import { useImpersonation } from '../hooks/useImpersonation'
import { canUseCustomBranding } from '../lib/planLimits'
import { brandSeedStyle } from '../lib/oklch'
import type { TenantBranding } from '../services/api/endpoints/restaurants'

/**
 * The tenant accent is applied as OKLCH channels only. index.css derives every brand
 * tone (hover, pale, ring, solid fills) from them and clamps lightness per theme, so a
 * tenant color cannot break AA contrast in light or dark. The primary color is the
 * seed; the accent field is used only when no primary is set.
 */
const SEED_VARS = ['--brand-l', '--brand-c', '--brand-h'] as const

export function applyBrandingVars(branding: TenantBranding | null) {
  const root = document.documentElement
  const seed =
    branding && !branding.isDefault
      ? brandSeedStyle(branding.brandPrimary, branding.brandAccent)
      : null
  if (!seed) {
    SEED_VARS.forEach((v) => root.style.removeProperty(v))
    return
  }
  for (const [name, value] of Object.entries(seed)) root.style.setProperty(name, value)
}

export function TenantBrandingProvider({ children }: { children: ReactNode }) {
  const { isEffectiveRestaurant, isEffectiveSupplier, shouldLoadTenantEntitlements } =
    useImpersonation()
  const { data: entitlementsData } = useGetEntitlementsQuery(undefined, {
    skip: !shouldLoadTenantEntitlements,
  })
  const brandingEnabled = canUseCustomBranding(entitlementsData?.entitlements)

  const tenantType = isEffectiveRestaurant
    ? ('RESTAURANT' as const)
    : isEffectiveSupplier
      ? ('SUPPLIER' as const)
      : null

  const { data: brandingData } = useGetTenantBrandingQuery(
    { tenantType: tenantType! },
    { skip: !brandingEnabled || !tenantType }
  )

  useEffect(() => {
    if (!brandingEnabled) {
      applyBrandingVars(null)
      return
    }
    applyBrandingVars(brandingData?.branding ?? null)
  }, [brandingEnabled, brandingData])

  return <>{children}</>
}
