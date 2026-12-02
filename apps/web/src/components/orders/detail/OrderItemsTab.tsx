import { useTranslation } from 'react-i18next'
import { useGetOrderQuery } from '../../../services/api'
import { AppPanel } from '../../ui/app-panel'
import { Badge } from '../../ui/badge'
import { formatCurrency, formatNumber } from '../../../utils/format'
import { OrderDetailTabLoading } from './orderDetailShared'

export interface OrderItemsTabProps {
  orderId: string
}

export function OrderItemsTab({ orderId }: OrderItemsTabProps) {
  const { t } = useTranslation('orders')
  const { data, isLoading } = useGetOrderQuery(orderId)

  if (isLoading || !data?.order) {
    return <OrderDetailTabLoading />
  }

  const order = data.order

  return (
    <AppPanel
      title={t('itemsTab.title')}
      description={t('itemsTab.description', { count: order.items?.length || 0 })}
    >
      {(order as any).multiLocationFulfillment && (
        <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          {t('itemsTab.multiLocationHint')}
        </div>
      )}
      <ul className="divide-y divide-[var(--app-border)]">
        {order.items?.map((item: any, idx: number) => {
          const assignments = ((order as any).warehouseAssignments || []) as Array<{
            order_item_id?: string | null
            warehouse_name?: string | null
            status?: string | null
          }>
          const assignment =
            assignments.find((a) => a.order_item_id === item.id) ||
            assignments.find((a) => !a.order_item_id)
          return (
            <li
              key={item.id || idx}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2 py-3 first:pt-0 last:pb-0 sm:gap-x-6"
            >
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <h3 className="break-words text-sm font-semibold">
                    {item.product_name || t('itemsTab.productFallback')}
                  </h3>
                  <Badge variant="outline">
                    {t('itemsTab.sku', { sku: item.product_sku || t('itemsTab.notAvailable') })}
                  </Badge>
                  {assignment && (
                    <Badge variant="secondary">
                      {assignment.warehouse_name} · {assignment.status}
                    </Badge>
                  )}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-mid)]">
                  {item.supplier_name && (
                    <div>
                      <span className="font-medium">{t('itemsTab.supplier')}</span>{' '}
                      {item.supplier_name}
                    </div>
                  )}
                  {item.location && (
                    <div>
                      <span className="font-medium">{t('itemsTab.location')}</span> {item.location}
                    </div>
                  )}
                </div>
              </div>
              <div className="text-end">
                <p className="text-sm font-semibold tabular-nums text-[var(--text)] sm:text-base">
                  {formatCurrency(item.line_total, { currency: order.currency || undefined })}
                </p>
                <p className="text-xs tabular-nums text-[var(--text-muted)]">
                  {t('itemsTab.lineTotal', {
                    quantity: formatNumber(item.quantity),
                    price: formatCurrency(item.unit_price, {
                      currency: order.currency || undefined,
                    }),
                  })}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </AppPanel>
  )
}
