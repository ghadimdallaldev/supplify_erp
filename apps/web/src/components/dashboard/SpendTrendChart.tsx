import type { ComponentType } from 'react'
import { useTranslation } from 'react-i18next'
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, Tooltip, XAxis } from 'recharts'
import { formatCurrency } from '../../utils/format'

const ChartBar = Bar as unknown as ComponentType<any>
const ChartTooltip = Tooltip as unknown as ComponentType<any>

type SpendTrendPoint = { name: string; value: number }

type SpendTrendChartProps = {
  data: SpendTrendPoint[]
}

export function SpendTrendChart({ data }: SpendTrendChartProps) {
  const { t, i18n } = useTranslation('dashboard')
  const dateFormat = new Intl.DateTimeFormat(i18n.language, {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
  const formatDate = (label: string) => {
    const value = /^\d{2}-\d{2}$/.test(label) ? `2000-${label}` : label
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return label
    const date = new Date(`${value}T00:00:00Z`)
    return Number.isNaN(date.getTime()) ? label : dateFormat.format(date)
  }
  return (
    <div
      className="h-40 min-w-0"
      dir="ltr"
      role="region"
      aria-label={t('widgets.spendTrend.title')}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          accessibilityLayer
          data={data}
          margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
          maxBarSize={20}
        >
          <CartesianGrid vertical={false} stroke="var(--app-border)" strokeDasharray="3 4" />
          <XAxis
            dataKey="name"
            tickFormatter={formatDate}
            tickLine={false}
            axisLine={false}
            minTickGap={24}
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
          />
          <ChartBar
            dataKey="value"
            fill="var(--brand-mid)"
            radius={[3, 3, 0, 0]}
            isAnimationActive={false}
          />
          <ChartTooltip
            cursor={{ fill: 'var(--app-bg-subtle)' }}
            labelFormatter={formatDate}
            contentStyle={{
              background: 'var(--surface)',
              border: '1px solid var(--app-border)',
              borderRadius: 9,
              fontSize: 11,
              color: 'var(--text)',
            }}
            formatter={(v: number | string) => [
              formatCurrency(Number(v)),
              t('widgets.spendTrend.tooltipLabel'),
            ]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
