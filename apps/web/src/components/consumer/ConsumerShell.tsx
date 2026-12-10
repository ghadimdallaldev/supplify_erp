import { Link, useLocation, useSearchParams } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Gift, Home, Menu, Search, User } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../lib/utils'
import { useConsumerAuth } from '../../contexts/ConsumerAuthContext'
import { useGetPublicConsumerStorefrontQuery } from '../../services/consumerApi'
import { getRestaurantOpenStatus } from '../../lib/consumerHours'
import { orderingStatusFromBranch } from '../../lib/consumerOrderingHours'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger } from '../ui/select'

type ConsumerShellProps = {
  slug: string
  children: ReactNode
  showBranchPicker?: boolean
  hideBottomNav?: boolean
}

const NAV_ITEMS = [
  {
    key: 'home',
    icon: Home,
    match: (path: string) => /\/order\/[^/]+\/?$/.test(path),
  },
  {
    key: 'menu',
    icon: Menu,
    match: (path: string) => path.includes('/menu'),
  },
  {
    key: 'track',
    icon: Search,
    match: (path: string) => path.includes('/track'),
  },
  {
    key: 'account',
    icon: User,
    match: (path: string) => path.includes('/account') || path.includes('/rewards'),
  },
] as const

export function ConsumerShell({
  slug,
  children,
  showBranchPicker = false,
  hideBottomNav = false,
}: ConsumerShellProps) {
  const location = useLocation()
  const { t } = useTranslation('consumer')
  const [searchParams, setSearchParams] = useSearchParams()
  const { isAuthenticated } = useConsumerAuth()
  const { data: storefront } = useGetPublicConsumerStorefrontQuery(slug, { skip: !slug })

  const branchId = searchParams.get('branchId') ?? ''
  const branches = storefront?.branches ?? []
  const restaurant = storefront?.restaurant
  const activeBranch = branches.find((b) => b.branchId === branchId) ?? branches[0]
  const orderingStatus = orderingStatusFromBranch(activeBranch)
  const openStatus = getRestaurantOpenStatus(restaurant?.operatingHours ?? null)

  const headerStatus = activeBranch
    ? {
        label:
          orderingStatus.mode === 'LIVE'
            ? t('shell.takingOrders')
            : orderingStatus.mode === 'PREORDER_ONLY'
              ? t('shell.preordersOpen')
              : t('shell.closed'),
        isPositive: orderingStatus.mode !== 'CLOSED',
        isPreorder: orderingStatus.mode === 'PREORDER_ONLY',
      }
    : {
        label: t(openStatus.isOpen ? 'shell.takingOrders' : 'shell.closed'),
        isPositive: openStatus.isOpen,
        isPreorder: false,
      }

  const branchSearch = branchId ? '?' + new URLSearchParams({ branchId }).toString() : ''
  const storePath = `/order/${slug}`
  const menuPath = `${storePath}/menu${branchSearch}`

  const handleBranchChange = (nextBranchId: string) => {
    const params = new URLSearchParams(searchParams)
    if (nextBranchId) params.set('branchId', nextBranchId)
    else params.delete('branchId')
    setSearchParams(params, { replace: true })
  }

  const isMinimal =
    location.pathname.includes('/checkout') || location.pathname.includes('/receipt/')

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 pwa-safe-top">
        <div className="glass-thin border-b">
          <div className="mx-auto flex max-w-content flex-wrap items-center gap-2 px-4 py-3 sm:gap-3">
            <div className="min-w-0 flex-1">
              <Link
                to={storePath + branchSearch}
                className="block truncate font-semibold text-[var(--text)]"
              >
                {restaurant?.name ?? t('shell.orderOnline')}
              </Link>
              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className={cn(
                    'text-xs font-medium',
                    headerStatus.isPositive &&
                      !headerStatus.isPreorder &&
                      'bg-[var(--mint-pale)] text-[var(--mint)]',
                    headerStatus.isPreorder && 'bg-[var(--amber-pale)] text-[var(--amber)]'
                  )}
                >
                  {headerStatus.label}
                </Badge>
                {openStatus.todayHours && (
                  <span className="text-xs text-muted-foreground">{openStatus.todayHours}</span>
                )}
              </div>
            </div>
            {showBranchPicker && branches.length > 1 && (
              <Select value={branchId || branches[0]?.branchId} onValueChange={handleBranchChange}>
                <SelectTrigger
                  aria-label={t('menu.branch')}
                  className="h-10 w-[clamp(100px,34vw,180px)] shrink-0 text-xs sm:text-sm"
                />
                <SelectContent>
                  {branches.map((branch) => (
                    <SelectItem key={branch.branchId} value={branch.branchId}>
                      {branch.branchName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {isAuthenticated ? (
              <Button asChild variant="ghost" size="icon" className="shrink-0">
                <Link to={`${storePath}/rewards`} aria-label={t('shell.rewards')}>
                  <Gift className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
            ) : (
              <Button asChild variant="outline" size="sm" className="shrink-0 text-xs">
                <Link to={`${storePath}/account`}>{t('shell.join')}</Link>
              </Button>
            )}
          </div>
        </div>
        {!hideBottomNav && !isMinimal && (
          <nav
            className="glass-regular fixed inset-x-0 bottom-0 z-40 border-t pwa-bottom-nav sm:static sm:mx-auto sm:max-w-content sm:border-0 sm:px-4 sm:pb-2"
            aria-label={t('shell.navigation')}
          >
            <div className="grid grid-cols-4 gap-1 px-1 pt-1 sm:inline-flex sm:rounded-full sm:border sm:border-line sm:p-1">
              {NAV_ITEMS.map(({ key, icon: Icon, match }) => {
                const active = match(location.pathname)
                const href =
                  key === 'home'
                    ? storePath + branchSearch
                    : key === 'menu'
                      ? menuPath
                      : key === 'track'
                        ? `${storePath}/track`
                        : isAuthenticated
                          ? `${storePath}/rewards`
                          : `${storePath}/account`

                return (
                  <Link
                    key={key}
                    to={href}
                    className={cn(
                      'consumer-pressable flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-full px-2 py-2 text-center text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-mid sm:min-h-9 sm:flex-row sm:gap-2 sm:px-3 sm:py-1.5 sm:text-sm',
                      active
                        ? 'bg-[var(--brand-pale)] text-[var(--brand-mid)]'
                        : 'text-muted-foreground hover:text-ink'
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon className="size-5 shrink-0 sm:size-4" aria-hidden />
                    <span className="min-w-0 break-words">{t(`shell.${key}`)}</span>
                  </Link>
                )
              })}
            </div>
          </nav>
        )}
      </header>

      <main
        className={cn(
          'mx-auto w-full max-w-content flex-1',
          isMinimal ? 'pwa-safe-bottom' : 'pwa-main-with-bottom-nav'
        )}
      >
        {children}
      </main>
    </div>
  )
}

export default ConsumerShell
