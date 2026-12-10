import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Badge } from '../ui/badge'
import { ensureNamespace } from '../../i18n'

export type DeliveryEtaCardProps = {
  primary: string
  secondary?: string | null
  showLowConfidence?: boolean
  unavailableMessage?: string | null
  unavailableIsDestinationMissing?: boolean
  testId?: string
}

export function DeliveryEtaCard({
  primary,
  secondary,
  showLowConfidence,
  unavailableMessage,
  unavailableIsDestinationMissing,
  testId = 'delivery-eta-card',
}: DeliveryEtaCardProps) {
  const { t } = useTranslation('fulfillment')

  useEffect(() => {
    void ensureNamespace('fulfillment')
  }, [])

  if (unavailableMessage) {
    return (
      <p
        className={`rounded-lg border px-3 py-2 text-xs ${
          unavailableIsDestinationMissing
            ? 'border-amber-mid/40 bg-amber-pale text-amber dark:border-amber-mid dark:bg-amber-mid/40 dark:text-amber'
            : 'border-line text-ink-muted'
        }`}
        data-testid={testId}
      >
        {unavailableMessage}
      </p>
    )
  }

  return (
    <div
      className="rounded-lg border border-line bg-surface-muted/40 px-3 py-2.5"
      data-testid={testId}
    >
      <p className="text-sm font-semibold text-ink" data-testid={`${testId}-primary`}>
        {primary}
      </p>
      {secondary ? (
        <p className="mt-0.5 text-xs text-ink-muted" data-testid={`${testId}-secondary`}>
          {secondary}
        </p>
      ) : null}
      {showLowConfidence ? (
        <Badge variant="outline" className="mt-2 text-xs" data-testid={`${testId}-confidence`}>
          {t('tracking.eta.lowConfidence')}
        </Badge>
      ) : null}
    </div>
  )
}
