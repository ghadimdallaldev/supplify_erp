import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export type InfoBannerTone = 'amber' | 'slate' | 'red' | 'neutral'

const toneStyles: Record<InfoBannerTone, string> = {
  amber: 'border-amber-mid/40 bg-amber-pale text-amber',
  red: 'border-red-mid/40 bg-red-pale text-red',
  slate: 'border-line bg-subtle text-ink-mid',
  neutral: 'border-line bg-surface-mid text-ink-mid',
}

export function InfoBanner({
  tone = 'amber',
  icon: Icon,
  title,
  description,
  action,
  className,
  'data-testid': testId,
}: {
  tone?: InfoBannerTone
  icon?: LucideIcon
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  className?: string
  'data-testid'?: string
}) {
  const styles = toneStyles[tone]
  return (
    <div
      className={cn('rounded-lg border px-4 py-3 text-sm', styles, className)}
      role="status"
      data-testid={testId}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-2">
          {Icon ? <Icon className="mt-0.5 size-4 shrink-0" aria-hidden /> : null}
          <div className="min-w-0">
            <div className="font-semibold">{title}</div>
            {description ? <div className="mt-1 text-ink-mid">{description}</div> : null}
          </div>
        </div>
        {action ? <div className="shrink-0 self-start sm:ms-4">{action}</div> : null}
      </div>
    </div>
  )
}
