import { useState, type ReactNode } from 'react'
import { Rows } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../lib/utils'
import { Button } from './button'
import { tableSurfaceClass } from './table-scroll'

/**
 * Consistent wrapper for data tables: a toolbar row with search, filters, and
 * actions above a horizontally scrollable content area.
 *
 * For hybrid card/table pages, prefer {@link ResponsiveDataList} from
 * `./responsive-data-list` (cards below `lg`, compact table at `lg`–`xl`, full
 * table at `xl+`) and wrap table markup in {@link TableScroll} from
 * `./table-scroll` with a descriptive `aria-label`. The inner `overflow-x-auto`
 * below remains a fallback when children are not wrapped in `TableScroll`.
 */
export function DataTableShell({
  search,
  filters,
  actions,
  footer,
  children,
  className,
  stickyHeader = false,
  densityControl = false,
  'data-testid': testId,
}: {
  search?: ReactNode
  filters?: ReactNode
  actions?: ReactNode
  footer?: ReactNode
  children: ReactNode
  className?: string
  /** Keep column headers visible while scrolling table content. */
  stickyHeader?: boolean
  densityControl?: boolean
  'data-testid'?: string
}) {
  const { t } = useTranslation('common')
  const [compact, setCompact] = useState(false)
  const hasToolbar = Boolean(search || filters || actions || densityControl)
  return (
    <div
      className={cn(
        'workspace-data-table min-w-0 overflow-hidden rounded-lg border border-line bg-surface',
        className
      )}
      data-testid={testId}
      data-density={compact ? 'compact' : 'comfortable'}
    >
      {hasToolbar && (
        <div className="flex flex-wrap items-end gap-2.5 border-b border-line p-3 sm:gap-3">
          {search && (
            <div className="min-w-0 basis-full sm:min-w-48 sm:max-w-sm sm:flex-1">{search}</div>
          )}
          {filters && (
            <div className="flex min-w-0 flex-1 flex-wrap items-end gap-2.5 sm:flex-initial">
              {filters}
            </div>
          )}
          {(actions || densityControl) && (
            <div className="flex max-w-full flex-wrap items-center gap-2 sm:ms-auto">
              {actions}
              {densityControl && (
                <Button
                  type="button"
                  size="sm"
                  variant={compact ? 'secondary' : 'ghost'}
                  className="hidden min-h-10 lg:inline-flex"
                  aria-pressed={compact}
                  onClick={() => setCompact((value) => !value)}
                >
                  <Rows aria-hidden className="me-1.5 size-4" />
                  {t('tableDensity.compact')}
                </Button>
              )}
            </div>
          )}
        </div>
      )}
      <div
        className={cn('overflow-x-auto', tableSurfaceClass)}
        data-sticky-table={stickyHeader || undefined}
      >
        {children}
      </div>
      {footer}
    </div>
  )
}

/** Shared class for manual table header cells (prefer TableScroll defaults). */
export { tableHeadCellClass } from './table-scroll'
