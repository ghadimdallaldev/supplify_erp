import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useGetQuoteRequestsQuery } from '../services/api'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { EmptyState } from '../components/ui/empty-state'
import { ErrorState } from '../components/ui/error-state'
import { Skeleton } from '../components/ui/skeleton'
import { PageHeader } from '../components/ui/page-header'
import { PageShell } from '../components/ui/page-shell'
import { FileQuestion, Plus } from 'lucide-react'
import { ensureNamespace } from '../i18n'
import { formatDate } from '../i18n/formatters'

function statusLabel(status: string, t: (key: string) => string) {
  switch (status) {
    case 'open':
      return t('status.open')
    case 'closed':
      return t('status.closed')
    case 'cancelled':
      return t('status.cancelled')
    default:
      return status
  }
}

export function QuoteRequestsPage() {
  const { t } = useTranslation('quotes')

  useEffect(() => {
    void ensureNamespace('quotes')
  }, [])

  const navigate = useNavigate()
  const { data, isLoading, isError, refetch } = useGetQuoteRequestsQuery({ page: 1, limit: 50 })
  const requests = data?.quoteRequests ?? []

  return (
    <PageShell data-testid="quote-requests-page">
      <PageHeader
        title={t('requests.title')}
        description={t('requests.description')}
        actions={
          <Button onClick={() => navigate('/app/quote-requests/new')}>
            <Plus className="me-2 h-4 w-4" aria-hidden />
            {t('requests.requestBestPrice')}
          </Button>
        }
      />

      {isLoading && (
        <div className="space-y-2" aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      )}

      {isError && (
        <ErrorState
          title={t('requests.loadFailedTitle')}
          description={t('requests.loadFailedDescription')}
          action={
            <Button variant="outline" onClick={() => refetch()}>
              {t('common.retry')}
            </Button>
          }
        />
      )}

      {!isLoading && !isError && requests.length === 0 && (
        <EmptyState
          title={t('requests.emptyTitle')}
          description={t('requests.emptyDescription')}
          icon={<FileQuestion className="h-6 w-6" />}
          action={
            <Button onClick={() => navigate('/app/quote-requests/new')}>
              {t('requests.requestBestPrice')}
            </Button>
          }
        />
      )}

      {!isLoading && requests.length > 0 && (
        <ul className="divide-y divide-[var(--app-border)] overflow-hidden rounded-xl border border-[var(--app-border)] bg-[var(--surface)]">
          {requests.map((req) => {
            const title = t('requests.cardTitle', {
              date: formatDate(req.createdAt) || '—',
            })
            return (
              <li
                key={req.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 focus-within:bg-[var(--brand-ultra)]/50 sm:grid-cols-[minmax(0,1fr)_7rem_auto] sm:gap-4 sm:px-5"
              >
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold leading-snug text-[var(--text)]">{title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-mid)]">
                    {[
                      t('requests.items', { count: req.itemCount ?? 0 }),
                      t('requests.suppliers', { count: req.supplierCount ?? 0 }),
                      t('requests.responses', { count: req.responseCount ?? 0 }),
                    ].join(' · ')}
                  </p>
                  {req.note && (
                    <p className="mt-1 break-words text-sm text-[var(--text-muted)]">{req.note}</p>
                  )}
                </div>
                <Badge
                  variant={req.status === 'open' ? 'default' : 'secondary'}
                  className="justify-self-end sm:justify-self-start"
                >
                  {statusLabel(req.status, t)}
                </Badge>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="col-span-2 w-full sm:col-span-1 sm:w-auto"
                >
                  <Link
                    to={`/app/quote-requests/${req.id}`}
                    aria-label={`${t('requests.compareOffers')} · ${title}`}
                  >
                    {t('requests.compareOffers')}
                  </Link>
                </Button>
              </li>
            )
          })}
        </ul>
      )}
    </PageShell>
  )
}
