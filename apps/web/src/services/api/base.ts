import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { resolveUpgradeUrl } from '../../lib/externallyControlledFeatures'
import { getApiBase } from '../../lib/env'
import { refreshAuthSession, stopAuthSessionRefresh } from '../../lib/authSessionRefresh'
import {
  sanitizeMonetizationPlanLabel,
  sanitizeMonetizationRecommendedPlans,
} from '../../lib/monetizationPlanLabels'

const API_URL = getApiBase()

type ApiErrorBody = { error?: { name?: string; message?: string } }

function requestPath(args: unknown): string {
  if (typeof args === 'string') return args
  if (args && typeof args === 'object' && 'url' in args) {
    return String((args as { url: string }).url)
  }
  return ''
}

/** True when the user had a session that is no longer valid (not merely "never logged in"). */
function isSessionExpiredAuthError(error: ApiErrorBody['error']): boolean {
  if (!error?.name) return false
  if (error.name === 'JWT_EXPIRED') return true
  if (error.name === 'AUTH_TEMPORARILY_UNAVAILABLE') return false
  if (error.name !== 'UNAUTHORIZED') return false
  const msg = (error.message || '').toLowerCase()
  return msg.includes('expired') || msg.includes('refresh failed') || msg.includes('invalid token')
}

function redirectToLoginForAuthError(error: ApiErrorBody['error'], requestUrl: string): void {
  if (typeof window === 'undefined' || window.location.pathname.includes('/login')) {
    return
  }
  // AuthGuard already sends unauthenticated users to /login without a full reload.
  if (requestUrl === '/auth/me' && !isSessionExpiredAuthError(error)) {
    return
  }
  stopAuthSessionRefresh()
  const suffix = isSessionExpiredAuthError(error) ? '?expired=true' : ''
  window.location.href = `/login${suffix}`
}

// Long enough for imports and AI answers; without it a dead connection spins forever.
const REQUEST_TIMEOUT_MS = 120_000

/**
 * Run one fetchBaseQuery call with a request timeout. RTK Query's own `timeout` option
 * (2.9.x) registers an unbound `AbortController#abort` as the abort listener, so aborting
 * a running query threw "Illegal invocation" and left the fetch running (QA-WEB-BUG-006).
 */
async function runWithTimeout(
  rawBaseQuery: (args: any, api: any, extraOptions: any) => any,
  args: any,
  api: any,
  extraOptions: any
) {
  const controller = new AbortController()
  const parent: AbortSignal = api.signal
  const abortFromParent = () => controller.abort(parent.reason)
  if (parent.aborted) abortFromParent()
  else parent.addEventListener('abort', abortFromParent, { once: true })
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, REQUEST_TIMEOUT_MS)
  try {
    const result = await rawBaseQuery(args, { ...api, signal: controller.signal }, extraOptions)
    if (timedOut && result?.error?.status === 'FETCH_ERROR') {
      return {
        ...result,
        error: { status: 'TIMEOUT_ERROR', error: 'AbortError: The operation timed out.' },
      }
    }
    return result
  } finally {
    clearTimeout(timer)
    parent.removeEventListener('abort', abortFromParent)
  }
}

