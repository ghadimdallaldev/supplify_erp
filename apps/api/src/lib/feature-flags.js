import { query } from './db.js'
import { logger } from './logger.js'
import { getCache, setCache, deleteCache, deleteCacheByPrefix } from './cache.js'
import { singleflight } from './singleflight.js'
import {
  ALL_FEATURE_KEYS,
  ADMIN_GLOBAL_FEATURE_KEYS,
  PLATFORM_FEATURE_KEYS,
  featureDisplayName,
  getAllowedFeatureKeys,
  isFeatureKeyAllowed,
  isPlatformFeatureKey,
  defaultFeatureValue,
  isDefaultOnFeatureKey,
  PLATFORM_DEFAULT_ON_FEATURE_KEYS,
} from './feature-keys.js'

const FF_CACHE_TTL = 180 // seconds

/** @returns {boolean} */
export function evaluatePlanFeatureValue(featureValue) {
  if (featureValue === undefined) return false
  if (typeof featureValue === 'boolean') return featureValue
  if (typeof featureValue === 'string') {
    return featureValue !== 'false' && featureValue !== 'disabled' && featureValue !== ''
  }
  return Boolean(featureValue)
}

/**
 * Admin "on" enables a feature without discarding the plan tier.
 * Scale intelligence stays "scale"; a plan that had the feature off becomes boolean true.
 * Admin "off" is always false.
 * @param {boolean} forcedOn
 * @param {unknown} planValue
 */
export function resolveForcedFeatureValue(forcedOn, planValue) {
  if (!forcedOn) return false
  if (evaluatePlanFeatureValue(planValue)) return planValue
  return true
}

async function getTenantOverride(tenantId, tenantType, featureKey, dbQuery = query) {
  try {
    const { rows } = await dbQuery(
      `SELECT is_enabled, reason, updated_at
       FROM feature_flag_override
       WHERE tenant_id = $1 AND tenant_type = $2 AND feature_key = $3`,
      [tenantId, tenantType, featureKey]
    )
    return rows[0] || null
  } catch (error) {
    if (error.code === '42P01') return null
    throw error
  }
}

async function getGlobalOverride(featureKey, dbQuery = query) {
  try {
    const { rows } = await dbQuery(
      `SELECT global_override, feature_name, description
       FROM feature_flag
       WHERE feature_key = $1`,
      [featureKey]
    )
    return rows[0] || null
  } catch (error) {
    if (error.code === '42P01') return null
    throw error
  }
}

/**
 * Resolve whether a feature is enabled for a tenant.
 * Priority: tenant override → global override → subscription plan.
 * Results are cached for FF_CACHE_TTL seconds (60s) to avoid repeated DB hits on hot paths.
 * @returns {Promise<{ enabled: boolean, source: 'tenant_override'|'global'|'plan'|'default' }>}
 */
export async function resolveFeatureEnabled(
  tenantId,
  tenantType,
  featureKey,
  planFeatures,
  { dbQuery = query } = {}
) {
  const useCache = dbQuery === query
  const cacheKey = `ff:${tenantId}:${tenantType}:${featureKey}`
  const cached = useCache ? await getCache(cacheKey) : null
  if (cached !== null) return cached

  const tenantRow = await getTenantOverride(tenantId, tenantType, featureKey, dbQuery)
  if (tenantRow) {
    const result = { enabled: tenantRow.is_enabled, source: 'tenant_override' }
    if (useCache) await setCache(cacheKey, result, FF_CACHE_TTL).catch(() => {})
    return result
  }

  const globalRow = await getGlobalOverride(featureKey, dbQuery)
  if (globalRow && globalRow.global_override !== null) {
    const result = { enabled: globalRow.global_override, source: 'global' }
    if (useCache) await setCache(cacheKey, result, FF_CACHE_TTL).catch(() => {})
    return result
  }

  if (planFeatures && featureKey in planFeatures) {
    const result = { enabled: evaluatePlanFeatureValue(planFeatures[featureKey]), source: 'plan' }
    if (useCache) await setCache(cacheKey, result, FF_CACHE_TTL).catch(() => {})
    return result
  }

  const result = { enabled: defaultFeatureValue(featureKey), source: 'default' }
  if (useCache) await setCache(cacheKey, result, FF_CACHE_TTL).catch(() => {})
  return result
}

/**
 * Resolve all allowed features in two DB round-trips (plan + global + tenant overrides).
 * Results are cached for FF_CACHE_TTL seconds (60s) to avoid repeated DB hits on hot paths.
 * @param {string} tenantId
 * @param {'RESTAURANT'|'SUPPLIER'} tenantType
 * @param {Record<string, unknown>|null|undefined} planFeatures
 * @returns {Promise<{ features: Record<string, boolean>, featureSources: Record<string, string> }>}
 */
