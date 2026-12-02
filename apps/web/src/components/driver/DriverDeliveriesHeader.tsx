import { RefreshCw, Radio } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/button'
import { PageHeader } from '../ui/page-header'
import { SummaryStrip } from '../ui/app-panel'
import { formatDate } from '../../i18n/formatters'
import { getDriverGpsBannerLabel } from '../../lib/driverDeliveryUi'

type Props = {
  activeCount: number
  doneCount: number
  trackingActive: boolean
  trackableCount: number
  permissionDenied: boolean
  gpsError?: string | null
  pendingLocationCount?: number
  lastSyncedAt?: string | null
  isLoading: boolean
  onRefresh: () => void
  onStartTracking?: () => void
  onStopTracking?: () => void
}

export function DriverDeliveriesHeader({
  activeCount,
  doneCount,
  trackingActive,
  trackableCount,
  permissionDenied,
  gpsError,
  pendingLocationCount = 0,
  lastSyncedAt = null,
  isLoading,
  onRefresh,
  onStartTracking,
  onStopTracking,
}: Props) {
  const { t } = useTranslation('fulfillment')
  const gpsLabel = getDriverGpsBannerLabel({
    trackableCount,
    trackingActive,
    permissionDenied,
    gpsError,
  })

  return (
    <div className="space-y-3" data-testid="driver-deliveries-header">
      <PageHeader
        title={t('driverDeliveries.header.title')}
        description={t('driverDeliveries.header.description')}
        actions={
          <div className="flex items-center gap-2">
            {trackableCount > 0 && (onStartTracking || onStopTracking) ? (
              <Button
                variant={trackingActive ? 'outline' : 'default'}
                size="sm"
                className="h-10 rounded-xl"
                onClick={() => (trackingActive ? onStopTracking?.() : onStartTracking?.())}
              >
                {t(
                  trackingActive
                    ? 'driverDeliveries.header.stopSharing'
                    : 'driverDeliveries.header.startSharing'
                )}
              </Button>
            ) : null}
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 shrink-0 rounded-xl"
              onClick={onRefresh}
              disabled={isLoading}
              aria-label={t('driverDeliveries.header.refresh')}
            >
              <RefreshCw
                className={`h-4 w-4 ${isLoading ? 'motion-safe:animate-spin' : ''}`}
                aria-hidden
              />
            </Button>
          </div>
        }
      />

      <SummaryStrip
        metrics={[
          { label: t('driverDeliveries.header.active'), value: activeCount, tone: 'brand' },
          { label: t('driverDeliveries.header.completed'), value: doneCount, tone: 'mint' },
        ]}
      />

      {(pendingLocationCount > 0 || lastSyncedAt || gpsLabel) && (
        <div className="flex flex-wrap items-center gap-2">
          {pendingLocationCount > 0 ? (
            <span
              className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100"
              data-testid="driver-gps-pending-count"
            >
              {t('driverDeliveries.header.pendingLocations', { count: pendingLocationCount })}
            </span>
          ) : null}
          {lastSyncedAt ? (
            <span className="text-xs text-[var(--text-muted)]">
              {t('driverDeliveries.header.lastSync', {
                time: formatDate(lastSyncedAt, { timeStyle: 'short' }),
              })}
            </span>
          ) : null}
          {gpsLabel ? (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                trackingActive
                  ? 'bg-emerald-600 text-white'
                  : permissionDenied || gpsError
                    ? 'border border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100'
                    : 'border border-[var(--app-border)] bg-[var(--surface)] text-[var(--text-muted)]'
              }`}
              data-testid="driver-gps-tracking-badge"
            >
              <Radio className="h-3 w-3" aria-hidden />
              {gpsLabel}
            </span>
          ) : null}
        </div>
      )}
    </div>
  )
}
