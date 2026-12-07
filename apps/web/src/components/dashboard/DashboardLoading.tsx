import { Skeleton } from '../ui/skeleton'
import { DASHBOARD_STACK_GAP } from './dashboardShared'
import './dashboard.css'

export function DashboardLoading() {
  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', gap: DASHBOARD_STACK_GAP }}
      data-testid="dashboard-page"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Skeleton className="h-9 w-72" style={{ background: 'var(--brand-ultra)' }} />
          <Skeleton className="h-4 w-64" style={{ background: 'var(--brand-ultra)' }} />
        </div>
        <Skeleton className="h-8 w-36" style={{ background: 'var(--brand-ultra)' }} />
      </div>
      <div className="dashboard-kpi-strip" style={{ ['--kpi-count' as string]: 4 }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="dashboard-kpi" style={{ display: 'grid', gap: 10 }}>
            <Skeleton className="h-3 w-20" style={{ background: 'var(--brand-ultra)' }} />
            <Skeleton className="h-8 w-24" style={{ background: 'var(--brand-ultra)' }} />
            <Skeleton className="h-3 w-16" style={{ background: 'var(--brand-ultra)' }} />
          </div>
        ))}
      </div>
      <div className="dashboard-content-grid dashboard-restaurant-grid">
        <Skeleton className="h-80 rounded-xl" style={{ background: 'var(--brand-ultra)' }} />
        <Skeleton className="h-80 rounded-xl" style={{ background: 'var(--brand-ultra)' }} />
      </div>
      <Skeleton className="h-48 rounded-xl" style={{ background: 'var(--brand-ultra)' }} />
    </div>
  )
}
