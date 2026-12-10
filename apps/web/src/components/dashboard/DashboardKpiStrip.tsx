import type { KpiCardProps } from './dashboardShared'
import { SummaryMetric } from '../ui/app-panel'

/**
 * One continuous strip of dashboard metrics. Cells are divided by hairlines rather
 * than boxed as separate cards, so the numbers read as a single summary line.
 */
export function DashboardKpiStrip({ kpis }: { kpis: KpiCardProps[] }) {
  if (!kpis.length) return null
  return (
    <div
      className="dashboard-kpi-strip"
      data-testid="dashboard-kpi-grid"
      style={{ ['--kpi-count' as string]: kpis.length }}
    >
      {kpis.map((kpi) => {
        const attention = kpi.kpiKey === 'pending' && Number(kpi.value) > 0
        return (
          <div
            key={kpi.kpiKey}
            className="dashboard-kpi"
            data-testid={`dashboard-kpi-${kpi.kpiKey}`}
          >
            <SummaryMetric
              label={kpi.label}
              value={kpi.value}
              hint={kpi.meta}
              tone={attention ? 'amber' : 'default'}
            />
          </div>
        )
      })}
    </div>
  )
}
