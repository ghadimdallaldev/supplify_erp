import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAppSelector, useAppDispatch } from '../hooks/redux'
import {
  useLogoutMutation,
  useGetEntitlementsQuery,
  useRecordConversionEventMutation,
  api,
} from '../services/api'
import { openBrowseUpgrade } from '../lib/openBrowseUpgrade'
import { Button } from './ui/button'
import { ChevronRight, TrendingUp, Settings, Menu, Search, LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { BranchSwitcher } from './BranchSwitcher'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useImpersonation } from '../hooks/useImpersonation'
import { usePermissions } from '../hooks/usePermissions'
import { CommandPalette } from './search/CommandPalette'
import { resolveHeaderContextAction } from './headerContextAction'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import { Plus } from 'lucide-react'
import { HeaderNotifications } from './HeaderNotifications'
import { useWorkspaceNavigation } from './sidebar/useWorkspaceNavigation'

const PAGE_NAMES: Record<string, string> = {
  '/app/dashboard': 'dashboard',
  '/app/command-center': 'commandCenter',
  '/app/run-sheet': 'runSheet',
  '/app/orders': 'orders',
  '/app/products': 'products',
  '/app/my-prices': 'myPrices',
  '/app/recipes': 'recipes',
  '/app/recipe-costing': 'recipeCosting',
  '/app/price-intelligence': 'priceIntelligence',
  '/app/fulfillment': 'fulfillment',
  '/app/restaurants': 'restaurants',
  '/app/suppliers': 'suppliers',
  '/app/cart': 'cart',
  '/app/quick-lists': 'quickLists',
  '/app/reservations': 'reservations',
  '/app/receiving': 'receiving',
  '/app/staff': 'staff',
  '/app/restaurant-inventory': 'inventory',
  '/app/invoices': 'invoices',
  '/app/chat': 'chat',
  '/app/settings': 'settings',
  '/app/admin': 'platform',
  '/app/admin/suppliers': 'supplierAdmin',
  '/app/admin/restaurants': 'restaurantAdmin',
  '/app/reports': 'reports',
  '/app/disputes': 'disputes',
  '/app/deals': 'deals',
  '/app/promotions': 'promotions',
  '/app/loyalty': 'loyaltyProgram',
  '/app/consumer-menu': 'guestMenu',
  '/app/consumer-orders': 'guestOrders',
  '/app/consumer-loyalty': 'guestRewards',
  '/app/contract-pricing': 'contractPricing',
  '/app/quote-requests/supplier': 'quoteInbox',
  '/app/quote-requests': 'quoteRequests',
  '/app/driver-deliveries': 'myDeliveries',
  '/app/onboarding': 'onboarding',
  '/app/org': 'organization',
  '/app/inventory': 'inventory',
  '/app/supplier-settings': 'supplierSettings',
  '/app/customer-growth': 'customerGrowth',
}

