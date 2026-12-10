import type { ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '../../lib/utils'

export function ErrorState({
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
        'flex flex-wrap items-center gap-x-4 gap-y-3 rounded-lg border border-line bg-surface p-4 sm:px-5',
        className
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3" role="alert">
        <div
          className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-mid text-red [&>svg]:size-5"
          aria-hidden
        >
          {icon ?? <AlertCircle />}
        </div>
        <div className="min-w-0 break-words py-0.5">
          <p className="text-sm font-semibold text-ink">{title}</p>
          {description && <p className="mt-0.5 text-sm text-ink-muted">{description}</p>}
        </div>
      </div>
      {action && <div className="action-bar basis-full ps-12 sm:basis-auto sm:ps-0">{action}</div>}
    </div>
  )
}
