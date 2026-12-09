import { useMemo } from 'react'
import type { ComponentType } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from 'recharts'
import type { ReservationAnalyticsResponse } from '../../types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs'
import { Badge } from '../ui/badge'
import { chartTheme } from '../../lib/chartTheme'
import { ChartTooltipContent } from '../ui/chart-tooltip'

const ChartXAxis = XAxis as unknown as ComponentType<any>
const ChartYAxis = YAxis as unknown as ComponentType<any>
const ChartTooltip = Tooltip as unknown as ComponentType<any>
const ChartLegend = Legend as unknown as ComponentType<any>
const ChartArea = Area as unknown as ComponentType<any>
const ChartBar = Bar as unknown as ComponentType<any>

interface ReservationAnalyticsPanelProps {
  analytics?: ReservationAnalyticsResponse
  onRangeChange?: (range: 'day' | 'week' | 'month') => void
  activeRange: 'day' | 'week' | 'month'
}

type ChartPoint = {
  hour_slot: string
  label: string
  confirmed: number
  cancelled: number
  waitlisted: number
  total_covers: number
}

function formatBucketLabel(iso: string, range: 'day' | 'week' | 'month'): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  if (range === 'day') {
    return d.toLocaleTimeString([], { hour: 'numeric', hour12: true })
  }
  if (range === 'week') {
    return d.toLocaleDateString([], { weekday: 'short' })
  }
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' })
}

function formatBusiestLabel(iso: string, range: 'day' | 'week' | 'month'): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  if (range === 'day') {
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })
  }
  return d.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })
}

