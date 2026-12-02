import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Lock, TrendingDown, TrendingUp } from 'lucide-react'

import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { EmptyState } from '../components/ui/empty-state'
import { ErrorState } from '../components/ui/error-state'
import { KpiCard } from '../components/ui/kpi-card'
import { PageHeader } from '../components/ui/page-header'
import { PageShell } from '../components/ui/page-shell'
import { RequirePermission } from '../components/RequirePermission'
import { Skeleton } from '../components/ui/skeleton'
import { TableScroll } from '../components/ui/table-scroll'
import { ensureNamespace } from '../i18n'
import { meetsIntelligenceTier } from '../lib/planLimits'
import { useGetEntitlementsQuery } from '../services/api'
import {
  useGetCheaperBuyOptionsQuery,
  useGetPriceChangeAlertsQuery,
} from '../services/api/endpoints/priceIntelligence'
import { formatCurrency, formatPrice } from '../utils/format'

function formatObservedPrice(amount: number | null | undefined, currency?: string | null) {
  if (amount == null) return '—'
  const code = String(currency || '')
    .trim()
    .toUpperCase()
  if (/^[A-Z]{3}$/.test(code)) return formatCurrency(amount, { currency: code })
  return formatPrice(amount)
}

const WINDOW_OPTIONS = [30, 90, 180] as const

function formatPct(value: number | null): string {
  if (value == null) return '—'
  const sign = value > 0 ? '+' : ''
  return `${sign}${value.toFixed(1)}%`
}

function formatDate(value: string | null, locale: string): string {
  if (!value) return '—'
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? '—' : parsed.toLocaleDateString(locale)
}

