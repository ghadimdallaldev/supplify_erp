import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useSearchParams } from 'react-router-dom'
import { ensureNamespace } from '../i18n'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Skeleton } from '../components/ui/skeleton'
import { useGetPublicReservationDetailsQuery } from '../services/api'
import { PublicPageLayout, PublicPanel } from '../components/public/PublicPageLayout'
import { CalendarCheck, CalendarDays, Loader2 } from 'lucide-react'

function formatWhen(iso: string, locale: string) {
  const d = new Date(iso)
  return {
    date: d.toLocaleDateString(locale, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    time: d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
  }
}

export function PublicReservationConfirmation() {
  const { t, i18n } = useTranslation('reservations')
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''

  useEffect(() => {
    void ensureNamespace('reservations')
  }, [])

  const { data, isLoading, isError, refetch } = useGetPublicReservationDetailsQuery(token, {
    skip: !token,
  })
  const reservation = data?.reservation
  const manageHref = token ? `/reserve/manage/${token}` : null
  const scheduledAt =
    reservation?.scheduled_at ?? (reservation as { scheduledAt?: string })?.scheduledAt
  const when = scheduledAt ? formatWhen(scheduledAt, i18n.resolvedLanguage ?? i18n.language) : null
  const partySize = reservation?.party_size
  const customerName = reservation?.customer_name
  const restaurantName = (reservation as { restaurantName?: string })?.restaurantName
  const restaurantSlug = (reservation as { restaurantSlug?: string })?.restaurantSlug
  const status = reservation?.status
  const confirmed = status === 'CONFIRMED'

  return (
    <PublicPageLayout
      appearance="reservation"
      icon={confirmed ? <CalendarCheck size={23} /> : <CalendarDays size={23} />}
      centered
      narrow
      title={t(confirmed ? 'confirmation.title' : 'confirmation.detailsTitle')}
      subtitle={
        confirmed && restaurantName
          ? t('confirmation.subtitleWithRestaurant', { name: restaurantName })
          : reservation
            ? t('confirmation.subtitleGeneric')
            : undefined
      }
    >
      <PublicPanel className="w-full rounded-2xl">
        {isLoading ? (
          <div className="flex flex-col items-center gap-3 py-6" aria-busy="true">
            <Loader2
              className="h-6 w-6 text-[var(--brand-mid)] motion-safe:animate-spin"
              aria-hidden
            />
            <Skeleton className="h-4 w-48" />
          </div>
        ) : isError || !reservation ? (
          <p
            role={token ? 'alert' : undefined}
            className="py-4 text-center text-sm leading-relaxed text-[var(--text-muted)]"
          >
            {token ? t('confirmation.loadErrorWithToken') : t('confirmation.loadErrorNoToken')}
          </p>
        ) : (
          <div className="space-y-4">
            <dl className="divide-y divide-[var(--app-border)] text-sm">
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-[var(--text-muted)]">{t('confirmation.status')}</dt>
                <dd>
                  <Badge variant="outline" className="capitalize">
                    {status ? t(`board.columns.${status}`, { defaultValue: status }) : '—'}
                  </Badge>
                </dd>
              </div>
              {when ? (
                <>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[var(--text-muted)]">{t('confirmation.date')}</dt>
                    <dd className="text-end font-medium text-[var(--text)]">{when.date}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[var(--text-muted)]">{t('confirmation.time')}</dt>
                    <dd className="font-medium tabular-nums text-[var(--text)]">{when.time}</dd>
                  </div>
                </>
              ) : null}
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[var(--text-muted)]">{t('confirmation.partySize')}</dt>
                <dd className="font-medium text-[var(--text)]">
                  {t('confirmation.guests', { count: partySize ?? 0 })}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[var(--text-muted)]">{t('confirmation.name')}</dt>
                <dd className="min-w-0 break-words text-end font-medium text-[var(--text)]">
                  {customerName}
                </dd>
              </div>
            </dl>
          </div>
        )}

        <div className="mt-6 space-y-3">
          {token && isError ? (
            <Button
              variant="outline"
              className="consumer-pressable min-h-11 w-full"
              onClick={() => void refetch()}
            >
              {t('page.retry')}
            </Button>
          ) : null}
          {manageHref ? (
            <>
              <Button
                asChild
                className="consumer-pressable w-full bg-[var(--brand-solid)] hover:bg-[var(--brand-solid-hover)]"
              >
                <Link to={manageHref}>{t('confirmation.manageOrCancel')}</Link>
              </Button>
              <p className="text-center text-xs text-[var(--text-muted)]">
                {t('confirmation.manageHint')}
              </p>
            </>
          ) : null}

          <Button asChild variant="outline" className="consumer-pressable w-full">
            <Link to={restaurantSlug ? `/reserve/${restaurantSlug}` : '/reserve'}>
              {t('confirmation.bookAnotherTable')}
            </Link>
          </Button>
        </div>
      </PublicPanel>
    </PublicPageLayout>
  )
}

export default PublicReservationConfirmation
