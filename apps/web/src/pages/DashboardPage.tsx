import { Link, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import {
  useGetDashboardSummaryQuery,
  useGetReorderSuggestionsQuery,
  useGetExpirySummaryQuery,
  useGetReorderRemindersQuery,
  useGetSupplierAtRiskOrdersQuery,
  useGetInvoiceAnalyticsQuery,
  useGetQuickListsQuery,
  useAddItemToQuickListMutation,
  useGetEntitlementsQuery,
} from '../services/api'
import { usePermissions } from '../hooks/usePermissions'
import { ContentReveal, Skeleton } from '../components/ui/skeleton'
import { ErrorState } from '../components/ui/error-state'
import { Button } from '../components/ui/button'
import {
  ShoppingCart,
  Users,
  Building2,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Plus,
  Inbox,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ensureNamespace } from '../i18n'
import { formatDate } from '../i18n/formatters'
import { useAppSelector } from '../hooks/redux'
import { useImpersonation } from '../hooks/useImpersonation'
import { useWorkspaceRole } from '../hooks/useWorkspaceRole'
import {
  featureEnabled,
  smartReorderHasForecast,
  warehousesFeatureEnabled,
} from '../lib/planLimits'
import { canUseFinanceInvoices } from '../lib/planFeatureGates'
import {
  getRestaurantDashboardLayout,
  shouldShowDashboardCalendar,
} from '../lib/workspaceRoleProfile'
import { formatCurrency } from '../utils/format'
import { PageShell } from '../components/ui/page-shell'
import {
  DASHBOARD_CALENDAR_EXTRA_GAP,
  buildOrderSpendTrend,
  resolvePersonaKpiValue,
  SPEND_TREND_DAYS,
  type KpiCardProps,
  type SpendTrendPeriodDays,
} from '../components/dashboard/dashboardShared'
import { DashboardLoading } from '../components/dashboard/DashboardLoading'
import { WorkspaceGuide, type WorkspaceGuideStep } from '../components/dashboard/WorkspaceGuide'
import { DashboardKpiStrip } from '../components/dashboard/DashboardKpiStrip'
import '../components/dashboard/dashboard.css'
import { LazyDashboardWidgetGrid } from '../components/dashboard/lazyDashboardWidgets'

const CalendarView = lazy(() =>
  import('../components/CalendarView').then((m) => ({ default: m.CalendarView }))
)

export function DashboardPage() {
  const { t } = useTranslation('dashboard')

  useEffect(() => {
    void ensureNamespace('dashboard')
  }, [])
  const { user } = useAppSelector((state) => state.auth)
  const {
    isImpersonating,
    isPlatformAdmin,
    isEffectiveRestaurant,
    isEffectiveSupplier,
    effectiveRole,
    shouldLoadTenantEntitlements,
  } = useImpersonation()
  const { isDriverRole, persona } = useWorkspaceRole()
  const { can } = usePermissions()
  const isAdminNotImpersonating = isPlatformAdmin && !isImpersonating
  const skipDashboardData = isAdminNotImpersonating || isDriverRole
  const {
    data: summary,
    isLoading,
    error,
    refetch,
  } = useGetDashboardSummaryQuery(undefined, {
    skip: skipDashboardData,
  })
  const stats = summary?.stats

  const isRestaurant = isEffectiveRestaurant
  const isSupplier = isEffectiveSupplier
  const tenantType = isRestaurant ? 'RESTAURANT' : isSupplier ? 'SUPPLIER' : null
  const showDashboardCalendar = shouldShowDashboardCalendar(persona, tenantType, can)
  const [calendarReady, setCalendarReady] = useState(false)
  useEffect(() => {
    if (!showDashboardCalendar) {
      setCalendarReady(false)
      return
    }
    let cancelled = false
    const enable = () => {
      if (!cancelled) setCalendarReady(true)
    }
    if (typeof requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(enable, { timeout: 900 })
      return () => {
        cancelled = true
        window.cancelIdleCallback(idleId)
      }
    }
    const timer = window.setTimeout(enable, 150)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [showDashboardCalendar])
  const restaurantLayout =
    isRestaurant && persona.restaurantDashboardMode
      ? getRestaurantDashboardLayout(persona.restaurantDashboardMode, can, persona.readOnly)
      : null
  const showRestaurantSection = (flag: keyof NonNullable<typeof restaurantLayout>) =>
    !isRestaurant || !restaurantLayout || restaurantLayout[flag]

  const { data: entitlementsData } = useGetEntitlementsQuery(undefined, {
    skip: !shouldLoadTenantEntitlements,
  })
  const smartReorderFeatureValue = entitlementsData?.entitlements?.features?.smart_reorder
  const smartReorderEnabled = featureEnabled(smartReorderFeatureValue)
  // Provider-backed forecast capability; use the same gate as POST .../ai-recommend.
  const smartReorderAiRecommendEligible = smartReorderHasForecast(smartReorderFeatureValue)
  const { data: reorderSuggestions } = useGetReorderSuggestionsQuery(undefined, {
    skip: !isRestaurant || !smartReorderEnabled || !showRestaurantSection('showReorderAlerts'),
  })
  const inventoryMgmtEnabled = featureEnabled(
    entitlementsData?.entitlements?.features?.inventory_management
  )
  const { data: expirySummaryData } = useGetExpirySummaryQuery(undefined, {
    skip: !isRestaurant || !inventoryMgmtEnabled || !showRestaurantSection('showExpiry'),
  })
  const { data: reorderRemindersData } = useGetReorderRemindersQuery(undefined, {
    skip: !isRestaurant || !smartReorderEnabled || !showRestaurantSection('showReorderReminders'),
  })
  const { data: atRiskData } = useGetSupplierAtRiskOrdersQuery(undefined, {
    skip: !isSupplier || !smartReorderEnabled,
  })
  const { data: quickListsData } = useGetQuickListsQuery(undefined, {
    skip:
      !isRestaurant ||
      !smartReorderEnabled ||
      !showRestaurantSection('showReorderAlerts') ||
      !restaurantLayout?.allowReorderActions,
  })
  const [addItemToQuickList] = useAddItemToQuickListMutation()
  const [addingSuggestionId, setAddingSuggestionId] = useState<string | null>(null)
  const financeInvoicesEnabled = canUseFinanceInvoices(entitlementsData?.entitlements)
  const [periodDays, setPeriodDays] = useState<SpendTrendPeriodDays>(SPEND_TREND_DAYS)
  const { data: invoiceAnalytics } = useGetInvoiceAnalyticsQuery(
    { period: periodDays },
    {
      skip: !isRestaurant || !financeInvoicesEnabled || !showRestaurantSection('showSpendTrend'),
    }
  )
  const firstName =
    (user?.displayName || user?.email || '').split(/[\s@]/)[0] || t('greeting.fallbackName')

  const now = new Date()
  const hour = now.getHours()
  const greeting =
    hour < 12 ? t('greeting.morning') : hour < 17 ? t('greeting.afternoon') : t('greeting.evening')
  const formattedDate = formatDate(now, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  if (isAdminNotImpersonating) {
    return <Navigate to="/app/admin" replace />
  }

  if (isDriverRole) {
    return <Navigate to="/app/driver-deliveries" replace />
  }

  if (!persona.dashboard) {
    return <Navigate to={persona.homePath} replace />
  }

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return (
      <PageShell data-testid="dashboard-page" maxWidth="wide">
        <ErrorState
          title={t('error.loadFailed')}
          description={t('error.refreshHint')}
          icon={<AlertTriangle className="h-10 w-10" aria-hidden />}
          action={
            <Button variant="outline" onClick={() => refetch()}>
              {t('error.retry', { defaultValue: 'Try again' })}
            </Button>
          }
        />
      </PageShell>
    )
  }

  // ── Derived data ─────────────────────────────────────────────────────────
  const orders = (summary?.recentOrders || []).slice(0, 7)

  const invoiceSpendTrend = Array.isArray(invoiceAnalytics?.points)
    ? invoiceAnalytics.points.map((p: any) => ({
        name: p.date?.slice(5) || '',
        value: Number(p.total) || 0,
      }))
    : []
  const orderSpendTrend = summary?.spendTrend?.length
    ? summary.spendTrend
    : buildOrderSpendTrend(orders, SPEND_TREND_DAYS)
  const spendTrendSource: 'invoices' | 'orders' | null =
    invoiceSpendTrend.length > 0 ? 'invoices' : orderSpendTrend.length > 0 ? 'orders' : null
  const spendTrend = spendTrendSource === 'invoices' ? invoiceSpendTrend : orderSpendTrend
  const spendTrendPeriodTotal = spendTrend.reduce((sum, p) => sum + p.value, 0)
  const lowStockItems = summary?.lowStockPreview || []

  // ── KPI definitions ──────────────────────────────────────────────────────
  const supplierKpis: KpiCardProps[] = [
    {
      kpiKey: 'revenue',
      label: t('kpi.supplier.revenue.label'),
      value:
        typeof stats?.totalRevenue === 'number'
          ? formatCurrency(stats.totalRevenue)
          : t('kpi.zeroCurrency'),
      iconBg: 'var(--brand-pale)',
      iconColor: 'var(--brand)',
      Icon: DollarSign,
      meta: t('kpi.supplier.revenue.meta'),
    },
    {
      kpiKey: 'orders',
      label: t('kpi.supplier.orders.label'),
      value: stats?.totalOrders ?? 0,
      iconBg: 'var(--mint-pale)',
      iconColor: 'var(--mint)',
      Icon: ShoppingCart,
      meta: t('kpi.supplier.orders.meta'),
    },
    {
      kpiKey: 'pending',
      label: t('kpi.supplier.pending.label'),
      value: stats?.pendingOrders ?? 0,
      iconBg: 'var(--amber-pale)',
      iconColor: 'var(--amber)',
      Icon: TrendingUp,
      meta: t('kpi.supplier.pending.meta'),
    },
    {
      kpiKey: 'counterpart',
      label: t('kpi.supplier.counterpart.label'),
      value: stats?.totalRestaurants ?? 0,
      iconBg: 'var(--brand-pale)',
      iconColor: 'var(--brand)',
      Icon: Users,
      meta: t('kpi.supplier.counterpart.meta'),
    },
  ]

  const restaurantKpis: KpiCardProps[] = [
    {
      kpiKey: 'revenue',
      label: t('kpi.restaurant.revenue.label'),
      value:
        typeof stats?.totalSpent === 'number'
          ? formatCurrency(stats.totalSpent)
          : t('kpi.zeroCurrency'),
      iconBg: 'var(--brand-pale)',
      iconColor: 'var(--brand)',
      Icon: DollarSign,
      meta: t('kpi.restaurant.revenue.meta'),
    },
    {
      kpiKey: 'orders',
      label: t('kpi.restaurant.orders.label'),
      value: stats?.totalOrders ?? 0,
      iconBg: 'var(--mint-pale)',
      iconColor: 'var(--mint)',
      Icon: ShoppingCart,
      meta: t('kpi.restaurant.orders.meta'),
    },
    {
      kpiKey: 'pending',
      label: t('kpi.restaurant.pending.label'),
      value: stats?.pendingOrders ?? 0,
      iconBg: 'var(--amber-pale)',
      iconColor: 'var(--amber)',
      Icon: TrendingUp,
      meta: t('kpi.restaurant.pending.meta'),
    },
    {
      kpiKey: 'counterpart',
      label: t('kpi.restaurant.counterpart.label'),
      value: stats?.totalSuppliers ?? 0,
      iconBg: 'var(--brand-pale)',
      iconColor: 'var(--brand)',
      Icon: Building2,
      meta: t('kpi.restaurant.counterpart.meta'),
    },
  ]

  const baseKpis = isSupplier ? supplierKpis : restaurantKpis
  const dashboardConfig = persona.dashboard
  const kpis = dashboardConfig
    ? baseKpis
        .filter((kpi) => dashboardConfig.kpiKeys.includes(kpi.kpiKey))
        .map((kpi) => {
          const override = dashboardConfig.kpiLabels[kpi.kpiKey]
          const personaValue = resolvePersonaKpiValue(
            persona.id,
            kpi.kpiKey,
            stats,
            formatCurrency,
            t('kpi.zeroCurrency')
          )
          return {
            ...kpi,
            ...(override ? { label: override.label, meta: override.meta } : {}),
            ...(personaValue !== undefined ? { value: personaValue } : {}),
          }
        })
    : baseKpis

  const guideSteps: WorkspaceGuideStep[] = []
  const guideScope = user?.workspace
    ? JSON.stringify([
        user.id,
        user.workspace.tenantId,
        effectiveRole,
        user.workspace.roleName,
        user.warehouseAccess?.mode,
        [...(user.warehouseAccess?.warehouseIds ?? [])].sort(),
      ])
    : null
  const canConfigure = !persona.readOnly && can('SETTINGS_MANAGE') && can('SETTINGS_VIEW')
  const guideVariant = canConfigure ? (isRestaurant ? 'restaurant' : 'supplier') : 'staff'
  if (isRestaurant) {
    if (canConfigure) {
      guideSteps.push(
        { id: 'profile', to: '/app/onboarding?tab=profile' },
        { id: 'branches', to: '/app/onboarding?tab=branches' }
      )
    }
    if (can('CATALOG_VIEW') || can('ORDERS_VIEW')) {
      guideSteps.push({ id: 'suppliers', to: '/app/suppliers' })
    }
    if (
      can('ORDERS_VIEW') &&
      can('ORDERS_CREATE') &&
      featureEnabled(entitlementsData?.entitlements?.features?.quick_lists)
    ) {
      guideSteps.push({ id: 'lists', to: '/app/quick-lists' })
    }
  } else if (isSupplier) {
    if (canConfigure && user?.warehouseAccess?.mode !== 'assigned') {
      guideSteps.push({ id: 'profile', to: '/app/supplier-settings?tab=profile' })
      if (can('WAREHOUSES_VIEW') && warehousesFeatureEnabled(entitlementsData?.entitlements)) {
        guideSteps.push({ id: 'warehouses', to: '/app/supplier-settings?tab=warehouses' })
      }
    }
    if (can('CATALOG_VIEW') || can('ORDERS_VIEW')) {
      guideSteps.push({
        id: 'catalog',
        to: '/app/products',
        saved: Number(stats?.totalProducts) > 0,
      })
    }
    if (can('FULFILLMENT_VIEW') || can('FULFILLMENT_MANAGE')) {
      guideSteps.push({ id: 'fulfillment', to: '/app/fulfillment' })
    }
  }
  if (can('ORDERS_VIEW')) guideSteps.push({ id: 'orders', to: '/app/orders' })

  // ── Header status line: what needs attention right now ───────────────────
  const statusScope = isSupplier ? 'supplier' : 'restaurant'
  const pendingNow = Number(stats?.pendingOrders) || 0
  const hasActivity = Number(stats?.totalOrders) > 0
  const statusTone = pendingNow > 0 ? 'active' : hasActivity ? 'clear' : 'fresh'
  const statusText =
    statusTone === 'active'
      ? pendingNow === 1
        ? t(`header.${statusScope}.pendingOne`)
        : t(`header.${statusScope}.pendingMany`, { count: pendingNow })
      : t(`header.${statusScope}.${statusTone}`)
  const primaryAction =
    isRestaurant && can('ORDERS_CREATE') && !persona.readOnly
      ? { to: '/app/products', label: t('header.newOrder'), Icon: Plus }
      : can('ORDERS_VIEW')
        ? { to: '/app/orders', label: t('header.openOrders'), Icon: Inbox }
        : null

  return (
    <ContentReveal>
      <PageShell data-testid="dashboard-page" maxWidth="wide">
        {persona.readOnly && (
          <p
            className="m-0 rounded-lg border border-[var(--app-border)] bg-[var(--brand-ultra)] px-3 py-2.5 text-xs text-[var(--text-muted)]"
            role="status"
          >
            {t('readOnlyWorkspace', { roleLabel: persona.roleLabel })}
          </p>
        )}

        <div className="dashboard-top">
          <div className="dashboard-greeting">
            <h1>{t('greeting.withName', { greeting, name: firstName })}</h1>
            <p className="dashboard-status">
              <span className="dashboard-status-live" data-tone={statusTone}>
                <span className="dashboard-status-dot" aria-hidden />
                {statusText}
              </span>
              <span className="dashboard-status-sep" aria-hidden>
                ·
              </span>
              <span>{formattedDate}</span>
            </p>
          </div>

          {primaryAction && (
            <div className="dashboard-actions">
              <Button asChild className="gap-2">
                <Link to={primaryAction.to}>
                  <primaryAction.Icon size={16} aria-hidden />
                  {primaryAction.label}
                </Link>
              </Button>
            </div>
          )}

          {guideScope && !isImpersonating && (isRestaurant || isSupplier) && (
            <WorkspaceGuide
              key={guideScope}
              scope={guideScope}
              variant={guideVariant}
              steps={guideSteps}
              firstRun={
                canConfigure &&
                (isRestaurant ? stats?.totalOrders === 0 : stats?.totalProducts === 0)
              }
            />
          )}
        </div>

        <DashboardKpiStrip kpis={kpis} />

        <Suspense
          fallback={
            <div className="dashboard-content-grid">
              <Skeleton className="h-64 rounded-md" />
              <Skeleton className="h-64 rounded-md" />
              <Skeleton className="h-64 rounded-md" />
            </div>
          }
        >
          <LazyDashboardWidgetGrid
            isRestaurant={isRestaurant}
            isSupplier={isSupplier}
            showRestaurantSection={showRestaurantSection}
            orders={orders}
            stats={stats}
            spendTrend={spendTrend}
            spendTrendSource={spendTrendSource}
            spendTrendPeriodTotal={spendTrendPeriodTotal}
            periodDays={financeInvoicesEnabled ? periodDays : SPEND_TREND_DAYS}
            onPeriodDaysChange={financeInvoicesEnabled ? setPeriodDays : undefined}
            financeInvoicesEnabled={financeInvoicesEnabled}
            lowStockItems={lowStockItems}
            smartReorderEnabled={smartReorderEnabled}
            smartReorderAiRecommendEligible={smartReorderAiRecommendEligible}
            inventoryMgmtEnabled={inventoryMgmtEnabled}
            reorderSuggestions={reorderSuggestions}
            reorderRemindersData={reorderRemindersData}
            expirySummaryData={expirySummaryData}
            atRiskData={atRiskData}
            quickListsData={quickListsData}
            addingSuggestionId={addingSuggestionId}
            setAddingSuggestionId={setAddingSuggestionId}
            addItemToQuickList={addItemToQuickList}
            restaurantLayout={restaurantLayout}
          />
        </Suspense>

        {showDashboardCalendar && calendarReady && (
          <div className="min-w-0" style={{ marginTop: DASHBOARD_CALENDAR_EXTRA_GAP }}>
            <Suspense
              fallback={
                <div className="p-6">
                  <Skeleton className="h-8 w-48 mb-4" />
                  <Skeleton className="h-64 w-full" />
                </div>
              }
            >
              <CalendarView
                role={
                  effectiveRole === 'ADMIN' ||
                  effectiveRole === 'RESTAURANT' ||
                  effectiveRole === 'SUPPLIER'
                    ? effectiveRole
                    : null
                }
                isAdmin={user?.role === 'ADMIN'}
              />
            </Suspense>
          </div>
        )}
      </PageShell>
    </ContentReveal>
  )
}
