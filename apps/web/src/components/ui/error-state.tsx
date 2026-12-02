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
        'flex flex-wrap items-center gap-x-4 gap-y-3 rounded-lg border border-[var(--app-border)] bg-[var(--surface)] px-4 py-4 sm:px-5',
        className
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3" role="alert">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--red-pale)] text-[var(--red)]"
          aria-hidden
        >
          {icon ?? <AlertCircle className="h-5 w-5" />}
        </div>
        <div className="min-w-0 break-words py-0.5">
          <p className="text-sm font-semibold text-[var(--text)]">{title}</p>
          {description && (
            <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-mid)]">{description}</p>
          )}
        </div>
      </div>
      {action && <div className="action-bar basis-full ps-12 sm:basis-auto sm:ps-0">{action}</div>}
    </div>
  )
}
