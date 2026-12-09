import type { ReactNode } from 'react'
import { CalendarDays, ClipboardList, Home, MoreHorizontal } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { cn } from '../../../lib/utils'

export type StaffPortalTab = 'home' | 'schedule' | 'requests' | 'more'

const TAB_CONFIG: Array<{
  id: StaffPortalTab
  labelKey: 'home' | 'shifts' | 'requests' | 'more'
  icon: typeof Home
}> = [
  { id: 'home', labelKey: 'home', icon: Home },
  { id: 'schedule', labelKey: 'shifts', icon: CalendarDays },
  { id: 'requests', labelKey: 'requests', icon: ClipboardList },
  { id: 'more', labelKey: 'more', icon: MoreHorizontal },
]

type StaffPortalShellProps = {
  staffName: string
  role: string
  clockLabel: string
  isClockedIn: boolean
  checkingIn: boolean
  checkingOut: boolean
  onClockIn: () => void
  onClockOut: () => void
  onSignOut: () => void
  signOutLabel: string
  activeTab: StaffPortalTab
  onTabChange: (tab: StaffPortalTab) => void
  tabBadges?: Partial<Record<StaffPortalTab, number>>
  children: ReactNode
}

export function StaffPortalShell({
  staffName,
  role,
  clockLabel,
  isClockedIn,
  checkingIn,
  checkingOut,
  onClockIn,
  onClockOut,
  onSignOut,
  signOutLabel,
  activeTab,
  onTabChange,
  tabBadges,
  children,
}: StaffPortalShellProps) {
  const { t } = useTranslation('staff')

  return (
    <Tabs
      value={activeTab}
      onValueChange={(tab) => onTabChange(tab as StaffPortalTab)}
      className="flex min-h-dvh flex-col bg-[#f7f4ed]"
    >
      <header className="sticky top-0 z-40 border-b border-[var(--app-border)] bg-[var(--surface)] pwa-safe-top">
        <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-2.5 sm:gap-3 sm:py-3 sm:px-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-pale)] text-sm font-semibold text-[var(--brand-mid)]">
            {staffName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="truncate font-semibold text-[var(--text)]">{staffName}</h1>
            <p className="truncate text-xs text-[var(--text-mid)]">{role}</p>
            <p
              role="status"
              className={cn(
                'truncate text-xs',
                isClockedIn ? 'text-[var(--mint)]' : 'text-[var(--text-muted)]'
              )}
            >
              {clockLabel}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            {isClockedIn ? (
              <Button
                variant="outline"
                size="sm"
                className="erp-pressable pwa-touch-target px-3"
                onClick={onClockOut}
                disabled={checkingOut}
              >
                {checkingOut ? t('portal.shell.clockingOut') : t('portal.shell.clockOut')}
              </Button>
            ) : (
              <Button
                size="sm"
                className="erp-pressable pwa-touch-target bg-[var(--mint)] px-3 hover:opacity-90"
                onClick={onClockIn}
                disabled={checkingIn}
              >
                {checkingIn ? t('portal.shell.clockingIn') : t('portal.shell.clockIn')}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="erp-pressable pwa-touch-target hidden text-[var(--text-muted)] sm:inline-flex"
              onClick={onSignOut}
            >
              {signOutLabel}
            </Button>
          </div>
        </div>
        <div className="mx-auto max-w-4xl sm:px-6 sm:pb-2">
          <TabsList
            slidingIndicator
            className="fixed inset-x-0 bottom-0 grid grid-cols-4 gap-1 rounded-none border-x-0 border-b-0 bg-[var(--surface)] pwa-bottom-nav sm:relative sm:inline-flex sm:w-auto sm:rounded-lg sm:border [&_.workspace-segmented-indicator]:bg-[var(--brand-pale)]"
            aria-label={t('portal.shell.sectionsAria')}
          >
            {TAB_CONFIG.map(({ id, labelKey, icon: Icon }) => {
              const badge = tabBadges?.[id]
              return (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="min-h-14 min-w-0 flex-col gap-1 whitespace-normal rounded-lg px-1 text-center text-xs data-[state=active]:text-[var(--brand-mid)] sm:min-h-10 sm:flex-row sm:gap-2 sm:px-3 sm:text-sm"
                >
                  <Icon className="size-5 shrink-0 sm:size-4" aria-hidden />
                  <span className="min-w-0 break-words">{t(`portal.shell.${labelKey}`)}</span>
                  {badge != null && badge > 0 ? (
                    <span className="rounded-full bg-[var(--red-solid)] px-1 text-[10px] font-semibold text-white">
                      {badge > 9 ? '9+' : badge}
                    </span>
                  ) : null}
                </TabsTrigger>
              )
            })}
          </TabsList>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-4 pwa-main-with-bottom-nav sm:px-6 sm:py-5">
        {TAB_CONFIG.map(({ id }) => (
          <TabsContent key={id} value={id} className="mt-0">
            {activeTab === id ? children : null}
          </TabsContent>
        ))}
      </main>
    </Tabs>
  )
}

export default StaffPortalShell
