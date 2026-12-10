import { useEffect, useRef } from 'react'
import { cn } from '../../lib/utils'

type CategoryNavProps = {
  categories: Array<{ id: string; name: string }>
  activeCategoryId?: string
  onSelect: (categoryId: string) => void
  className?: string
  sticky?: boolean
  ariaLabel?: string
}

export function CategoryNav({
  categories,
  activeCategoryId,
  onSelect,
  className,
  sticky = true,
  ariaLabel = 'Menu categories',
}: CategoryNavProps) {
  const navRef = useRef<HTMLDivElement>(null)
  const activeId = activeCategoryId ?? categories[0]?.id

  useEffect(() => {
    if (!activeId || !navRef.current) return
    const pill = navRef.current.querySelector<HTMLElement>(`[data-category-id="${activeId}"]`)
    pill?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [activeId])

  if (!categories.length) return null

  return (
    <div
      ref={navRef}
      className={cn(
        sticky && 'glass-regular sticky top-[73px] z-30',
        '-mx-4 border-b border-line px-4 py-2.5',
        className
      )}
    >
      <div
        className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none"
        role="tablist"
        aria-label={ariaLabel}
      >
        {categories.map((category) => {
          const active = category.id === activeId
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              data-category-id={category.id}
              aria-selected={active}
              onClick={() => onSelect(category.id)}
              className={cn(
                'consumer-category-pill shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium',
                active
                  ? 'bg-brand-solid text-on-brand'
                  : 'text-ink-mid hover:bg-brand-ultra hover:text-ink'
              )}
            >
              {category.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CategoryNav
