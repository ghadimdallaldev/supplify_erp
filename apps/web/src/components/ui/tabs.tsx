import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { useTranslation } from 'react-i18next'

import { cn } from '../../lib/utils'

const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(({ dir, ...props }, ref) => {
  const { i18n } = useTranslation('common')
  return (
    <TabsPrimitive.Root
      dir={dir ?? (i18n?.dir?.() === 'rtl' ? 'rtl' : 'ltr')}
      ref={ref}
      {...props}
    />
  )
})
Tabs.displayName = TabsPrimitive.Root.displayName

type TabsListProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & {
  slidingIndicator?: boolean
}

const TabsList = React.forwardRef<React.ElementRef<typeof TabsPrimitive.List>, TabsListProps>(
  ({ className, children, slidingIndicator = false, ...props }, ref) => {
    const listRef = React.useRef<HTMLDivElement>(null)
    const indicatorRef = React.useRef<HTMLSpanElement>(null)
    React.useImperativeHandle(ref, () => listRef.current!, [])

    React.useLayoutEffect(() => {
      const list = listRef.current
      const indicator = indicatorRef.current
      if (!slidingIndicator || !list || !indicator || typeof ResizeObserver === 'undefined') return

      // UI Moments Leaf Tabs positions a shared surface behind the active tab.
      // Measure each target so Arabic labels, wrapped rows, and variable widths fit.
      function positionIndicator() {
        if (!list || !indicator) return
        const active = list.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
        if (!active || active.offsetWidth === 0) {
          delete list.dataset.indicatorReady
          return
        }
        indicator.style.width = `${active.offsetWidth}px`
        indicator.style.height = `${active.offsetHeight}px`
        indicator.style.translate = `${active.offsetLeft}px ${active.offsetTop}px`
        list.dataset.indicatorReady = 'true'
      }

      const sizes = new ResizeObserver(positionIndicator)
      function observeTabs() {
        if (!list) return
        sizes.disconnect()
        sizes.observe(list)
        list.querySelectorAll('[role="tab"]').forEach((tab) => sizes.observe(tab))
      }
      observeTabs()
      positionIndicator()
      const mutations = new MutationObserver((records) => {
        if (records.some((record) => record.type === 'childList')) observeTabs()
        positionIndicator()
      })
      mutations.observe(list, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['data-state'],
      })
      return () => {
        delete list.dataset.indicatorReady
        sizes.disconnect()
        mutations.disconnect()
      }
    }, [slidingIndicator])

    return (
      <TabsPrimitive.List
        ref={listRef}
        className={cn(
          'tabs-scroll inline-flex h-auto min-h-10 w-full max-w-full items-center justify-start gap-0.5 rounded-lg border border-line bg-surface-mid p-1 text-ink-muted sm:w-auto sm:justify-center',
          slidingIndicator && 'workspace-segmented-tabs relative isolate gap-0.5',
          className
        )}
        {...props}
      >
        {slidingIndicator ? (
          <>
            <span ref={indicatorRef} className="workspace-segmented-indicator" aria-hidden />
            {children}
          </>
        ) : (
          children
        )}
      </TabsPrimitive.List>
    )
  }
)
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-transparent px-3 py-1.5 text-sm font-medium ring-offset-surface focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-line-strong data-[state=active]:bg-surface data-[state=active]:text-brand data-[state=active]:shadow-xs sm:min-h-9',
      className
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-2 ring-offset-surface focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      className
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
