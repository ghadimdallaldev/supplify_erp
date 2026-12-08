import { afterEach, describe, expect, it, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import { api } from './base'

/**
 * QA-WEB-BUG-006: with RTK Query's built-in `timeout`, aborting a running query threw
 * "Failed to execute 'abort' on 'AbortController': Illegal invocation" and left the
 * underlying fetch running. Session switches and resetApiState abort running queries.
 */
const probe = api.injectEndpoints({
  endpoints: (build) => ({
    qaAbortProbe: build.query<unknown, void>({ query: () => '/qa-abort-probe' }),
  }),
  overrideExisting: true,
})

function makeStore() {
  return configureStore({
    reducer: { [api.reducerPath]: api.reducer, auth: (state = { contextVersion: 0 }) => state },
    middleware: (getDefault) =>
      getDefault({ serializableCheck: false, immutableCheck: false }).concat(api.middleware),
  })
}

function stallingFetch() {
  const signals: AbortSignal[] = []
  const fetchMock = vi.fn((input: Request) => {
    signals.push(input.signal)
    return new Promise<Response>((_resolve, reject) => {
      input.signal.addEventListener('abort', () =>
        reject(new DOMException('Aborted', 'AbortError'))
      )
    })
  })
  vi.stubGlobal('fetch', fetchMock)
  return { fetchMock, signals }
}

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('base query abort and timeout', () => {
  it('aborting a running query aborts the underlying fetch without throwing', async () => {
    const { fetchMock, signals } = stallingFetch()
    const uncaught: unknown[] = []
    const onError = (event: ErrorEvent) => uncaught.push(event.error ?? event.message)
    window.addEventListener('error', onError)
    const store = makeStore()
    const running = store.dispatch(probe.endpoints.qaAbortProbe.initiate())
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))

    running.abort()
    await running.unwrap().catch(() => undefined)
    await new Promise((resolve) => setTimeout(resolve, 0))
    window.removeEventListener('error', onError)
    running.unsubscribe()

    expect(signals[0].aborted).toBe(true)
    expect(uncaught.map(String).join('\n')).not.toMatch(
      /Illegal invocation|ERR_INVALID_THIS|must be of type AbortController/
    )
  })

  it('a stalled request still resolves as TIMEOUT_ERROR after 120 seconds', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    const { fetchMock, signals } = stallingFetch()
    const store = makeStore()
    const running = store.dispatch(probe.endpoints.qaAbortProbe.initiate())
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))

    await vi.advanceTimersByTimeAsync(120_000)
    const result = await running

    expect(signals[0].aborted).toBe(true)
    expect(result.error).toMatchObject({ status: 'TIMEOUT_ERROR' })
    running.unsubscribe()
  })
})
