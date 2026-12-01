import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Card } from './card'
import { cn } from '../../lib/utils'

export type KpiTone = 'brand' | 'success' | 'warning' | 'danger' | 'neutral' | 'info'

const toneStyles: Record<KpiTone, string> = {
  brand: 'var(--brand-action)',
  success: 'var(--mint)',
  warning: 'var(--amber)',
  danger: 'var(--red)',
  neutral: 'var(--text-muted)',
  info: '#2563eb',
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
      className={cn(
        'kpi-card min-w-0 rounded-xl shadow-none',
        size === 'sm' ? 'p-3 sm:p-3.5' : 'p-3.5 xl:p-5',
        className
      )}
      data-testid={testId}
    >
      <div className="mb-2.5 flex items-start justify-between gap-2 xl:mb-3">
        <span className="min-w-0 break-words pt-1 text-xs font-semibold leading-snug text-[var(--text-muted)]">
          {label}
        </span>
        <div
          className={cn(
            'shrink-0 rounded-lg bg-[var(--app-bg-subtle)]',
            size === 'sm' ? 'p-1.5' : 'p-2'
          )}
        >
          <Icon
            className={cn(size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4')}
            style={{ color: toneStyles[tone] }}
            aria-hidden
          />
        </div>
      </div>
      <p
        className={cn(
          'break-words font-semibold tabular-nums leading-tight tracking-tight text-[var(--text)]',
          size === 'sm' ? 'text-lg sm:text-xl' : 'text-xl xl:text-[1.75rem]'
        )}
      >
        {value}
      </p>
      {trendContent && <div className="mt-2">{trendContent}</div>}
      {description && (
        <p className="mt-2 text-[10px] leading-relaxed text-[var(--text-muted)] sm:text-xs">
          {description}
        </p>
      )}
    </Card>
  )
}
