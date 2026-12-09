import { useTranslation } from 'react-i18next'
import { cn } from '../../lib/utils'

const STATUS_STYLES: Record<string, string> = {
  HEALTHY: 'bg-mint-pale text-mint dark:bg-mint-mid dark:text-mint',
  WARNING: 'bg-amber-pale text-amber dark:bg-amber-mid dark:text-amber',
  MISSING_DATA: 'bg-red-pale text-red dark:bg-red-mid dark:text-red',
}

export function RecipeStatusBadge({ status }: { status: string }) {
  const { t } = useTranslation('recipes')
  const label =
    status === 'HEALTHY' || status === 'WARNING' || status === 'MISSING_DATA'
      ? t(`status.${status}`)
      : status

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        STATUS_STYLES[status] || 'bg-muted text-muted-foreground'
      )}
    >
      {label}
    </span>
  )
}
