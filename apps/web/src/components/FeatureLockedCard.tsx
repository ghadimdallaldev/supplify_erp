import { Lock } from 'lucide-react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'
import { getFeatureUpgradeCopy } from '../lib/upgradeCopy'

type FeatureLockedCardProps = {
  featureKey: string
  featureName?: string
  currentPlan?: string | null
  recommendedPlans?: string[]
  upgradeUrl?: string
  className?: string
  children?: React.ReactNode
}

export function FeatureLockedCard({
  featureKey,
  featureName,
  currentPlan,
  recommendedPlans = [],
  upgradeUrl = '/app/settings',
  className = '',
  children,
}: FeatureLockedCardProps) {
  const navigate = useNavigate()
  const displayName = featureName || featureKey.replace(/_/g, ' ')
  const upgradeCopy = getFeatureUpgradeCopy(featureKey)
  const planToUnlock = upgradeCopy?.plan ?? recommendedPlans[0] ?? 'Scale'
  const valueProp = upgradeCopy?.value

  return (
    <div
      className={`rounded-lg border border-line bg-surface p-4 ${className}`}
      title={valueProp ?? undefined}
    >
      <div className="mb-3 flex items-start gap-2.5">
        <Lock className="mt-0.5 size-4 shrink-0 text-ink-muted" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink">{displayName}</p>
          <p className="mt-0.5 text-sm text-ink-muted">
            {valueProp ? (
              valueProp
            ) : (
              <>
                Not available on your current plan
                {currentPlan ? ` (${currentPlan})` : ''}.
                {recommendedPlans.length > 0 && (
                  <> Upgrade to {recommendedPlans.slice(0, 2).join(' or ')} to unlock.</>
                )}
              </>
            )}
          </p>
        </div>
      </div>
      {children && <div className="mb-3">{children}</div>}
      <Button
        size="sm"
        onClick={() => navigate(upgradeUrl)}
        title={valueProp ?? `Upgrade to ${planToUnlock} to unlock ${displayName}`}
      >
        View plans
      </Button>
    </div>
  )
}
