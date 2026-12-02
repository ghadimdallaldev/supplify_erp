import { Link, NavLink, Outlet } from 'react-router-dom'
import { Bell, PackageSearch, ShoppingBag, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '../../hooks/redux'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

const links = [
  { to: '/shop', label: 'discover', icon: ShoppingBag, end: true },
  { to: '/shop/orders', label: 'orders', icon: PackageSearch },
  { to: '/shop/notifications', label: 'notifications', icon: Bell },
  { to: '/shop/account', label: 'account', icon: UserRound },
] as const

function ShopNavigation({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation('public')
  return (
    <nav
      aria-label={t('shop.navigation')}
      className={cn(
        compact
          ? 'fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[var(--app-border)] bg-[var(--surface)] px-1 pt-1 pwa-safe-bottom md:hidden'
          : 'ms-auto hidden min-w-0 items-center gap-1 rounded-full border border-[var(--app-border)] bg-[var(--app-bg)] p-1 md:flex'
      )}
    >
      {links.map(({ to, label, icon: Icon, ...routing }) => (
        <NavLink
          key={to}
          to={to}
          end={'end' in routing}
          className={({ isActive }) =>
            cn(
              'consumer-pressable flex min-w-0 items-center justify-center gap-1.5 rounded-full font-medium text-[var(--text-mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-mid)]',
              compact ? 'min-h-14 flex-col p-2 text-center text-xs' : 'min-h-10 px-3.5 text-sm',
              isActive && 'bg-[var(--brand-pale)] text-[var(--brand)]'
            )
          }
        >
          <Icon aria-hidden size={compact ? 19 : 16} className="shrink-0" />
          <span className="min-w-0 break-words">{t(`shop.nav.${label}`)}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export function ConsumerShopShell() {
  const user = useAppSelector((state) => state.auth.user)
  const { t } = useTranslation('public')
  return (
    <div className="min-h-dvh bg-[#f7f4ed]">
      <header className="sticky top-0 z-40 border-b border-[var(--app-border)] bg-[var(--surface)] pwa-safe-top">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            to="/shop"
            className="flex items-center gap-2 text-base font-semibold tracking-tight text-[var(--brand)]"
          >
            <span
              className="grid size-9 place-items-center rounded-xl bg-[var(--brand-pale)]"
              aria-hidden
            >
              <ShoppingBag size={18} />
            </span>
            {t('shop.name')}
          </Link>
          <ShopNavigation />
          {!user && (
            <Button asChild size="sm" className="min-h-10">
              <Link to="/login?returnTo=%2Fshop">{t('shop.signIn')}</Link>
            </Button>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 md:py-8">
        <Outlet />
      </main>
      <ShopNavigation compact />
    </div>
  )
}