export function PriceIntelligencePage() {
  const { t, i18n } = useTranslation('inventory')
  const locale = i18n.resolvedLanguage ?? i18n.language
  const [days, setDays] = useState<(typeof WINDOW_OPTIONS)[number]>(30)

  // The payload is `{ entitlements: {...} }`, not the entitlements object.
  const entitlements = useGetEntitlementsQuery()
  // The API is authoritative; this only avoids rendering a surface it refuses.
  const hasAdvanced = meetsIntelligenceTier(entitlements.data?.entitlements, 'advanced')

  useEffect(() => {
    void ensureNamespace('inventory')
  }, [])

  const changes = useGetPriceChangeAlertsQuery({ days }, { skip: !hasAdvanced })
  const cheaper = useGetCheaperBuyOptionsQuery({ days }, { skip: !hasAdvanced })

  return (
    <RequirePermission permission="CATALOG_VIEW" title={t('priceIntelligence.title')}>
      <PageShell maxWidth="wide" data-testid="price-intelligence-page">
        <PageHeader
          title={t('priceIntelligence.title')}
          description={t('priceIntelligence.description')}
          actions={
            hasAdvanced ? (
              <div
                className="flex flex-wrap gap-1 rounded-xl border border-[var(--app-border)] bg-[var(--surface)] p-1"
                role="group"
                aria-label={t('priceIntelligence.windowLabel')}
              >
                {WINDOW_OPTIONS.map((option) => (
                  <Button
                    key={option}
                    size="sm"
                    variant={days === option ? 'secondary' : 'ghost'}
                    className="min-h-10"
                    aria-pressed={days === option}
                    onClick={() => setDays(option)}
                  >
                    {t(`priceIntelligence.days${option}`)}
                  </Button>
                ))}
              </div>
            ) : null
          }
        />

        {entitlements.isLoading && <Skeleton aria-busy="true" className="h-36 rounded-xl" />}
        {entitlements.isError && (
          <ErrorState
            title={t('priceIntelligence.loadErrorTitle')}
            description={t('priceIntelligence.loadErrorDesc')}
            action={
              <Button variant="outline" onClick={() => void entitlements.refetch()}>
                {t('priceIntelligence.retry')}
              </Button>
            }
          />
        )}
        {!entitlements.isLoading && !entitlements.isError && !hasAdvanced && (
          <EmptyState
            icon={<Lock className="h-6 w-6" />}
            title={t('priceIntelligence.upgradeTitle')}
            description={t('priceIntelligence.upgradeDesc')}
            action={
              <Button variant="outline" asChild>
                <Link to="/app/settings?tab=subscription">{t('priceIntelligence.viewPlans')}</Link>
              </Button>
            }
          />
        )}

        {hasAdvanced && (
          <div className="grid min-w-0 gap-5" aria-busy={changes.isFetching || cheaper.isFetching}>
            {changes.currentData && cheaper.currentData && (
              <div className="grid grid-cols-2 gap-3">
                <KpiCard
                  label={t('priceIntelligence.changes.title')}
                  value={changes.currentData.alerts.length}
                  icon={TrendingUp}
                  tone="warning"
                  size="sm"
                />
                <KpiCard
                  label={t('priceIntelligence.cheaper.title')}
                  value={cheaper.currentData.options.length}
                  icon={TrendingDown}
                  tone="success"
                  size="sm"
                />
              </div>
            )}
            {changes.isLoading ? (
              <Skeleton className="h-48 rounded-xl" />
            ) : changes.isError ? (
              <ErrorState
                title={t('priceIntelligence.loadErrorTitle')}
                description={t('priceIntelligence.loadErrorDesc')}
                action={
                  <Button variant="outline" onClick={() => void changes.refetch()}>
                    {t('priceIntelligence.retry')}
                  </Button>
                }
              />
            ) : (
              <Card className="min-w-0 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    {t('priceIntelligence.changes.title')}
                  </CardTitle>
                  <CardDescription>{t('priceIntelligence.changes.description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  {!changes.data?.alerts.length ? (
                    <p className="text-sm text-muted-foreground">
                      {t('priceIntelligence.changes.empty')}
                    </p>
                  ) : (
                    <TableScroll aria-label={t('priceIntelligence.changes.title')}>
                      <table className="w-full min-w-[42rem] text-sm">
                        <thead>
                          <tr className="border-b text-start text-muted-foreground [&_th]:text-start">
                            <th className="py-2 pr-4">{t('priceIntelligence.changes.product')}</th>
                            <th className="py-2 pr-4">{t('priceIntelligence.changes.supplier')}</th>
                            <th className="py-2 pr-4">{t('priceIntelligence.changes.was')}</th>
                            <th className="py-2 pr-4">{t('priceIntelligence.changes.now')}</th>
                            <th className="py-2 pr-4">{t('priceIntelligence.changes.change')}</th>
                            <th className="py-2 pr-4">{t('priceIntelligence.changes.source')}</th>
                            <th className="py-2">{t('priceIntelligence.changes.detected')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {changes.data.alerts.map((alert) => (
                            <tr key={alert.id} className="border-b last:border-0">
                              <td className="py-2 pr-4 font-medium">{alert.productName ?? '—'}</td>
                              <td className="py-2 pr-4">{alert.supplierName ?? '—'}</td>
                              <td className="py-2 pr-4">
                                {formatObservedPrice(alert.oldPrice, alert.currency)}
                              </td>
                              <td className="py-2 pr-4">
                                {formatObservedPrice(alert.newPrice, alert.currency)}
                              </td>
                              <td className="py-2 pr-4">
                                <Badge
                                  variant={alert.severity === 'high' ? 'destructive' : 'secondary'}
                                >
                                  {formatPct(alert.changePct)}
                                </Badge>
                              </td>
                              <td className="py-2 pr-4 text-muted-foreground">{alert.source}</td>
                              <td className="py-2 text-muted-foreground">
                                {formatDate(alert.detectedAt, locale)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </TableScroll>
                  )}
                </CardContent>
              </Card>
            )}

            {cheaper.isLoading ? (
              <Skeleton className="h-48 rounded-xl" />
            ) : cheaper.isError ? (
              <ErrorState
                title={t('priceIntelligence.loadErrorTitle')}
                description={t('priceIntelligence.loadErrorDesc')}
                action={
                  <Button variant="outline" onClick={() => void cheaper.refetch()}>
                    {t('priceIntelligence.retry')}
                  </Button>
                }
              />
            ) : (
              <Card className="min-w-0 rounded-2xl">
                <CardHeader>
                  <CardTitle>{t('priceIntelligence.cheaper.title')}</CardTitle>
                  <CardDescription>{t('priceIntelligence.cheaper.description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  {!cheaper.data?.options.length ? (
                    <p className="text-sm text-muted-foreground">
                      {t('priceIntelligence.cheaper.empty')}
                    </p>
                  ) : (
                    <ul className="grid gap-4">
                      {cheaper.data.options.map((option) => (
                        <li
                          key={option.productId}
                          className="min-w-0 rounded-xl border border-[var(--app-border)] p-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-medium">{option.productName ?? '—'}</span>
                            <span className="text-sm text-muted-foreground">
                              {t('priceIntelligence.cheaper.currentlyPaying')}{' '}
                              {formatObservedPrice(option.currentPrice, option.currency)}
                            </span>
                          </div>
                          <ul className="mt-3 grid gap-2">
                            {option.alternatives.map((alt) => (
                              <li
                                key={`${alt.kind}-${alt.productId}`}
                                className="flex flex-wrap items-center gap-2 text-sm"
                              >
                                <ArrowRight
                                  className="h-4 w-4 shrink-0 text-muted-foreground rtl:rotate-180"
                                  aria-hidden
                                />
                                <Badge variant="outline">
                                  {alt.kind === 'contract_price'
                                    ? t('priceIntelligence.cheaper.contractPrice')
                                    : t('priceIntelligence.cheaper.supplierSubstitute')}
                                </Badge>
                                <span>{alt.productName ?? '—'}</span>
                                <span className="font-medium">
                                  {formatObservedPrice(alt.price, alt.currency || option.currency)}
                                </span>
                                <span className="rounded-full bg-[var(--mint-pale)] px-2 py-0.5 font-medium text-[var(--mint)]">
                                  {t('priceIntelligence.cheaper.saving')}{' '}
                                  {formatObservedPrice(
                                    alt.savingPerUnit,
                                    alt.currency || option.currency
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </PageShell>
    </RequirePermission>
  )
}
