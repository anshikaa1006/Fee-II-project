import { act, renderHook, waitFor } from '@testing-library/react'
import useJsonArray from '../../../src/hooks/useJsonArray'

const originalFetch = globalThis.fetch

beforeEach(() => {
  globalThis.fetch = jest.fn()
})

afterEach(() => {
  if (originalFetch) {
    globalThis.fetch = originalFetch
  } else {
    delete globalThis.fetch
  }
})

describe('useJsonArray', () => {
  test('starts in a loading state while the request is pending', () => {
    globalThis.fetch.mockReturnValue(new Promise(() => {}))
    const { result } = renderHook(() => useJsonArray('/events.json', 'events'))

    expect(result.current.loading).toBe(true)
    expect(result.current.data).toEqual([])
    expect(result.current.error).toBe('')
    expect(globalThis.fetch).toHaveBeenCalledWith('/events.json', expect.objectContaining({
      signal: expect.any(AbortSignal),
    }))
  })

  test('returns an array after a successful response', async () => {
    const events = [{ id: 'one' }]
    globalThis.fetch.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue(events),
    })
    const { result } = renderHook(() => useJsonArray('/events.json', 'events'))

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual(events)
    expect(result.current.error).toBe('')
  })

  test('accepts a successful empty array response', async () => {
    globalThis.fetch.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue([]),
    })
    const { result } = renderHook(() => useJsonArray('/events.json', 'events'))

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual([])
    expect(result.current.error).toBe('')
  })

  test('reports a readable error when the request fails', async () => {
    globalThis.fetch.mockResolvedValue({ ok: false, status: 503 })
    const { result } = renderHook(() => useJsonArray('/events.json', 'events'))

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual([])
    expect(result.current.error).toBe(
      'Unable to load events. Please check your connection and try again.',
    )
  })

  test.each([
    ['a non-array response', jest.fn().mockResolvedValue({ id: 'one' })],
    ['a response that cannot be parsed', jest.fn().mockRejectedValue(new Error('Invalid JSON'))],
  ])('reports an error for %s', async (_description, json) => {
    globalThis.fetch.mockResolvedValue({ ok: true, json })
    const { result } = renderHook(() => useJsonArray('/events.json', 'events'))

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual([])
    expect(result.current.error).toBe(
      'Unable to load events. Please check your connection and try again.',
    )
  })

  test('retries a failed request and updates to the successful result', async () => {
    globalThis.fetch
      .mockRejectedValueOnce(new Error('Network unavailable'))
      .mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValue([{ id: 'recovered' }]),
      })
    const { result } = renderHook(() => useJsonArray('/events.json', 'events'))

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.error).not.toBe('')

    act(() => result.current.retry())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(globalThis.fetch).toHaveBeenCalledTimes(2)
    expect(result.current.data).toEqual([{ id: 'recovered' }])
    expect(result.current.error).toBe('')
  })
})
