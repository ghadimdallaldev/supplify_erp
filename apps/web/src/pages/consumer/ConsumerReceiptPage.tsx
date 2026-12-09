import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { Link, useParams } from 'react-router-dom'
import { useGetPublicConsumerReceiptQuery } from '../../services/consumerApi'
import { OrderStatusStepper } from '../../components/consumer/OrderStatusStepper'
import { OrderHistoryTimeline } from '../../components/consumer/OrderHistoryTimeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Skeleton } from '../../components/ui/skeleton'
import { PageShell } from '../../components/ui/page-shell'
import { EmptyState } from '../../components/ui/empty-state'
import {
  formatConsumerOrderAmount,
  isConsumerOrderTerminal,
  type ConsumerOrderLine,
} from '../../lib/consumerOrderTracking'
import { CalendarX2, CheckCircle2, Gift, Receipt } from 'lucide-react'
import { ensureNamespace } from '../../i18n'

function formatModifiers(line: ConsumerOrderLine): string | null {
  const modifiers = line.modifiers ?? []
  if (!modifiers.length) return null
  return modifiers
    .map((m) => m.optionName || m.groupName)
    .filter(Boolean)
    .join(', ')
}

function fulfillmentLabel(type: string, t: TFunction<'consumer'>) {
  return t(`fulfillment.${type}`, { defaultValue: type.replace('_', ' ') })
}

export function ConsumerReceiptPage() {
  const { t } = useTranslation('consumer')

  useEffect(() => {
    void ensureNamespace('consumer')
  }, [])

  const { restaurantSlug, receiptToken } = useParams<{
    restaurantSlug: string
    receiptToken: string
  }>()

  const [pollMs, setPollMs] = useState(5000)

  const { data, isLoading, isError } = useGetPublicConsumerReceiptQuery(
    { restaurantSlug: restaurantSlug ?? '', receiptToken: receiptToken ?? '' },
    {
      skip: !restaurantSlug || !receiptToken,
      pollingInterval: pollMs,
    }
  )

  useEffect(() => {
    const status = data?.order?.status
    setPollMs(status && !isConsumerOrderTerminal(status) ? 5000 : 0)
  }, [data?.order?.status])

  if (isLoading) {
    return (
      <PageShell className="space-y-4 p-4">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-40 w-full" />
      </PageShell>
    )
  }

  if (isError || !data?.order) {
    return (
      <PageShell className="p-4 sm:p-6">
        <EmptyState
          icon={<Receipt size={20} />}
          title={t('receipt.notFound')}
          action={
            <Button variant="outline" asChild>
              <Link to={`/order/${restaurantSlug}/track`}>{t('receipt.trackAnother')}</Link>
            </Button>
          }
        />
      </PageShell>
    )
  }

  const { order, lines, history, loyalty } = data
  const delivered = order.status === 'DELIVERED'
  const cancelled = order.status === 'CANCELLED'
  const amount = (value: number | string) => formatConsumerOrderAmount(value, order.currency)
  const pointsEarned = loyalty?.pointsEarned
  const showEarnBanner = delivered && pointsEarned != null && pointsEarned > 0

  return (
    <PageShell className="space-y-4 p-4 pb-8">
      <div
        className="rounded-2xl border border-[var(--app-border)] bg-[var(--surface)] px-4 py-6 text-center"
        aria-live="polite"
      >
        {cancelled ? (
          <CalendarX2 className="mx-auto mb-2 size-9 text-[var(--red)]" aria-hidden />
        ) : (
          <CheckCircle2
            className={`mx-auto mb-2 size-9 ${delivered ? 'text-[var(--mint)]' : 'text-[var(--brand-mid)]'}`}
            aria-hidden
          />
        )}
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)]">
          {t(
            cancelled ? 'receipt.cancelled' : delivered ? 'receipt.delivered' : 'receipt.confirmed'
          )}
        </h1>
        <p className="mt-2 text-base leading-relaxed text-[var(--lead-text-color)]">
          {order.order_number}
        </p>
      </div>

      {showEarnBanner && (
        <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/40">
          <CardContent className="flex items-center gap-3 pt-6">
            <Gift className="h-8 w-8 shrink-0 text-green-700 dark:text-green-400" />
            <div>
              <p className="font-medium text-green-900 dark:text-green-100">
                {t('receipt.pointsEarned', { points: pointsEarned })}
              </p>
              <Button
                asChild
                variant="link"
                className="mt-1 h-auto p-0 text-green-800 dark:text-green-300"
              >
                <Link to={`/order/${restaurantSlug}/rewards`}>{t('receipt.viewRewards')}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="rounded-2xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('receipt.liveTracking')}</CardTitle>
        </CardHeader>
        <CardContent>
          <OrderStatusStepper status={order.status} fulfillmentType={order.fulfillment_type} />
        </CardContent>
      </Card>

      {history && history.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{t('receipt.statusHistory')}</CardTitle>
          </CardHeader>
          <CardContent>
            <OrderHistoryTimeline history={history} fulfillmentType={order.fulfillment_type} />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>{t('receipt.summary')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('receipt.fulfillment')}</span>
            <span>{fulfillmentLabel(order.fulfillment_type, t)}</span>
          </div>
          {lines.map((line) => {
            const modifierText = formatModifiers(line)
            return (
              <div key={line.id} className="space-y-0.5">
                <div className="flex justify-between gap-3">
                  <span>
                    {line.quantity}× {line.item_name}
                  </span>
                  <span className="shrink-0 tabular-nums">{amount(line.line_total)}</span>
                </div>
                {modifierText && <p className="text-xs text-muted-foreground">+ {modifierText}</p>}
                {line.notes && (
                  <p className="text-xs italic text-muted-foreground">
                    {t('common.note', { note: line.notes })}
                  </p>
                )}
              </div>
            )
          })}
          {Number(order.delivery_fee) > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('common.delivery')}</span>
              <span className="tabular-nums">{amount(Number(order.delivery_fee))}</span>
            </div>
          )}
          {loyalty && loyalty.discountAmount > 0 && (
            <div className="flex justify-between text-green-700 dark:text-green-400">
              <span>{t('checkout.rewardsDiscount')}</span>
              <span className="tabular-nums">{amount(-loyalty.discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between border-t pt-2 font-medium">
            <span>{t('common.total')}</span>
            <span className="tabular-nums">{amount(order.total_amount)}</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button asChild variant="outline" className="flex-1">
          <Link to={`/order/${restaurantSlug}/track`}>{t('receipt.trackAnother')}</Link>
        </Button>
        <Button
          asChild
          className="flex-1 bg-[var(--brand-solid)] hover:bg-[var(--brand-solid-hover)]"
        >
          <Link to={`/order/${restaurantSlug}`}>{t('common.backToStore')}</Link>
        </Button>
      </div>
    </PageShell>
  )
}

export default ConsumerReceiptPage