// Custom baseQuery to unwrap API response envelope
const baseQueryWithUnwrap = async (args: any, api: any, extraOptions: any) => {
  const contextVersion = api.getState()?.auth?.contextVersion
  const rawBaseQuery = fetchBaseQuery({
    baseUrl: API_URL,
    credentials: 'include',
    prepareHeaders: (headers) => {
      headers.set('X-Requested-With', 'Supplify')
      return headers
    },
  })

  let result = await runWithTimeout(rawBaseQuery, args, api, extraOptions)
  if (contextVersion !== api.getState()?.auth?.contextVersion) {
    return {
      error: {
        status: 'CUSTOM_ERROR',
        error: 'Workspace access changed; discard the previous response',
      },
    }
  }

  const requestUrl = requestPath(args)

  // Network / offline: do not treat as logout
  if (
    result.error &&
    (result.error.status === 'FETCH_ERROR' || result.error.status === 'TIMEOUT_ERROR')
  ) {
    return result
  }

  const firstErr = result.error as { status?: number | string; data?: unknown } | undefined
  if (firstErr?.status === 503) {
    const errorData = firstErr.data
    if (typeof errorData === 'object' && errorData !== null) {
      const apiError = (errorData as ApiErrorBody).error
      if (apiError?.name === 'AUTH_TEMPORARILY_UNAVAILABLE') {
        return result
      }
    }
  }

  // 401 fallback: single-flight cookie refresh then retry once
  if (firstErr?.status === 401 && requestUrl !== '/auth/refresh' && requestUrl !== '/auth/logout') {
    const errorData = firstErr.data
    const apiError =
      typeof errorData === 'object' && errorData !== null
        ? (errorData as ApiErrorBody).error
        : undefined
    if (apiError?.name === 'UNAUTHORIZED' || apiError?.name === 'JWT_EXPIRED') {
      const refreshed = await refreshAuthSession('fallback')
      if (refreshed.ok) {
        result = await runWithTimeout(rawBaseQuery, args, api, extraOptions)
        if (contextVersion !== api.getState()?.auth?.contextVersion) {
          return {
            error: {
              status: 'CUSTOM_ERROR',
              error: 'Workspace access changed; discard the previous response',
            },
          }
        }
      } else if (refreshed.reason === 'transient') {
        return {
          error: {
            status: 503,
            data: {
              ok: false,
              error: {
                name: 'AUTH_TEMPORARILY_UNAVAILABLE',
                message: 'Authentication service temporarily unavailable',
              },
            },
          },
        }
      } else {
        redirectToLoginForAuthError(apiError, requestUrl)
        return { ...result }
      }
    }
  }

  // Handle remaining 401 - distinguish "not logged in" from "session expired"
  const err = result.error as { status?: number | string; data?: unknown } | undefined
  if (err?.status === 401) {
    const errorData = err.data
    if (typeof errorData === 'object' && errorData !== null) {
      const apiError = (errorData as ApiErrorBody).error
      if (apiError?.name === 'UNAUTHORIZED' || apiError?.name === 'JWT_EXPIRED') {
        redirectToLoginForAuthError(apiError, requestUrl)
        return { ...result }
      }
    }
  }

  // Unwrap the API response envelope { ok: true/false, data: ..., error: ... }
  const data = result.data as
    | { ok?: boolean; data?: unknown; error?: { name?: string } }
    | undefined
  if (data && typeof data === 'object' && 'ok' in data) {
    if (data.ok) {
      // Return the actual data
      return { ...result, data: data.data }
    } else {
      if (data.error?.name === 'UNAUTHORIZED' || data.error?.name === 'JWT_EXPIRED') {
        redirectToLoginForAuthError(data.error, requestUrl)
      }
      // Dispatch monetization soft-wall when blocked by plan/limit (Phase B)
      const respErr = data.error
      if (respErr?.name === 'ACCOUNT_LOCKED') {
        try {
          const details = (respErr as { details?: { pendingActivation?: boolean } }).details
          if (details?.pendingActivation) {
            if (
              typeof window !== 'undefined' &&
              !window.location.pathname.startsWith('/app/activate')
            ) {
              window.location.href = '/app/activate'
            }
          } else {
            const { openPayOverdueModal } = await import(
              /* @vite-ignore */ '../../features/billing/billingSlice'
            )
            api.dispatch(openPayOverdueModal())
          }
        } catch {
          void 0
        }
      }
      if (
        respErr?.name === 'LIMIT_EXCEEDED' ||
        respErr?.name === 'FEATURE_NOT_AVAILABLE' ||
        respErr?.name === 'BRANCH_LIMIT_REACHED'
      ) {
        try {
          const { showMonetizationBlock } = await import(
            /* @vite-ignore */ '../../features/monetization/monetizationSlice'
          )
          const details = (respErr as { details?: Record<string, unknown> }).details || {}
          const authUser = (
            api.getState() as {
              auth?: {
                user?: { role?: string; workspace?: { tenantType?: 'RESTAURANT' | 'SUPPLIER' } }
              }
            }
          )?.auth?.user
          const userRole = authUser?.role
          const tenantType =
            (details.tenantType as string | undefined) ??
            authUser?.workspace?.tenantType ??
            (userRole === 'RESTAURANT' || userRole === 'SUPPLIER' ? userRole : undefined)
          const isLimit =
            respErr.name === 'LIMIT_EXCEEDED' || respErr.name === 'BRANCH_LIMIT_REACHED'
          const normalizedUpgradeUrl = resolveUpgradeUrl(
            details.upgradeUrl as string | undefined,
            (details.tenantType as string | undefined) ?? null,
            userRole
          )
          api.dispatch(
            showMonetizationBlock({
              type: isLimit ? 'limit' : 'feature',
              payload: (isLimit
                ? {
                    limitKey: (details.limitKey as string) || 'branches',
                    limitValue: Number(details.limitValue ?? details.limit ?? 0),
                    currentUsage: Number(details.currentUsage ?? details.current ?? 0),
                    currentPlan: details.currentPlan
                      ? sanitizeMonetizationPlanLabel(details.currentPlan, tenantType)
                      : null,
                    recommendedPlans: sanitizeMonetizationRecommendedPlans(
                      details.recommendedPlans,
                      tenantType
                    ),
                    upgradeUrl: normalizedUpgradeUrl,
                  }
                : {
                    ...details,
                    currentPlan: details.currentPlan
                      ? sanitizeMonetizationPlanLabel(details.currentPlan, tenantType)
                      : null,
                    requiredPlan: details.requiredPlan
                      ? sanitizeMonetizationPlanLabel(details.requiredPlan, tenantType)
                      : null,
                    recommendedPlans: sanitizeMonetizationRecommendedPlans(
                      details.recommendedPlans,
                      tenantType
                    ),
                    upgradeUrl: normalizedUpgradeUrl,
                  }) as
                | import('../../features/monetization/monetizationSlice').LimitExceededPayload
                | import('../../features/monetization/monetizationSlice').FeatureNotAvailablePayload,
            })
          )
        } catch {
          // Ignore dynamic import or dispatch errors for monetization block
          void 0
        }
      }
      return { ...result, error: { status: 'CUSTOM_ERROR', data: respErr } }
    }
  }

  return result
}