export function ReservationAnalyticsPanel({
  analytics,
  onRangeChange,
  activeRange,
}: ReservationAnalyticsPanelProps) {
  const { t } = useTranslation('reservations')

  const chartData = useMemo<ChartPoint[]>(() => {
    if (!analytics?.slots?.length) return []
    return [...analytics.slots]
      .sort((a, b) => new Date(a.hour_slot).getTime() - new Date(b.hour_slot).getTime())
      .map((slot) => ({
        ...slot,
        confirmed: Number(slot.confirmed) || 0,
        cancelled: Number(slot.cancelled) || 0,
        waitlisted: Number(slot.waitlisted) || 0,
        total_covers: Number(slot.total_covers) || 0,
        label: formatBucketLabel(slot.hour_slot, activeRange),
      }))
  }, [analytics?.slots, activeRange])

  const totals = useMemo(() => {
    return chartData.reduce(
      (acc, row) => ({
        covers: acc.covers + row.total_covers,
        confirmed: acc.confirmed + row.confirmed,
        cancelled: acc.cancelled + row.cancelled,
        waitlisted: acc.waitlisted + row.waitlisted,
      }),
      { covers: 0, confirmed: 0, cancelled: 0, waitlisted: 0 }
    )
  }, [chartData])

  const busiest = useMemo(() => {
    if (!chartData.length) return null
    return chartData.reduce((max, row) => (row.total_covers > max.total_covers ? row : max))
  }, [chartData])

  const waitlistData = useMemo(() => {
    return (analytics?.waitlist ?? []).map((row) => ({
      status: row.status.replace(/_/g, ' '),
      total: Number(row.total) || 0,
    }))
  }, [analytics?.waitlist])

  if (!analytics) {
    return null
  }

  const rangeHint =
    activeRange === 'day'
      ? t('analytics.rangeDay')
      : activeRange === 'week'
        ? t('analytics.rangeWeek')
        : t('analytics.rangeMonth')

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>{t('analytics.title')}</CardTitle>
            <CardDescription>{t('analytics.description')}</CardDescription>
          </div>
          {busiest && (
            <Badge variant="outline" className="text-xs shrink-0 w-fit">
              {activeRange === 'day'
                ? t('analytics.busiestHour', {
                    label: formatBusiestLabel(busiest.hour_slot, activeRange),
                    covers: busiest.total_covers,
                  })
                : t('analytics.busiestDay', {
                    label: formatBusiestLabel(busiest.hour_slot, activeRange),
                    covers: busiest.total_covers,
                  })}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs
          value={activeRange}
          onValueChange={(value) => onRangeChange?.(value as 'day' | 'week' | 'month')}
        >
          <TabsList>
            <TabsTrigger value="day">{t('analytics.tabs.day')}</TabsTrigger>
            <TabsTrigger value="week">{t('analytics.tabs.week')}</TabsTrigger>
            <TabsTrigger value="month">{t('analytics.tabs.month')}</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-lg border bg-brand-ultra px-3 py-2">
            <p className="text-[10px] text-ink-muted">{t('analytics.stats.totalCovers')}</p>
            <p className="text-lg font-bold text-ink">{totals.covers}</p>
          </div>
          <div className="rounded-lg border px-3 py-2">
            <p className="text-[10px] text-ink-muted">{t('analytics.stats.confirmed')}</p>
            <p className="text-lg font-bold text-mint">{totals.confirmed}</p>
          </div>
          <div className="rounded-lg border px-3 py-2">
            <p className="text-[10px] text-ink-muted">{t('analytics.stats.cancelled')}</p>
            <p className="text-lg font-bold text-red">{totals.cancelled}</p>
          </div>
          <div className="rounded-lg border px-3 py-2">
            <p className="text-[10px] text-ink-muted">{t('analytics.stats.waitlisted')}</p>
            <p className="text-lg font-bold text-amber">{totals.waitlisted}</p>
          </div>
        </div>

        <div>
          <p className="text-xs text-ink-muted mb-2">{rangeHint}</p>
          <div className="h-52">
            {chartData.length === 0 ? (
              <div className="h-full flex items-center justify-center rounded-lg border border-dashed text-sm text-ink-muted">
                {t('analytics.chart.emptyReservations')}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
                  <ChartXAxis
                    dataKey="label"
                    type="category"
                    tick={chartTheme.tick}
                    axisLine={{ stroke: chartTheme.axis }}
                    interval={activeRange === 'month' ? 'preserveStartEnd' : 0}
                    angle={activeRange === 'month' ? -35 : 0}
                    textAnchor={activeRange === 'month' ? 'end' : 'middle'}
                    height={activeRange === 'month' ? 48 : 28}
                  />
                  <ChartYAxis
                    width={36}
                    allowDecimals={false}
                    tick={chartTheme.tick}
                    axisLine={{ stroke: chartTheme.axis }}
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent />}
                    labelFormatter={(_, payload) => {
                      const row = payload?.[0]?.payload as ChartPoint | undefined
                      if (!row) return ''
                      return new Date(row.hour_slot).toLocaleString()
                    }}
                  />
                  <ChartLegend />
                  <ChartArea
                    type="monotone"
                    dataKey="total_covers"
                    name={t('analytics.chart.covers')}
                    stroke={chartTheme.series[0]}
                    fill={chartTheme.series[0]}
                    fillOpacity={0.12}
                    strokeWidth={2}
                  />
                  <ChartArea
                    type="monotone"
                    dataKey="cancelled"
                    name={t('analytics.chart.cancelled')}
                    stroke={chartTheme.series[1]}
                    fill="none"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div>
          <p className="text-xs text-ink-muted mb-2">{t('analytics.chart.waitlistByStatus')}</p>
          <div className="h-44">
            {waitlistData.length === 0 ? (
              <div className="h-full flex items-center justify-center rounded-lg border border-dashed text-sm text-ink-muted">
                {t('analytics.chart.emptyWaitlist')}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={waitlistData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
                  <ChartXAxis
                    dataKey="status"
                    tick={chartTheme.tick}
                    axisLine={{ stroke: chartTheme.axis }}
                  />
                  <ChartYAxis
                    allowDecimals={false}
                    width={32}
                    tick={chartTheme.tick}
                    axisLine={{ stroke: chartTheme.axis }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} cursor={chartTheme.cursor} />
                  <ChartBar
                    dataKey="total"
                    name={t('analytics.chart.guests')}
                    fill={chartTheme.series[3]}
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