export async function resolveAllFeaturesForTenant(tenantId, tenantType, planFeatures) {
  const cacheKey = `ff:all:${tenantId}:${tenantType}`
  const cached = await getCache(cacheKey)
  if (cached !== null) return cached

  return singleflight(cacheKey, async () => {
    const again = await getCache(cacheKey)
    if (again !== null) return again

    const keys = getAllowedFeatureKeys(tenantType)
    /** @type {Record<string, boolean|null>} */
    const globalMap = {}
    /** @type {Record<string, boolean>} */
    const tenantMap = {}

    try {
      const { rows } = await query(
        `SELECT feature_key, global_override FROM feature_flag WHERE feature_key = ANY($1::text[])`,
        [keys]
      )
      for (const row of rows) {
        globalMap[row.feature_key] = row.global_override
      }
    } catch (error) {
      if (error.code !== '42P01') throw error
    }

    try {
      const { rows } = await query(
        `SELECT feature_key, is_enabled FROM feature_flag_override WHERE tenant_id = $1 AND tenant_type = $2 AND feature_key = ANY($3::text[])`,
        [tenantId, tenantType, keys]
      )
      for (const row of rows) {
        tenantMap[row.feature_key] = row.is_enabled === true
      }
    } catch (error) {
      if (error.code !== '42P01') throw error
    }

    const features = {}
    const featureSources = {}
    for (const key of keys) {
      const planValue = planFeatures?.[key]
      if (Object.prototype.hasOwnProperty.call(tenantMap, key)) {
        features[key] = resolveForcedFeatureValue(tenantMap[key] === true, planValue)
        featureSources[key] = 'tenant_override'
        continue
      }
      if (Object.prototype.hasOwnProperty.call(globalMap, key) && globalMap[key] !== null) {
        features[key] = resolveForcedFeatureValue(globalMap[key] === true, planValue)
        featureSources[key] = 'global'
        continue
      }
      if (planFeatures && typeof planFeatures === 'object' && key in planFeatures) {
        const raw = planFeatures[key]
        const enabled = evaluatePlanFeatureValue(raw)
        // Preserve tier strings (e.g. quick_lists full_schedule) for clients that read features.*
        features[key] = enabled ? raw : false
        featureSources[key] = 'plan'
      } else {
        features[key] = defaultFeatureValue(key)
        featureSources[key] = 'default'
      }
    }

    const result = { features, featureSources }
    await setCache(cacheKey, result, FF_CACHE_TTL).catch(() => {})
    return result
  })
}

/** Used by requireFeature middleware (via subscription.js). */
export const FEATURE_ALIASES = {
  fulfillment: 'fulfillment_tools',
  driver_management: 'fulfillment_tools',
}

/**
 * Follow feature alias only when the primary key is absent from plan JSON.
 * Explicit `false` on the primary key must not be overridden by alias target.
 * @param {string} featureKey
 * @param {Record<string, unknown>|null|undefined} planFeatures
 */
export function shouldResolveFeatureAlias(featureKey, planFeatures) {
  if (!FEATURE_ALIASES[featureKey]) return false
  if (!planFeatures || typeof planFeatures !== 'object') return true
  return !Object.prototype.hasOwnProperty.call(planFeatures, featureKey)
}

/**
 * An explicit admin off (tenant or global) must not be re-enabled by an alias.
 * Aliases only fill a key the plan omitted.
 */
export function shouldAliasAfterResolution(result, featureKey, planFeatures) {
  if (result?.enabled) return false
  if (result?.source === 'tenant_override' || result?.source === 'global') return false
  return shouldResolveFeatureAlias(featureKey, planFeatures)
}

export async function isFeatureEnabledForTenant(
  tenantId,
  tenantType,
  featureKey,
  { dbQuery = query } = {}
) {
  try {
    const { getTenantSubscription } = await import('./subscription.js')
    const { resolveEffectivePlanFeatures } = await import(
      './subscription/free-trial-plan-features.js'
    )
    const { resolveOrgBillingTenantId } = await import('./org-billing-tenant.js')
    const options = { dbQuery }
    const billingTenantId = await resolveOrgBillingTenantId(tenantId, tenantType, options)
    const subscription = await getTenantSubscription(tenantId, tenantType, options)
    const planFeatures = await resolveEffectivePlanFeatures(subscription, options)
    let result = await resolveFeatureEnabled(
      billingTenantId,
      tenantType,
      featureKey,
      planFeatures,
      options
    )
    if (shouldAliasAfterResolution(result, featureKey, planFeatures)) {
      result = await resolveFeatureEnabled(
        billingTenantId,
        tenantType,
        FEATURE_ALIASES[featureKey],
        planFeatures,
        options
      )
    }
    return result.enabled
  } catch (error) {
    logger.error('isFeatureEnabledForTenant error', { error: error.message, featureKey })
    return false
  }
}

