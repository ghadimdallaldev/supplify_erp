import { useState } from 'react'
import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { useAppSelector } from '../hooks/redux'
import { usePermissions } from '../hooks/usePermissions'
import { useWorkspaceRole } from '../hooks/useWorkspaceRole'
import { useNotificationBadge } from '../hooks/useNotificationBadge'
import {
  useGetDashboardSummaryQuery,
  useGetEntitlementsQuery,
  useGetDisputesQuery,
  useGetIncomingDisputesQuery,
} from '../services/api'
import { useImpersonation } from '../hooks/useImpersonation'
import { SupplifyLogo } from './SupplifyLogo'
import { BranchSwitcher } from './BranchSwitcher'
import { getOrderUsageBadge, isEntitlementFeatureEnabled } from '../lib/planLimits'
import { countActiveDisputes } from '../lib/disputeHelpers'
import { formatPlanDisplayName } from '../lib/planComparison'
import { cn } from '../lib/utils'
import { useWorkspaceNavigation } from './sidebar/useWorkspaceNavigation'
import { SidebarNavSection } from './sidebar/SidebarNavSection'

const COLLAPSED_KEY = 'supplify.workspace.sidebarCollapsed'

function readCollapsed() {
  try {
    return window.localStorage.getItem(COLLAPSED_KEY) === '1'
  } catch {
    return false
  }
}