export function Header({
  onOpenMobileNav,
  mobileNavOpen,
}: { onOpenMobileNav?: (trigger: HTMLButtonElement) => void; mobileNavOpen?: boolean } = {}) {
  const { t } = useTranslation(['navigation', 'common'])
  const { user } = useAppSelector((state) => state.auth)
  const {
    isImpersonating,
    isPlatformAdmin,
    isEffectiveSupplier,
    isEffectiveRestaurant,
    shouldLoadTenantEntitlements,
  } = useImpersonation()
  const { can } = usePermissions()
  const dispatch = useAppDispatch()
  const location = useLocation()
  const [logout] = useLogoutMutation()
  const [commandOpen, setCommandOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const navigate = useNavigate()
  const [recordConversionEvent] = useRecordConversionEventMutation()
  const { data: entitlementsData } = useGetEntitlementsQuery(undefined, {
    skip: !shouldLoadTenantEntitlements,
  })
  const blockedCountLast7d = useAppSelector((state) => state.monetization.blockedCountLast7d)

  const e = entitlementsData?.entitlements
  const sections = useWorkspaceNavigation(e)
  const limits = e?.limits ?? {}
  const usage = e?.usage ?? {}
  const usagePressure = Object.entries(limits)
    .filter(([_, limit]) => limit != null && limit !== -1)
    .map(([key]) => {
      const current = usage[key] ?? 0
      const limit = limits[key] as number
      const pct = limit > 0 ? (current / limit) * 100 : 0
      return { key, pct, current, limit }
    })
    .filter(({ pct }) => pct >= 80)
    .slice(0, 3)
  const showUpgrade = (!isPlatformAdmin || isImpersonating) && user?.role !== 'PENDING'
  const isAdminPortalRoute =
    isPlatformAdmin && !isImpersonating && location.pathname.startsWith('/app/admin')
  const hasUrgency = usagePressure.length > 0 || (blockedCountLast7d ?? 0) >= 1
  const settingsPlanTab = isEffectiveSupplier
    ? '/app/settings?tab=plan'
    : '/app/settings?tab=subscription'

  const handleNavUpgrade = () => {
    const trigger =
      usagePressure.length > 0
        ? 'near_limit'
        : (blockedCountLast7d ?? 0) >= 1
          ? 'blocked'
          : 'browse'
    recordConversionEvent({
      eventType: 'OPEN_UPGRADE',
      metadata: { source: 'nav_upgrade_cta', trigger },
    }).catch(() => {})
    openBrowseUpgrade(dispatch, {
      currentPlan: e?.plan?.name ?? null,
      upgradeUrl: settingsPlanTab,
    })
  }

  const handleLogout = async () => {
    try {
      const { stopAuthSessionRefresh } = await import('../lib/authSessionRefresh')
      stopAuthSessionRefresh()
      const data = await logout().unwrap()
      dispatch(api.util.resetApiState())
      toast.success(t('header.loggedOutSuccess'))
      if (data?.keycloakLogoutUrl) {
        window.location.href = data.keycloakLogoutUrl
      } else {
        window.location.href = '/login'
      }
    } catch (error) {
      toast.error(t('header.logoutFailed'))
    }
  }

  const pageKey =
    PAGE_NAMES[location.pathname] ??
    Object.entries(PAGE_NAMES).find(([key]) => location.pathname.startsWith(key + '/'))?.[1] ??
    'dashboard'
  const pageName = t(pageKey, { ns: 'navigation', defaultValue: pageKey })

  const contextAction = resolveHeaderContextAction(
    location.pathname,
    can,
    isEffectiveSupplier,
    isEffectiveRestaurant
  )
  const contextActionLabel = contextAction
    ? t(contextAction.labelKey, {
        ns: contextAction.namespace,
        defaultValue: contextAction.labelKey,
      })
    : null

  const initials = (user?.displayName || user?.email || 'U')
    .split(/[\s@]/)
    .filter(Boolean)
    .map((w: string) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <header
      data-testid="header"
      className="workspace-topbar flex min-h-14 shrink-0 items-center gap-2 border-b border-[var(--app-border)] px-3 pt-[env(safe-area-inset-top)] sm:gap-3 sm:px-4 xl:px-6"
    >
      {onOpenMobileNav && !isAdminPortalRoute && (
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--app-bg-subtle)] hover:text-[var(--text)] lg:hidden"
          aria-label={t('openMenu')}
          aria-controls="workspace-sidebar"
          aria-expanded={mobileNavOpen}
          onClick={(event) => onOpenMobileNav(event.currentTarget)}
        >
          <Menu size={18} />
        </button>
      )}

      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex min-w-0 items-center gap-2 text-sm">
          {user?.workspace?.tenantName && (
            <>
              <span className="hidden max-w-36 truncate font-medium text-[var(--text-muted)] xl:inline">
                {user.workspace.tenantName}
              </span>
              <ChevronRight
                size={13}
                className="hidden shrink-0 text-[var(--text-muted)] xl:block rtl:rotate-180"
                aria-hidden
              />
            </>
          )}
          <span className="truncate font-semibold text-[var(--text)]" aria-current="page">
            {pageName}
          </span>
        </div>
        {location.pathname !== '/app/orders' && contextAction && contextActionLabel && (
          <Button
            asChild
            size="sm"
            className="hidden shrink-0 md:inline-flex"
            style={{ background: 'var(--brand)', borderColor: 'var(--brand)', color: '#fff' }}
          >
            <Link to={contextAction.href} data-testid="header-context-action">
              <Plus className="me-1.5" style={{ width: 14, height: 14 }} aria-hidden />
              {contextActionLabel}
            </Link>
          </Button>
        )}
      </div>

      {/* Right side controls */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <div className="hidden md:block">
          <BranchSwitcher />
        </div>

        {showUpgrade && (
          <>
            <Button
              variant={hasUrgency ? 'default' : 'outline'}
              size="sm"
              onClick={handleNavUpgrade}
              className="relative hidden min-h-9 sm:inline-flex"
              style={
                hasUrgency
                  ? { background: 'var(--brand)', borderColor: 'var(--brand)', color: '#fff' }
                  : { borderColor: 'var(--app-border-mid)', color: 'var(--text-mid)' }
              }
            >
              <TrendingUp className="me-1" style={{ width: 14, height: 14 }} />
              {hasUrgency ? t('header.upgrade') : t('header.plans')}
              {hasUrgency && (
                <span className="absolute -top-0.5 -end-0.5 h-2 w-2 rounded-full border-2 border-[var(--surface)] bg-[var(--amber-mid)]" />
              )}
            </Button>
            <button
              type="button"
              className="relative flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--app-bg-subtle)] hover:text-[var(--text)] sm:hidden"
              aria-label={hasUrgency ? t('header.upgradePlan') : t('header.viewPlans')}
              onClick={handleNavUpgrade}
            >
              <TrendingUp size={16} className={hasUrgency ? 'text-[var(--brand)]' : undefined} />
              {hasUrgency && (
                <span className="absolute end-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--amber-mid)]" />
              )}
            </button>
          </>
        )}

        {/* Command palette */}
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--app-bg-subtle)] hover:text-[var(--text)] md:hidden"
          aria-label={t('header.openCommandPalette')}
          aria-haspopup="dialog"
          onClick={() => setCommandOpen(true)}
        >
          <Search size={16} />
        </button>
        <button
          type="button"
          className="workspace-command-trigger hidden h-9 min-w-[8rem] items-center gap-2 rounded-lg border px-2.5 text-start md:flex xl:min-w-[12rem]"
          aria-label={t('header.openCommandPalette')}
          aria-haspopup="dialog"
          onClick={() => setCommandOpen(true)}
        >
          <Search size={15} className="shrink-0 text-[var(--text-muted)]" aria-hidden />
          <span className="flex-1 text-xs text-[var(--text-muted)]">
            {t('command.searchPages')}
          </span>
          <kbd className="workspace-keycap hidden lg:inline">
            {/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}
          </kbd>
        </button>

        <CommandPalette
          open={commandOpen}
          onOpenChange={setCommandOpen}
          sections={sections}
          shortcutDisabled={mobileNavOpen}
        />

        <HeaderNotifications isSupplier={isEffectiveSupplier} />

        <Popover open={userMenuOpen} onOpenChange={setUserMenuOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              data-testid="user-menu-trigger"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--app-border-mid)] bg-[var(--app-bg-subtle)] text-[11px] font-semibold text-[var(--text-mid)] transition-colors hover:bg-[var(--surface-mid)]"
              aria-label={t('header.openUserMenu', {
                name: user?.displayName || user?.email || '',
              })}
            >
              {initials}
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-56 p-0">
            <div className="border-b border-[var(--app-border)] px-3 py-2.5">
              <p className="truncate text-sm font-semibold text-[var(--text)]">
                {user?.displayName || user?.email}
              </p>
              {user?.displayName && user?.email && (
                <p className="truncate text-xs text-[var(--text-muted)]">{user.email}</p>
              )}
            </div>
            <div className="p-1">
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm text-[var(--text)] transition-colors hover:bg-[var(--app-bg-subtle)]"
                onClick={() => {
                  setUserMenuOpen(false)
                  navigate('/app/settings')
                }}
              >
                <Settings size={15} className="shrink-0 text-[var(--text-muted)]" />
                {t('settings')}
              </button>
            </div>
            <div className="border-t border-[var(--app-border)] px-3 py-2.5">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
                {t('language.switch', { ns: 'common' })}
              </p>
              <LanguageSwitcher compact />
            </div>
            <div className="border-t border-[var(--app-border)] p-1">
              <button
                type="button"
                data-testid="logout-button"
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm text-[var(--red)] transition-colors hover:bg-[var(--app-bg-subtle)]"
                onClick={() => {
                  setUserMenuOpen(false)
                  void handleLogout()
                }}
              >
                <LogOut size={15} className="shrink-0" />
                {t('header.logout')}
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  )
}
