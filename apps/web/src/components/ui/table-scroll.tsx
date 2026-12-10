import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

/** Standard typography for data table header cells. */
export const tableHeadCellClass = 'bg-subtle text-xs font-medium text-ink-muted'

/** Standard row affordances for selectable data tables. */
export const tableBodyRowClass =
  'border-b border-line transition-colors duration-ui hover:bg-surface-mid data-[state=selected]:bg-brand-pale'

export const tableSurfaceClass =
  'bg-surface [&_th]:text-xs [&_th]:font-medium [&_th]:text-ink-muted [&_tbody_tr]:border-b [&_tbody_tr]:border-line [&_tbody_tr]:transition-colors [&_tbody_tr]:duration-ui [&_tbody_tr]:hover:bg-surface-mid [&_tbody_tr[data-state=selected]]:bg-brand-pale'

/** Horizontal scroll wrapper for data tables on narrow viewports. */
export function TableScroll({
  children,
  className,
  stickyHeader = false,
  'aria-label': ariaLabel = 'Scrollable table',
  'data-testid': testId,
}: {
  children: ReactNode
  className?: string
  /** Keep column headers visible while scrolling table content. */
  stickyHeader?: boolean
  'aria-label'?: string
  'data-testid'?: string
}) {
  return (
    <div
      className={cn(
        'table-scroll mx-0 w-full min-w-0 overflow-x-auto rounded-lg border border-line',
        tableSurfaceClass,
        '[&_th]:px-3 [&_th]:py-3 [&_td]:px-3 [&_td]:py-3 xl:[&_th]:px-4 xl:[&_td]:px-4',
        '[&_th:first-child]:ps-4 [&_td:first-child]:ps-4 xl:[&_th:first-child]:ps-5 xl:[&_td:first-child]:ps-5',
        '[&_th:last-child]:pe-4 [&_td:last-child]:pe-4 xl:[&_th:last-child]:pe-5 xl:[&_td:last-child]:pe-5',
        'overscroll-x-contain focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
        className
      )}
      role="region"
      aria-label={ariaLabel}
      data-testid={testId}
      data-sticky-table={stickyHeader || undefined}
      tabIndex={0}
    >
      {children}
    </div>
  )
}