export function Sidebar({
  mobileOpen = false,
  onMobileClose,
}: {
  mobileOpen?: boolean
  onMobileClose?: () => void
} = {}) {
  const { t } = useTranslation('navigation')
  const location = useLocation()
  const { user } = useAppSelector((state) => state.auth)
  const { can } = usePermissions()
  const { isDriverRole } = useWorkspaceRole()
  const [collapsed, setCollapsed] = useState(readCollapsed)
  const {
    isImpersonating,
    isEffectiveRestaurant,
    isEffectiveSupplier,
    isPlatformAdmin,
    shouldLoadTenantEntitlements,
  } = useImpersonation()
  const { data: entitlementsData } = useGetEntitlementsQuery(undefined, {
    skip: !shouldLoadTenantEntitlements,
  })
  const skipNavBadges = (isPlatformAdmin && !isImpersonating) || isDriverRole
  const { data: summaryData } = useGetDashboardSummaryQuery(undefined, {
    skip: skipNavBadges,
    refetchOnMountOrArgChange: false,
    refetchOnFocus: false,
  })
  const { unreadCount: notificationUnreadCount } = useNotificationBadge({ includeList: false })

  const isSupplier = isEffectiveSupplier
  const isRestaurant = isEffectiveRestaurant

  const pendingOrders = Number(summaryData?.stats?.pendingOrders) || 0
  const unreadCount = notificationUnreadCount
  const planLabel = entitlementsData?.entitlements?.plan?.name ?? ''
  const planCode = (entitlementsData?.entitlements?.plan?.code ?? 'free').toLowerCase()
  const disputesEnabled = isEntitlementFeatureEnabled(
    entitlementsData?.entitlements,
    'disputes_returns'
  )
  // Badge only — no polling. Disputes pages own live refresh.
  const { data: restaurantDisputesData } = useGetDisputesQuery(undefined, {
    skip: !disputesEnabled || isSupplier || !user,
    refetchOnMountOrArgChange: false,
    refetchOnFocus: false,
  })
  const { data: supplierDisputesData } = useGetIncomingDisputesQuery(undefined, {
    skip: !disputesEnabled || !isSupplier || !user || isDriverRole || !can('FULFILLMENT_VIEW'),
    refetchOnMountOrArgChange: false,
    refetchOnFocus: false,
  })
  const activeDisputeCount = countActiveDisputes(
    (isSupplier ? supplierDisputesData?.disputes : restaurantDisputesData?.disputes) ?? []
  )
  const orderUsageBadge = getOrderUsageBadge(entitlementsData?.entitlements)
  const sections = useWorkspaceNavigation(entitlementsData?.entitlements)

  function toggleCollapsed() {
    const next = !collapsed
    setCollapsed(next)
    try {
      window.localStorage.setItem(COLLAPSED_KEY, next ? '1' : '0')
    } catch {
      // A blocked storage policy only affects persistence.
    }
  }

  const initials = (user?.displayName || user?.email || 'U')
    .split(/[\s@]/)
    .filter(Boolean)
    .map((w: string) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const roleKey = user?.role?.toLowerCase()
  const roleLabel = roleKey ? t(`role.${roleKey}`, { defaultValue: roleKey }) : ''

  const badgeContext = {
    pendingOrders,
    unreadCount,
    activeDisputeCount,
    orderUsageBadge,
    showOrderUsageOnCart: isRestaurant,
  }

  return (
    <aside
      id="workspace-sidebar"
      data-testid="sidebar"
      data-collapsed={collapsed}
      aria-label={t('sidebar.mainNavAriaLabel')}
      tabIndex={-1}
      className={[
        'workspace-sidebar flex h-dvh shrink-0 flex-col border-e border-[var(--app-border)] font-sans',
        'fixed inset-y-0 start-0 z-50 w-[min(100vw-3rem,16rem)] lg:sticky lg:w-56 lg:translate-x-0 xl:w-[15rem]',
        'motion-safe:transition-transform motion-safe:duration-200',
        mobileOpen
          ? 'translate-x-0'
          : 'max-lg:invisible max-lg:-translate-x-full max-lg:rtl:translate-x-full',
      ].join(' ')}
    >
      <div className="workspace-sidebar-brand flex min-h-14 shrink-0 items-center gap-2 border-b border-[var(--app-border)] px-3">
        <span aria-hidden="true">
          <SupplifyLogo size={28} variant="mark" />
        </span>
        <span className="workspace-sidebar-wordmark flex-1 text-base font-bold tracking-tight text-[var(--text)]">
          Supplify
        </span>
        {onMobileClose && (
          <button
            type="button"
            className="workspace-header-icon lg:hidden"
            onClick={onMobileClose}
            aria-label={t('sidebar.close')}
          >
            <X size={17} aria-hidden />
          </button>
        )}
        <button
          type="button"
          className="workspace-sidebar-toggle erp-pressable hidden size-8 shrink-0 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-mid)] hover:text-[var(--text)] lg:inline-flex"
          aria-label={t(collapsed ? 'sidebar.expand' : 'sidebar.collapse')}
          aria-controls="workspace-sidebar-sections"
          title={t(collapsed ? 'sidebar.expand' : 'sidebar.collapse')}
          onClick={toggleCollapsed}
        >
          {collapsed ? (
            <PanelLeftOpen size={17} aria-hidden />
          ) : (
            <PanelLeftClose size={17} aria-hidden />
          )}
        </button>
      </div>

      <nav
        id="workspace-sidebar-sections"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 py-2"
        aria-label={t('sidebar.sectionsAriaLabel')}
      >
        {sections.map((section) => (
          <SidebarNavSection
            key={section.labelKey ?? section.label ?? section.items[0]?.href}
            section={section}
            pathname={location.pathname}
            badges={badgeContext}
            collapsed={collapsed}
            onNavigate={onMobileClose}
          />
        ))}
      </nav>

      <div className="border-t border-[var(--app-border)] p-3 lg:hidden [&>div]:max-w-none [&>div]:w-full [&_select]:max-w-none">
        <BranchSwitcher />
      </div>

      <div className="workspace-sidebar-account flex shrink-0 items-center gap-2 border-t border-[var(--app-border)] px-3.5 py-2.5">
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 6,
            border: '1px solid var(--app-border-mid)',
            background: 'var(--app-bg-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--text-mid)',
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div className="workspace-sidebar-identity min-w-0 flex-1">
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--text)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {user?.displayName || user?.email}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{roleLabel}</div>
        </div>
        {planLabel && (
          <span
            className={cn(
              'workspace-sidebar-identity shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-semibold',
              planCode === 'free'
                ? 'border-[var(--amber-mid)]/40 bg-[var(--amber-pale)] text-[var(--amber)]'
                : 'border-[var(--app-border)] bg-[var(--app-bg-subtle)] text-[var(--text-mid)]'
            )}
          >
            {formatPlanDisplayName(planCode, planLabel)}
          </span>
        )}
      </div>
    </aside>
  )
}
