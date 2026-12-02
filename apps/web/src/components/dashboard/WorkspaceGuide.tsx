import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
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
import { cn } from '../../lib/utils'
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

type StepState = 'visited' | 'skipped' | 'current' | 'upcoming'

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
  const nextIndex = next ? steps.indexOf(next) : -1
  const StepIcon = next ? (stepIcons[next.id] ?? Compass) : CheckCircle2
  const hasSkipped = steps.some((step) => progress.skipped.includes(step.id))
  const stateOf = (step: WorkspaceGuideStep): StepState =>
    progress.reviewed.includes(step.id)
      ? 'visited'
      : progress.skipped.includes(step.id)
        ? 'skipped'
        : step === next
          ? 'current'
          : 'upcoming'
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
      <Button
        variant="outline"
        className="workspace-guide-toggle gap-2"
        onClick={() => setShowGuide(true)}
      >
        <Compass size={16} aria-hidden />
        {t('guide.open')}
      </Button>
    )
  }

  return (
    <section aria-labelledby="workspace-guide-title" className="workspace-guide">
      <div className="workspace-guide-overview">
        <h2 id="workspace-guide-title" className="workspace-guide-title">
          {t(`guide.${variant}`)}
        </h2>
        <p className="workspace-guide-intro">{t('guide.intro')}</p>

        <div
          role="progressbar"
          aria-label={t('guide.progressLabel')}
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={reviewed}
          className="workspace-guide-meter"
        >
          {steps.map((step) => (
            <span key={step.id} className="workspace-guide-segment" data-state={stateOf(step)}>
              <span className="workspace-guide-segment-fill" />
            </span>
          ))}
        </div>
        <p aria-live="polite" className="workspace-guide-count">
          {t('guide.progress', { reviewed, total: steps.length })}
        </p>

        <ol className="workspace-guide-steps">
          {steps.map((step, index) => {
            const state = stateOf(step)
            return (
              <li
                key={step.id}
                className="workspace-guide-step"
                data-state={state}
                aria-current={state === 'current' ? 'step' : undefined}
              >
                <span className="workspace-guide-marker" aria-hidden>
                  {state === 'visited' ? <Check size={13} strokeWidth={2.75} /> : index + 1}
                </span>
                <span className="min-w-0 flex-1">{t(`guide.steps.${step.id}.label`)}</span>
                {state === 'visited' || state === 'skipped' ? (
                  <span className="workspace-guide-step-state">
                    {t(state === 'visited' ? 'guide.stateVisited' : 'guide.stateSkipped')}
                  </span>
                ) : null}
              </li>
            )
          })}
        </ol>
      </div>

      <div className="workspace-guide-focus">
        <div className="workspace-guide-focus-bar">
          <span className="workspace-guide-step-of">
            {next ? t('guide.stepOf', { current: nextIndex + 1, total: steps.length }) : null}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="workspace-guide-press"
            onClick={() => {
              save({ ...progress, dismissed: true })
              setShowGuide(false)
            }}
          >
            {t('guide.later')}
          </Button>
        </div>

        <div key={next?.id ?? 'finished'} className="workspace-guide-focus-body">
          <span className={cn('workspace-guide-icon', !next && 'is-finished')} aria-hidden>
            <StepIcon size={22} strokeWidth={1.75} />
          </span>
          {next ? (
            <>
              <h3 className="workspace-guide-step-title">{t(`guide.steps.${next.id}.label`)}</h3>
              <p className="workspace-guide-step-description">
                {t(`guide.steps.${next.id}.description`)}
              </p>
              {next.saved && <p className="workspace-guide-saved">{t('guide.saved')}</p>}
              <div className="workspace-guide-actions">
                <Button
                  asChild
                  className="workspace-guide-press gap-2"
                  onClick={() => save({ ...progress, reviewed: [...progress.reviewed, next.id] })}
                >
                  <Link to={next.to}>
                    {t('guide.visit')}{' '}
                    <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="workspace-guide-press"
                  onClick={() => save({ ...progress, skipped: [...progress.skipped, next.id] })}
                >
                  {t('guide.skip')}
                </Button>
              </div>
            </>
          ) : (
            <>
              <p role="status" className="workspace-guide-step-title">
                {t('guide.finished')}
              </p>
              <div className="workspace-guide-actions">
                {hasSkipped && (
                  <Button
                    className="workspace-guide-press"
                    onClick={() => save({ ...progress, skipped: [] })}
                  >
                    {t('guide.revisitSkipped')}
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="workspace-guide-press"
                  onClick={() => save(initialProgress)}
                >
                  {t('guide.replay')}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
