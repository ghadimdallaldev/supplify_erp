import type { KpiCardProps } from './dashboardShared'

function isZero(value: string | number) {
  if (typeof value === 'number') return value === 0
  return !/[1-9]/.test(value)
}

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
        const empty = isZero(kpi.value)
        const attention = kpi.kpiKey === 'pending' && !empty
        return (
          <div
            key={kpi.kpiKey}
            className="dashboard-kpi"
            data-testid={`dashboard-kpi-${kpi.kpiKey}`}
            data-empty={empty || undefined}
          >
            <p className="dashboard-kpi-label">
              {attention && <span className="dashboard-kpi-dot" aria-hidden />}
              {kpi.label}
            </p>
            <p className="dashboard-kpi-value">{kpi.value}</p>
            {kpi.meta && <p className="dashboard-kpi-meta">{kpi.meta}</p>}
          </div>
        )
      })}
    </div>
  )
}