export async function listGlobalFeatureFlags() {
  const byKey = new Map()
  try {
    const { rows } = await query(
      `SELECT feature_key, feature_name, description, global_override, updated_at
       FROM feature_flag
       ORDER BY feature_key`
    )
    for (const r of rows) {
      byKey.set(r.feature_key, r)
    }
  } catch (error) {
    if (error.code === '42P01') return []
    throw error
  }
  return [...ADMIN_GLOBAL_FEATURE_KEYS].sort().map((featureKey) => {
    const r = byKey.get(featureKey)
    return {
      featureKey,
      featureName: r?.feature_name ?? featureDisplayName(featureKey),
      description: r?.description ?? null,
      /** null = inherit from each tenant's plan (platform keys: inherit = off) */
      globalOverride: r ? r.global_override : null,
      updatedAt: r?.updated_at ? new Date(r.updated_at).toISOString() : null,
      platformOnly: isPlatformFeatureKey(featureKey),
      /** true = ON when inherit (no plan value / no override) */
      defaultOn:
        isDefaultOnFeatureKey(featureKey) || PLATFORM_DEFAULT_ON_FEATURE_KEYS.includes(featureKey),
    }
  })
}

/**
 * Platform flags ignore plans/tenant overrides: explicit global true enables; inherit is off
 * except PLATFORM_DEFAULT_ON_FEATURE_KEYS.
 * @param {string} featureKey
 * @returns {Promise<boolean>}
 */
export async function isPlatformFeatureEnabled(featureKey) {
  if (!PLATFORM_FEATURE_KEYS.includes(featureKey)) return false
  const cacheKey = `ff:platform:${featureKey}`
  const cached = await getCache(cacheKey)
  if (cached !== null) return Boolean(cached.enabled)
  const globalRow = await getGlobalOverride(featureKey)
  const override = globalRow?.global_override
  const enabled =
    override === true ||
    ((override === null || override === undefined) &&
      PLATFORM_DEFAULT_ON_FEATURE_KEYS.includes(featureKey))
  await setCache(cacheKey, { enabled }, FF_CACHE_TTL).catch(() => {})
  return enabled
}

/**
 * @param {'inherit'|'on'|'off'} mode
 */
export async function setGlobalFeatureOverride(featureKey, mode) {
  if (!ADMIN_GLOBAL_FEATURE_KEYS.includes(featureKey)) {
    throw new Error(`Unknown feature key: ${featureKey}`)
  }
  const globalOverride =
    mode === 'inherit' ? null : mode === 'on' ? true : mode === 'off' ? false : null
  if (mode !== 'inherit' && mode !== 'on' && mode !== 'off') {
    throw new Error('mode must be inherit, on, or off')
  }
  const { rows } = await query(
    `INSERT INTO feature_flag (feature_key, feature_name, global_override, updated_at)
     VALUES ($1, $2, $3, now())
     ON CONFLICT (feature_key)
     DO UPDATE SET global_override = EXCLUDED.global_override, updated_at = now()
     RETURNING feature_key, feature_name, description, global_override, updated_at`,
    [featureKey, featureDisplayName(featureKey), globalOverride]
  )
  await deleteCacheByPrefix('ff:').catch(() => {})
  return {
    featureKey: rows[0].feature_key,
    featureName: rows[0].feature_name,
    description: rows[0].description,
    globalOverride: rows[0].global_override,
    updatedAt: rows[0].updated_at,
  }
}

export async function listTenantFeatureOverrides(tenantId, tenantType) {
  try {
    const { rows } = await query(
      `SELECT feature_key, is_enabled, reason, created_by, updated_at
       FROM feature_flag_override
       WHERE tenant_id = $1 AND tenant_type = $2
       ORDER BY feature_key`,
      [tenantId, tenantType]
    )
    return rows.map((r) => ({
      featureKey: r.feature_key,
      enabled: r.is_enabled,
      reason: r.reason,
      createdBy: r.created_by,
      updatedAt: r.updated_at,
    }))
  } catch (error) {
    if (error.code === '42P01') return []
    throw error
  }
}

/**
 * Effective feature map for admin UI (plan + global + tenant overrides).
 */
