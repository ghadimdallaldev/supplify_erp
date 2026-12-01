import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col items-center justify-center rounded-lg border border-dashed border-[var(--app-border-mid)] bg-[var(--app-bg-subtle)] px-4 py-7 text-center sm:px-6 sm:py-9',
        className
      )}
    >
      <div role="status" className="min-w-0 break-words">
        {icon && (
          <div
            className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--app-border)] bg-[var(--brand-pale)] text-[var(--brand-mid)]"
            aria-hidden
          >
            {icon}
          </div>
        )}
        <p className="text-sm font-semibold text-[var(--text)]">{title}</p>
        {description && (
          <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-[var(--text-mid)]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="action-bar mt-4 justify-center">{action}</div>}
    </div>
  )
}
