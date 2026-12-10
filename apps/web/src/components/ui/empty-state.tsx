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
        'flex min-w-0 flex-col items-center justify-center rounded-lg border border-line bg-surface px-4 py-7 text-center sm:px-6 sm:py-8',
        className
      )}
    >
      <div role="status" className="min-w-0 break-words">
        {icon && (
          <div
            className="mx-auto mb-3 grid size-10 place-items-center rounded-lg border border-line bg-surface-mid text-ink-muted [&>svg]:size-5"
            aria-hidden
          >
            {icon}
          </div>
        )}
        <p className="text-base font-semibold text-ink">{title}</p>
        {description && (
          <p className="mx-auto mt-1 max-w-prose text-sm text-ink-muted">{description}</p>
        )}
      </div>
      {action && <div className="action-bar mt-4 justify-center">{action}</div>}
    </div>
  )
}
