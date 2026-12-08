import { isValidElement, type ReactNode } from 'react'
import { matchRoutes, type RouteObject } from 'react-router-dom'

/**
 * Start downloading a route's lazy page before the user lands on it, so opening a
 * page does not wait for a chunk round trip. Pages are found by walking each matched
 * route's element tree for components created by `lazyPage` (they expose `preload`).
 */

type Preloadable = { preload?: () => Promise<unknown> }

const started = new Set<string>()
let registeredRoutes: RouteObject[] = []

function collectPreloads(node: ReactNode, out: Array<() => Promise<unknown>>, depth = 0) {
  if (depth > 8 || node == null || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const child of node) collectPreloads(child, out, depth + 1)
    return
  }
  if (!isValidElement(node)) return
  const type = node.type as Preloadable
  if (type && typeof type.preload === 'function') out.push(type.preload)
  const props = node.props as { children?: ReactNode; element?: ReactNode }
  collectPreloads(props.children, out, depth + 1)
  collectPreloads(props.element, out, depth + 1)
}

/** Preload the lazy pages for a path. Safe to call repeatedly; each path starts once. */
export function preloadRoute(routes: RouteObject[], href: string): void {
  let pathname: string
  try {
    const url = new URL(href, window.location.origin)
    if (url.origin !== window.location.origin) return
    pathname = url.pathname
  } catch {
    return
  }
  if (started.has(pathname)) return
  started.add(pathname)
  const matches = matchRoutes(routes, pathname) ?? []
  const preloads: Array<() => Promise<unknown>> = []
  for (const match of matches) collectPreloads(match.route.element, preloads)
  for (const preload of preloads) {
    preload().catch(() => {
      // A failed preload is retried by the real navigation.
      started.delete(pathname)
    })
  }
}

function saveData(): boolean {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection
  return Boolean(connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? ''))
}

function anchorFrom(target: EventTarget | null): HTMLAnchorElement | null {
  return target instanceof Element ? target.closest('a[href]') : null
}

/**
 * Preload on intent: pointer hover, keyboard focus or touch start on an in-app link.
 * Returns a cleanup function.
 */
export function installRoutePreloading(routes: RouteObject[]): () => void {
  registeredRoutes = routes
  if (typeof document === 'undefined') return () => {}
  const onIntent = (event: Event) => {
    const anchor = anchorFrom(event.target)
    if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
    preloadRoute(routes, anchor.href)
  }
  document.addEventListener('pointerover', onIntent, { passive: true })
  document.addEventListener('focusin', onIntent)
  document.addEventListener('touchstart', onIntent, { passive: true })
  return () => {
    document.removeEventListener('pointerover', onIntent)
    document.removeEventListener('focusin', onIntent)
    document.removeEventListener('touchstart', onIntent)
  }
}

/**
 * Preload the pages linked from the app navigation while the browser is idle,
 * one at a time. Skipped on data-saver or 2G connections.
 */
export function preloadNavigationLinks(selector = 'nav a[href^="/app"]'): () => void {
  const routes = registeredRoutes
  if (typeof document === 'undefined' || !routes.length || saveData()) return () => {}
  let cancelled = false
  const idle =
    typeof window.requestIdleCallback === 'function'
      ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 3000 })
      : (cb: () => void) => window.setTimeout(cb, 300)
  const hrefs = [
    ...new Set(
      Array.from(document.querySelectorAll<HTMLAnchorElement>(selector)).map((a) => a.href)
    ),
  ]
  const next = () => {
    if (cancelled) return
    const href = hrefs.shift()
    if (!href) return
    preloadRoute(routes, href)
    idle(next)
  }
  const timer = window.setTimeout(() => idle(next), 2000)
  return () => {
    cancelled = true
    window.clearTimeout(timer)
  }
}
