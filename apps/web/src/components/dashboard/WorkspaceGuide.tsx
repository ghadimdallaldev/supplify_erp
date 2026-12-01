import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Building2,
  Compass,
  ListChecks,
  MapPin,
  Package,
  ShoppingBag,
  Store,
  Truck,
  Warehouse,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/button'
import './workspace-guide.css'

export type WorkspaceGuideStep = {
  id: string
  to: string
  saved?: boolean
}

const stepIcons: Record<string, typeof Compass> = {
  profile: Building2,
  branches: MapPin,
  suppliers: Store,
  lists: ListChecks,
  warehouses: Warehouse,
  catalog: Package,
  fulfillment: Truck,
  orders: ShoppingBag,
}

type Progress = { reviewed: string[]; skipped: string[]; dismissed: boolean }
const initialProgress: Progress = { reviewed: [], skipped: [], dismissed: false }

function readProgress(key: string): Progress {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (Array.isArray(value?.reviewed)) {
      return {
        reviewed: value.reviewed.filter((id: unknown) => typeof id === 'string'),
        skipped: Array.isArray(value.skipped)
          ? value.skipped.filter((id: unknown) => typeof id === 'string')
          : [],
        dismissed: value.dismissed === true,
      }
    }
  } catch {
    // The guide remains usable for this visit if browser storage is unavailable.
  }
  return initialProgress
}

export function WorkspaceGuide({
  scope,
  variant,
  steps,
  firstRun,
}: {
  scope: string
  variant: 'restaurant' | 'supplier' | 'staff'
  steps: WorkspaceGuideStep[]
  firstRun: boolean
}) {
  const { t } = useTranslation('dashboard')
  const storageKey = `supplify.workspace-guide.v5.${scope}`
  const [progress, setProgress] = useState(() => readProgress(storageKey))
  const isPending = (step: WorkspaceGuideStep) =>
    !progress.reviewed.includes(step.id) && !progress.skipped.includes(step.id)
  const [showGuide, setShowGuide] = useState(
    firstRun && !progress.dismissed && steps.some(isPending)
  )

  const reviewed = steps.filter((step) => !isPending(step)).length
  const next = steps.find(isPending)
  const StepIcon = next ? (stepIcons[next.id] ?? Compass) : Compass
  const hasSkipped = steps.some((step) => progress.skipped.includes(step.id))
  const save = (value: Progress) => {
    setProgress(value)
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // Continue with in-memory progress.
    }
  }

  if (!steps.length) return null

  if (!showGuide) {
    return (
      <Button variant="outline" className="w-fit" onClick={() => setShowGuide(true)}>
        <Compass size={17} aria-hidden />
        {t('guide.open')}
      </Button>
    )
  }

  return (
    <section
      aria-labelledby="workspace-guide-title"
      className="workspace-guide rounded-2xl border p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="workspace-guide-title" className="m-0 text-xl font-semibold text-[var(--text)]">
            {t(`guide.${variant}`)}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{t('guide.intro')}</p>
        </div>
        <Button
          variant="ghost"
          onClick={() => {
            save({ ...progress, dismissed: true })
            setShowGuide(false)
          }}
        >
          {t('guide.later')}
        </Button>
      </div>
      <div className="my-4">
        <p aria-live="polite" className="mb-1 text-sm text-[var(--text-muted)]">
          {t('guide.progress', { reviewed, total: steps.length })}
        </p>
        <progress
          className="workspace-guide-progress"
          aria-label={t('guide.progressLabel')}
          value={reviewed}
          max={steps.length}
        />
      </div>
      {next ? (
        <div className="rounded-xl border bg-[var(--surface)] p-4">
          <div className="mb-3 flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--brand-pale)] text-[var(--brand)]">
              <StepIcon size={20} aria-hidden />
            </span>
            <div className="min-w-0">
              <h3 className="m-0 font-semibold">{t(`guide.steps.${next.id}.label`)}</h3>
              <p className="mb-0 mt-1 text-sm text-[var(--text-muted)]">
                {t(`guide.steps.${next.id}.description`)}
              </p>
            </div>
          </div>
          {next.saved && <p className="mb-3 text-sm font-semibold">{t('guide.saved')}</p>}
          <div className="flex flex-wrap gap-2">
            <Button
              asChild
              onClick={() => save({ ...progress, reviewed: [...progress.reviewed, next.id] })}
            >
              <Link to={next.to}>
                {t('guide.visit')} <ArrowUpRight size={16} aria-hidden />
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={() => save({ ...progress, skipped: [...progress.skipped, next.id] })}
            >
              {t('guide.skip')}
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="text-sm text-[var(--text-muted)]">
            {t('guide.finished')}
          </p>
          {hasSkipped && (
            <Button variant="outline" onClick={() => save({ ...progress, skipped: [] })}>
              {t('guide.revisitSkipped')}
            </Button>
          )}
          <Button variant="outline" onClick={() => save(initialProgress)}>
            {t('guide.replay')}
          </Button>
        </div>
      )}
    </section>
  )
}
