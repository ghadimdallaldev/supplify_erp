import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { I18nNamespace } from './config'
import { PAGE_I18N } from './pageNamespaces'
import { getActiveLocale, i18n, loadNamespaces } from './index'

type AnyComponent = ComponentType<any>

/** A lazy page that can start downloading before it renders (link hover, idle time). */
export type PreloadableLazyPage = LazyExoticComponent<AnyComponent> & {
  preload: () => Promise<unknown>
}

/**
 * Lazy-load a page chunk together with its i18n namespaces so the first paint
 * never shows raw key paths (e.g. "cart.page.title") while JSON loads.
 *
 * The chunk and the namespaces download in parallel, and the load is memoized so
 * `preload()` and the render share one request. A failed load is not cached, so a
 * later navigation retries.
 */
export function lazyPage<M extends Record<string, AnyComponent>>(
  factory: () => Promise<M>,
  exportName: keyof M & string,
  namespaces: I18nNamespace[]
): PreloadableLazyPage {
  let pending: Promise<{ default: AnyComponent }> | null = null
  const load = () => {
    if (!pending) {
      pending = Promise.all([loadNamespaces(i18n, getActiveLocale(), namespaces), factory()]).then(
        ([, module]) => ({ default: module[exportName] })
      )
      pending.catch(() => {
        pending = null
      })
    }
    return pending
  }
  const component = lazy(load) as PreloadableLazyPage
  component.preload = load
  return component
}

/** Lazy page using namespace list from {@link PAGE_I18N}. */
export function lazyNamedPage<M extends Record<string, AnyComponent>>(
  factory: () => Promise<M>,
  exportName: keyof typeof PAGE_I18N & keyof M & string
) {
  return lazyPage(factory, exportName, PAGE_I18N[exportName] ?? ['common'])
}
