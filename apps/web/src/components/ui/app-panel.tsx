import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function AppPanel({
  title,
  description,
  action,
  titleClassName,
  children,
  footer,
  className,
  testId,
}: {
  title: string
  description?: string
  action?: ReactNode
  titleClassName?: string
  children: ReactNode
  footer?: ReactNode
  className?: string
  testId?: string
}) {
  return (
    <section
      data-testid={testId}
      className={cn('min-w-0 overflow-hidden rounded-lg border border-line bg-surface', className)}
    >
      <header className="border-b border-line px-4 py-3 sm:px-5">
        <div
          className={cn('flex items-center justify-between gap-3', description && 'items-start')}
        >
          <div className="min-w-0">
            <h2 className={cn('text-base font-semibold text-ink', titleClassName)}>{title}</h2>
            {description ? <p className="mt-0.5 text-sm text-ink-mid">{description}</p> : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </header>
      <div className="p-4 sm:p-5">{children}</div>
      {footer ? <div className="border-t border-line px-4 py-3 sm:px-5">{footer}</div> : null}
    </section>
  )
}

export function SummaryMetric({
  label,
  value,
  hint,
  tone = 'default',
  active,
  onClick,
}: {
  label: string
  value: string | number
  hint?: string
  tone?: 'default' | 'mint' | 'amber' | 'danger' | 'brand'
  active?: boolean
  onClick?: () => void
}) {
  const valueClass =
    tone === 'mint'
      ? 'text-mint'
      : tone === 'amber'
        ? 'text-amber'
        : tone === 'danger'
          ? 'text-red'
          : tone === 'brand'
            ? 'text-brand'
            : 'text-ink'

  const content = (
    <>
      <p className="text-xs font-medium text-ink-muted">{label}</p>
      <p className={cn('order-first font-mono text-2xl font-semibold', valueClass)}>{value}</p>
      {hint ? <p className="mt-1.5 text-xs text-ink-mid line-clamp-2">{hint}</p> : null}
    </>
  )

  const shellClass = cn(
    'flex min-w-0 flex-col gap-1 bg-surface px-4 py-3.5 sm:px-5',
    onClick &&
      'cursor-pointer transition-colors duration-ui hover:bg-surface-mid focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
    active && 'bg-brand-pale'
  )

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={cn(shellClass, 'w-full text-start')}
      >
        {content}
      </button>
    )
  }

  return <div className={shellClass}>{content}</div>
}

export function SummaryStrip({
  metrics,
  testId,
  className,
  columns,
}: {
  metrics: Array<{
    label: string
    value: string | number
    hint?: string
    tone?: 'default' | 'mint' | 'amber' | 'danger' | 'brand'
    active?: boolean
    onClick?: () => void
  }>
  testId?: string
  className?: string
  /** Override responsive column count (defaults to metric count, capped at 4 on small screens) */
  columns?: 2 | 3 | 4 | 5 | 6 | 7 | 8
}) {
  const colCount = columns ?? Math.min(metrics.length, 4)
  const gridColsClass =
    colCount <= 2
      ? 'grid-cols-2'
      : colCount === 3
        ? 'grid-cols-2 sm:grid-cols-3'
        : colCount === 4
          ? 'grid-cols-2 sm:grid-cols-4'
          : colCount === 5
            ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
            : colCount === 6
              ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
              : colCount === 7
                ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7'
                : 'grid-cols-2 sm:grid-cols-4 xl:grid-cols-8'

  return (
    <section
      data-testid={testId}
      className={cn(
        'overflow-hidden rounded-lg border border-line bg-surface shadow-xs',
        className
      )}
    >
      <div className={cn('grid gap-px bg-line', gridColsClass)}>
        {metrics.map((metric) => (
          <SummaryMetric key={metric.label} {...metric} />
        ))}
      </div>
    </section>
  )
}
