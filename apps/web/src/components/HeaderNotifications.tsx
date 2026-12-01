import { useState } from 'react'
import { Bell } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { useNotificationBadge } from '../hooks/useNotificationBadge'
import { resolveNotificationUrl } from '../lib/notificationAlerts'
import { useMarkAllNotificationsReadMutation } from '../services/api'
import { cn } from '../lib/utils'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'

export function HeaderNotifications({ isSupplier }: { isSupplier: boolean }) {
  const { t, i18n } = useTranslation('navigation')
  const [open, setOpen] = useState(false)
  const { notifications, unreadCount, listLoading, listError, refetchList } = useNotificationBadge({
    includeList: open,
  })
  const [markAllAsRead, { isLoading: markingRead }] = useMarkAllNotificationsReadMutation()
  const tenantType = isSupplier ? 'SUPPLIER' : 'RESTAURANT'

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="workspace-header-icon erp-pressable relative"
          aria-label={
            unreadCount > 0
              ? t('header.notificationsUnread', { count: unreadCount })
              : t('notifications')
          }
        >
          <Bell size={17} aria-hidden />
          {unreadCount > 0 && (
            <span className="absolute end-1.5 top-1.5 size-2 rounded-full border border-[var(--surface)] bg-[var(--red)]" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={9}
        collisionPadding={12}
        aria-label={t('notifications')}
        data-testid="notifications-dropdown"
        className="workspace-notifications w-[min(22rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl p-0"
      >
        <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
          <h2 className="text-sm font-semibold">{t('notifications')}</h2>
          {unreadCount > 0 && (
            <button
              type="button"
              className="min-h-8 rounded-md px-1.5 text-xs font-semibold text-[var(--brand-action)] hover:bg-[var(--brand-pale)]"
              disabled={markingRead}
              onClick={() => {
                void markAllAsRead()
                  .unwrap()
                  .catch(() => toast.error(t('header.markReadFailed')))
              }}
            >
              {t('header.markAllRead')}
            </button>
          )}
        </div>
        <div className="workspace-notifications-list overflow-y-auto overscroll-contain">
          {listLoading ? (
            <p className="px-4 py-5 text-sm text-[var(--text-muted)]" role="status">
              {t('header.loadingNotifications')}
            </p>
          ) : listError ? (
            <div className="px-4 py-5">
              <p className="text-sm text-[var(--text-muted)]" role="status">
                {t('header.notificationsFailed')}
              </p>
              <button
                type="button"
                className="mt-2 min-h-8 text-sm font-semibold text-[var(--brand-action)] underline"
                onClick={() => void refetchList()}
              >
                {t('header.retryNotifications')}
              </button>
            </div>
          ) : notifications.length === 0 ? (
            <div className="px-4 py-6 text-center">
              <p className="text-sm font-medium">{t('header.allCaughtUp')}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {t('header.notificationsEmptyHint')}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--app-border)]">
              {notifications.map((notification) => (
                <li key={notification.id}>
                  <Link
                    to={
                      notification.reference_type === 'DEAL' && notification.reference_id
                        ? `/app/deals?highlight=${notification.reference_id}`
                        : resolveNotificationUrl(notification, { tenantType })
                    }
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-start gap-2 px-4 py-3 hover:bg-[var(--surface-mid)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2',
                      !notification.is_read && 'bg-[var(--app-bg-subtle)]'
                    )}
                  >
                    <span className="min-w-0 flex-1 break-words">
                      <span className="block text-sm font-semibold">{notification.title}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-[var(--text-muted)]">
                        {notification.message}
                      </span>
                      <time
                        className="mt-1 block text-[11px] text-[var(--text-muted)]"
                        dateTime={notification.created_at}
                      >
                        {new Date(notification.created_at).toLocaleString(i18n.language)}
                      </time>
                    </span>
                    {!notification.is_read && (
                      <span
                        className="mt-1.5 size-2 shrink-0 rounded-full bg-[var(--brand-action)]"
                        title={t('badge.unreadNotifications')}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
