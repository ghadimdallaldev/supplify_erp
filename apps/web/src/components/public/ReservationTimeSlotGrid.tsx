import type { PublicAvailabilitySlot } from '../../types'
import { cn } from '../../lib/utils'
import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'

function formatTime(isoString: string, locale?: string) {
  return new Date(isoString).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
}

type ReservationTimeSlotGridProps = {
  slots: PublicAvailabilitySlot[]
  selectedSlot: string
  onSelect: (startTime: string) => void
  totalCapacity?: number
  showCapacity?: boolean
}

export function ReservationTimeSlotGrid({
  slots,
  selectedSlot,
  onSelect,
  totalCapacity,
  showCapacity = false,
}: ReservationTimeSlotGridProps) {
  const { t, i18n } = useTranslation('reservations')
  return (
    <div
      className="grid grid-cols-2 gap-2 sm:grid-cols-3"
      role="group"
      aria-label={t('slots.group')}
    >
      {slots.map((slot) => {
        const selected = slot.startTime === selectedSlot
        const left = slot.seatsLeft ?? slot.capacityAvailable
        const label =
          slot.status === 'past'
            ? t('slots.past')
            : !slot.isAvailable
              ? t('slots.full')
              : showCapacity
                ? t('slots.capacity', { seats: slot.capacityAvailable })
                : totalCapacity != null && left >= totalCapacity
                  ? t('slots.available')
                  : t('slots.remaining', { seats: left })
        return (
          <button
            key={slot.startTime}
            type="button"
            disabled={!slot.isAvailable}
            aria-pressed={selected}
            onClick={() => onSelect(slot.startTime)}
            className={cn(
              'public-slot consumer-pressable flex min-h-[58px] min-w-0 flex-col rounded-xl border px-3 py-2.5 text-start text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-mid)]',
              selected &&
                'border-[var(--brand-mid)] bg-[var(--brand-pale)] text-[var(--brand-mid)]',
              !selected &&
                slot.isAvailable &&
                'border-[var(--app-border)] hover:border-[var(--brand-light)] hover:bg-[var(--brand-ultra)]',
              !slot.isAvailable && 'border-[var(--app-border)] text-[var(--text-muted)] opacity-60'
            )}
          >
            <span className="flex w-full items-center justify-between gap-1 font-semibold tabular-nums">
              {formatTime(slot.startTime, i18n.resolvedLanguage ?? i18n.language)}
              {selected && <Check size={14} className="shrink-0" aria-hidden />}
            </span>
            <span
              className={cn(
                slot.status === 'past' && 'text-[var(--text-muted)]',
                !slot.isAvailable && slot.status !== 'past' && 'font-medium text-[var(--red)]'
              )}
            >
              {label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { formatTime }
