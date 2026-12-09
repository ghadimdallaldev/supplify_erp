import { useTranslation } from 'react-i18next'
import { Badge } from '../ui/badge'
import { cn } from '../../lib/utils'
import type { MenuAllergen, MenuDietaryTag } from '../../lib/consumerMenuTags'

type MenuItemTagBadgesProps = {
  allergens?: string[] | null
  dietaryTags?: string[] | null
  className?: string
  size?: 'sm' | 'xs'
}

export function MenuItemTagBadges({
  allergens,
  dietaryTags,
  className,
  size = 'xs',
}: MenuItemTagBadgesProps) {
  const { t } = useTranslation('consumer')
  const allergenList = allergens ?? []
  const dietaryList = dietaryTags ?? []

  if (!allergenList.length && !dietaryList.length) return null

  const badgeClass =
    size === 'xs' ? 'text-[10px] px-1.5 py-0 font-normal' : 'text-xs px-2 py-0.5 font-normal'

  return (
    <div className={cn('mt-1.5 flex flex-wrap gap-1', className)}>
      {dietaryList.map((tag) => (
        <Badge
          key={`d-${tag}`}
          variant="secondary"
          className={cn(
            badgeClass,
            'border-mint-mid/40 bg-mint-pale text-mint dark:border-mint-mid dark:bg-mint-mid/50 dark:text-mint'
          )}
        >
          {t(`menuTags.dietary.${tag as MenuDietaryTag}`, { defaultValue: tag })}
        </Badge>
      ))}
      {allergenList.map((tag) => (
        <Badge
          key={`a-${tag}`}
          variant="outline"
          className={cn(
            badgeClass,
            'border-amber-mid bg-amber-pale text-amber dark:border-amber-mid dark:bg-amber-mid/40 dark:text-amber'
          )}
        >
          {t(`menuTags.allergen.${tag as MenuAllergen}`, { defaultValue: tag })}
        </Badge>
      ))}
    </div>
  )
}

export default MenuItemTagBadges