/**
 * Resolved value of one feature key, preserving tier strings.
 *
 * `isFeatureEnabledForTenant` answers only yes/no, and
 * `getEffectiveFeaturesForTenant` returns an ARRAY of descriptor objects — code
 * that reached for `.features[key]` on it silently read undefined. Use this
 * when a tiered value (smart_reorder, quick_lists, intelligence, ...) is needed
 * rather than a boolean.
 *
 * @param {string} tenantId
 * @param {string} tenantType
 * @param {string} featureKey
 * @returns {Promise<unknown>} tier string, true, or false
 */
export async function getResolvedFeatureValue(tenantId, tenantType, featureKey) {
  if (!tenantId || !tenantType) return false
  const { getTenantSubscription } = await import('./subscription.js')
  const { resolveEffectivePlanFeatures } = await import(
    './subscription/free-trial-plan-features.js'
  )
  const subscription = await getTenantSubscription(tenantId, tenantType)
  const planFeatures = await resolveEffectivePlanFeatures(subscription)
  const { features } = await resolveAllFeaturesForTenant(tenantId, tenantType, planFeatures)
  return features?.[featureKey] ?? false
}

export async function getEffectiveFeaturesForTenant(tenantId, tenantType) {
  const { getTenantSubscription } = await import('./subscription.js')
  const { resolveEffectivePlanFeatures } = await import(
    './subscription/free-trial-plan-features.js'
  )
  const subscription = await getTenantSubscription(tenantId, tenantType)
  const planFeatures = await resolveEffectivePlanFeatures(subscription)
  const allowed = getAllowedFeatureKeys(tenantType)
  const overrides = await listTenantFeatureOverrides(tenantId, tenantType)
  const overrideByKey = Object.fromEntries(overrides.map((o) => [o.featureKey, o]))

  const { features, featureSources } = await resolveAllFeaturesForTenant(
    tenantId,
    tenantType,
    planFeatures
  )
  return allowed.map((key) => ({
    featureKey: key,
    featureName: featureDisplayName(key),
    enabled: features[key],
    source: featureSources[key],
    planValue: planFeatures[key] ?? null,
    tenantOverride: overrideByKey[key] || null,
  }))
}

export async function setTenantFeatureOverride(
  tenantId,
  tenantType,
  featureKey,
  enabled,
  reason,
  createdBy
) {
  if (!isFeatureKeyAllowed(featureKey, tenantType)) {
    throw new Error(`Feature ${featureKey} is not valid for tenant type ${tenantType}`)
  }
  const { rows } = await query(
    `INSERT INTO feature_flag_override (
       tenant_id, tenant_type, feature_key, is_enabled, reason, created_by, updated_at
     )
     VALUES ($1, $2, $3, $4, $5, $6, now())
     ON CONFLICT (tenant_id, tenant_type, feature_key)
     DO UPDATE SET
       is_enabled = EXCLUDED.is_enabled,
       reason = EXCLUDED.reason,
       created_by = EXCLUDED.created_by,
       updated_at = now()
     RETURNING feature_key, is_enabled, reason, created_by, updated_at`,
    [tenantId, tenantType, featureKey, enabled, reason || null, createdBy || null]
  )
  await invalidateFeatureFlagCache(tenantId, tenantType, featureKey)
  return {
    featureKey: rows[0].feature_key,
    enabled: rows[0].is_enabled,
    reason: rows[0].reason,
    createdBy: rows[0].created_by,
    updatedAt: rows[0].updated_at,
  }
}

export async function clearTenantFeatureOverride(tenantId, tenantType, featureKey) {
  await query(
    `DELETE FROM feature_flag_override
     WHERE tenant_id = $1 AND tenant_type = $2 AND feature_key = $3`,
    [tenantId, tenantType, featureKey]
  )
  await invalidateFeatureFlagCache(tenantId, tenantType, featureKey)
}

/**
 * Invalidate cached feature flag results for a tenant (or a specific feature key).
 * Call after setTenantFeatureOverride, clearTenantFeatureOverride, or setGlobalFeatureOverride.
 * @param {string} [tenantId]
 * @param {string} [tenantType]
 * @param {string} [featureKey]
 */
export async function invalidateFeatureFlagCache(tenantId, tenantType, featureKey) {
  const tasks = []
  if (tenantId && tenantType) {
    tasks.push(deleteCache(`ff:all:${tenantId}:${tenantType}`))
    const keys = featureKey ? [featureKey] : getAllowedFeatureKeys(tenantType)
    for (const key of keys) {
      tasks.push(deleteCache(`ff:${tenantId}:${tenantType}:${key}`))
    }
    const { invalidateEntitlementsCache } = await import('./subscription.js')
    tasks.push(invalidateEntitlementsCache(tenantId, tenantType))
  }
  await Promise.all(tasks).catch(() => {})
}
