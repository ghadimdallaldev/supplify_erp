import type { TooltipProps } from 'recharts'

type Props = TooltipProps<number | string | Array<number | string>, number | string>

export function ChartTooltipContent({
  active,
  payload = [],
  label,
  labelFormatter,
  formatter,
}: Props) {
  if (!active || payload.length === 0) return null

  const heading = labelFormatter ? labelFormatter(label, payload) : label

  return (
    <div className="glass-regular max-w-64 rounded-lg border px-3 py-2 text-xs text-ink">
      {heading != null && heading !== '' && (
        <p className="mb-1 break-words font-medium text-ink-muted">{heading}</p>
      )}
      <ul className="space-y-1">
        {payload.map((series, index) => {
          if (series.type === 'none' || series.value == null) return null
          const format = series.formatter ?? formatter
          const fallback = Array.isArray(series.value) ? series.value.join(' – ') : series.value
          const formatted = format?.(
            series.value,
            series.name ?? series.dataKey ?? '',
            series,
            index,
            payload
          )
          const [value, name] = Array.isArray(formatted)
            ? formatted
            : [formatted ?? fallback, series.name ?? series.dataKey]
          return (
            <li key={series.dataKey ?? index} className="flex items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-sm"
                  style={{ backgroundColor: series.color ?? series.stroke ?? 'var(--chart-1)' }}
                />
                <span className="break-words">{name}</span>
              </span>
              <span className="shrink-0 font-mono">
                {value}
                {series.unit}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