export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithUnwrap as any,
  tagTypes: [
    'User',
    'RegisterStatus',
    'Product',
    'ProductCategory',
    'Shelf',
    'CategoryRequest',
    'AdminCategoryRequest',
    'ProductList',
    'ProductFavorite',
    'SearchHistory',
    'Order',
    'Supplier',
    'Restaurant',
    'Branding',
    'Price',
    'Inventory',
    'RestaurantInventory',
    'RestaurantWaste',
    'Chat',
    'Assistant',
    'Receiving',
    'RestaurantFinance',
    'Notification',
    'NotificationWebhook',
    'Branch',
    'BranchInvitations',
    'RestaurantInvitations',
    'RestaurantOrg',
    'Org',
    'RestaurantTeam',
    'Subscription',
    'Billing',
    'Admin',
    'AdminFeatureFlags',
    'AdminTenantFeatures',
    'Reservation',
    'OrdersCalendar',
    'QuickList',
    'Fulfillment',
    'SupplierOps',
    'Driver',
    'Reviews',
    'Reports',
    'Disputes',
    'Promotions',
    'ContractPricing',
    'QuoteRequest',
    'Audit',
    'TenantRoles',
    'Amendments',
    'CreditNotes',
    'StaffMember',
    'StaffShift',
    'StaffTimeEntry',
    'StaffPto',
    'StaffAvailability',
    'StaffSwap',
    'StaffAnnouncement',
    'StaffDocument',
    'StaffIncident',
    'StaffPerformance',
    'StaffPayroll',
    'ConsumerMenu',
    'ConsumerOrder',
    'ConsumerFulfillment',
    'ConsumerAuth',
    'ConsumerLoyaltyProgram',
    'Recipe',
    'RecipeCosting',
    'RecipeImpact',
    'SupplierLoyaltyProgram',
    'SupplierGrowth',
    'PriceIntelligence',
  ],
  keepUnusedDataFor: 120,
  refetchOnFocus: false,
  endpoints: () => ({}),
})
