import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Card } from './card'
import { cn } from '../../lib/utils'

export type KpiTone = 'brand' | 'success' | 'warning' | 'danger' | 'neutral' | 'info'

const toneStyles: Record<KpiTone, string> = {
  brand: 'text-ink-muted',
  success: 'text-mint',
  warning: 'text-amber',
  danger: 'text-red',
  neutral: 'text-ink-muted',
  info: 'text-info',
}

export function KpiCard({
  label,
  value,
  description,
  icon: Icon,
  tone = 'brand',
  trend,
  sparkline,
  size = 'md',
  className,
  testId,
}: {
  label: string
  value: ReactNode
  description?: string
  icon: LucideIcon
  tone?: KpiTone
  trend?: ReactNode
  sparkline?: ReactNode
  size?: 'sm' | 'md'
  className?: string
  testId?: string
}) {
  const trendContent = trend ?? sparkline
  return (
    <Card
      className={cn('kpi-card min-w-0', size === 'sm' ? 'p-3 sm:p-4' : 'p-4 xl:p-5', className)}
      data-testid={testId}
    >
      <div className="flex items-start justify-between gap-2">
        <p
          className={cn(
            'min-w-0 break-words font-mono font-semibold text-ink',
            size === 'sm' ? 'text-lg sm:text-xl' : 'text-xl xl:text-2xl'
          )}
        >
          {value}
        </p>
        <Icon className={cn('mt-1 size-4 shrink-0', toneStyles[tone])} aria-hidden />
      </div>
      <p className="mt-1 break-words text-xs font-medium text-ink-muted">{label}</p>
      {trendContent && <div className="mt-2">{trendContent}</div>}
      {description && <p className="mt-2 text-xs text-ink-muted">{description}</p>}
    </Card>
  )
}
