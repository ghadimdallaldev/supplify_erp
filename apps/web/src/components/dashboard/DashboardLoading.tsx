import { Skeleton } from '../ui/skeleton'
import './dashboard.css'

export function DashboardLoading() {
  return (
    <div className="page-stack min-w-0" data-testid="dashboard-page" aria-busy="true">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <Skeleton className="h-8 w-64 max-w-full" />
          <Skeleton className="h-4 w-52 max-w-full" />
        </div>
        <Skeleton className="h-10 w-36" />
      </div>
      <div className="dashboard-kpi-strip" style={{ ['--kpi-count' as string]: 4 }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="dashboard-kpi grid gap-2 p-4">
            <Skeleton className="h-6 w-24 max-w-full" />
            <Skeleton className="h-3 w-20 max-w-full" />
            <Skeleton className="h-3 w-16 max-w-full" />
          </div>
        ))}
      </div>
      <div className="dashboard-content-grid dashboard-restaurant-grid">
        <Skeleton className="h-80 rounded-lg" />
        <Skeleton className="h-80 rounded-lg" />
      </div>
      <Skeleton className="h-48 rounded-lg" />
    </div>
  )
}
