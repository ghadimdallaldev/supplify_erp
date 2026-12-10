import { Skeleton } from './skeleton'

/** Standard loading placeholder for detail pages (replaces full-screen spinners). */
export function DetailPageSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="page-stack mx-auto w-full max-w-content" data-testid="detail-page-skeleton">
      <div className="space-y-2">
        <Skeleton className="h-8 w-56 max-w-full" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full rounded-lg" />
        ))}
      </div>
      <div className="space-y-3 rounded-lg border border-line bg-surface p-4">
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    </div>
  )
}
