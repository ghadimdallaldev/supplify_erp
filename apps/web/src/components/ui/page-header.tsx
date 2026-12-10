import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function PageHeader({
  title,
  description,
  subtitle,
  actions,
  action,
  breadcrumb,
  size = 'default',
  className,
  'data-testid': testId,
}: {
  title: string
  description?: string
  /** Alias for description (admin compact subtitle) */
  subtitle?: string
  actions?: ReactNode
  /** Alias for actions (AdminPageHeader compat) */
  action?: ReactNode
  breadcrumb?: ReactNode
  size?: 'default' | 'compact'
  className?: string
  'data-testid'?: string
}) {
  const body = description ?? subtitle
  const headerActions = actions ?? action
  const isCompact = size === 'compact'

  return (
    <div
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between',
        isCompact && 'mb-4',
        className
      )}
      data-testid={testId ?? (isCompact ? 'admin-page-header' : undefined)}
    >
      <div className="min-w-0">
        {breadcrumb && <div className="mb-1.5 text-xs text-ink-muted">{breadcrumb}</div>}
        <h1 className={cn('break-words text-2xl font-semibold text-ink', isCompact && 'text-xl')}>
          {title}
        </h1>
        {body && <p className="mt-1.5 max-w-prose text-sm text-ink-muted">{body}</p>}
      </div>
      {headerActions && (
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:justify-end">
          {headerActions}
        </div>
      )}
    </div>
  )
}
