export const chartTheme = {
  series: [
    'var(--chart-1)',
    'var(--chart-2)',
    'var(--chart-3)',
    'var(--chart-4)',
    'var(--chart-5)',
  ],
  grid: 'var(--chart-grid)',
  axis: 'var(--chart-axis)',
  tick: { className: 'num text-2xs', fill: 'var(--chart-axis)' },
  cursor: { fill: 'var(--surface-mid)' },
} as const
