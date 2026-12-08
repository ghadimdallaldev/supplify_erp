import { describe, expect, it, vi } from 'vitest'
import type { ReactNode } from 'react'
import type { RouteObject } from 'react-router-dom'
import { installRoutePreloading, preloadRoute } from './routePreload'

function fakePage(name: string) {
  const preload = vi.fn().mockResolvedValue(undefined)
  const Page = Object.assign(() => null, { preload, displayName: name })
  return Page
}

function Guard({ children }: { children: ReactNode }) {
  return <>{children}</>
}

describe('routePreload', () => {
  it('preloads the lazy page nested inside a matched route element once', () => {
    const Orders = fakePage('Orders')
    const Other = fakePage('Other')
    const routes: RouteObject[] = [
      {
        path: '/app',
        children: [
          {
            path: 'orders',
            element: (
              <Guard>
                <Orders />
              </Guard>
            ),
          },
          { path: 'other', element: <Other /> },
        ],
      },
    ]

    preloadRoute(routes, '/app/orders?tab=open')
    preloadRoute(routes, '/app/orders')

    expect(Orders.preload).toHaveBeenCalledTimes(1)
    expect(Other.preload).not.toHaveBeenCalled()
  })

  it('ignores links to other origins', () => {
    const Page = fakePage('Page')
    preloadRoute([{ path: '/x', element: <Page /> }], 'https://example.com/x')
    expect(Page.preload).not.toHaveBeenCalled()
  })

  it('preloads on hover over an in-app link', () => {
    const Inventory = fakePage('Inventory')
    const cleanup = installRoutePreloading([{ path: '/app/inventory', element: <Inventory /> }])
    const link = document.createElement('a')
    link.href = '/app/inventory'
    link.innerHTML = '<span>Inventory</span>'
    document.body.appendChild(link)

    link.firstElementChild!.dispatchEvent(new Event('pointerover', { bubbles: true }))

    expect(Inventory.preload).toHaveBeenCalledTimes(1)
    cleanup()
    link.remove()
  })
})
