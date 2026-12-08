import { describe, expect, it, vi } from 'vitest'

const loadNamespaces = vi.fn()

vi.mock('./index', () => ({
  getActiveLocale: () => 'en',
  i18n: {},
  loadNamespaces: (...args: unknown[]) => loadNamespaces(...args),
}))
vi.mock('./pageNamespaces', () => ({ PAGE_I18N: {} }))

import { lazyPage } from './lazyPage'

describe('lazyPage', () => {
  it('starts the chunk and the namespaces together and shares one load with preload', async () => {
    let releaseNamespaces: () => void = () => {}
    loadNamespaces.mockReturnValue(new Promise<void>((r) => (releaseNamespaces = r)))
    const Page = () => null
    const factory = vi.fn().mockResolvedValue({ Page })

    const Lazy = lazyPage(factory, 'Page', ['common'])
    const first = Lazy.preload()

    // The chunk request does not wait for the translations.
    expect(factory).toHaveBeenCalledTimes(1)
    expect(loadNamespaces).toHaveBeenCalledTimes(1)

    const second = Lazy.preload()
    releaseNamespaces()
    await expect(first).resolves.toEqual({ default: Page })
    expect(second).toBe(first)
    expect(factory).toHaveBeenCalledTimes(1)
  })

  it('retries after a failed load', async () => {
    loadNamespaces.mockResolvedValue(undefined)
    const Page = () => null
    const factory = vi
      .fn()
      .mockRejectedValueOnce(new Error('chunk failed'))
      .mockResolvedValue({ Page })
    const Lazy = lazyPage(factory, 'Page', ['common'])

    await expect(Lazy.preload()).rejects.toThrow('chunk failed')
    await expect(Lazy.preload()).resolves.toEqual({ default: Page })
    expect(factory).toHaveBeenCalledTimes(2)
  })
})
