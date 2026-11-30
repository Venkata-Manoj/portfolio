import { describe, it, expect, vi, afterEach } from 'vitest'
import handler from './contact'

interface MockRes {
  statusCode: number
  body: unknown
  headers: Record<string, string>
  status(code: number): MockRes
  json(body: unknown): void
  setHeader(k: string, v: string): void
}

function mockRes(): MockRes {
  return {
    statusCode: 0,
    body: null,
    headers: {},
    status(code: number) {
      this.statusCode = code
      return this
    },
    json(b: unknown) {
      this.body = b
    },
    setHeader(k: string, v: string) {
      this.headers[k] = v
    },
  }
}

const validBody = { name: 'Ada', email: 'ada@example.com', message: 'Hello there' }

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  delete process.env.FORMSPREE_FORM_ID
})

describe('api/contact', () => {
  it('rejects non-POST with 405', async () => {
    const res = mockRes()
    await handler({ method: 'GET' } as never, res as never)
    expect(res.statusCode).toBe(405)
    expect(res.headers['Allow']).toBe('POST')
  })

  it('rejects missing fields with 400', async () => {
    const res = mockRes()
    await handler({ method: 'POST', body: { name: 'Ada' } } as never, res as never)
    expect(res.statusCode).toBe(400)
  })

  it('rejects invalid email with 400', async () => {
    const res = mockRes()
    await handler({ method: 'POST', body: { ...validBody, email: 'nope' } } as never, res as never)
    expect(res.statusCode).toBe(400)
  })

  it('forwards valid submission server-side and hides formspree id', async () => {
    process.env.FORMSPREE_FORM_ID = 'secret-form-id'
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => ({}) }) as Response)
    vi.stubGlobal('fetch', fetchMock)

    const res = mockRes()
    await handler({ method: 'POST', body: validBody } as never, res as never)

    expect(res.statusCode).toBe(200)
    expect(res.body).toEqual({ ok: true })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe('https://formspree.io/f/secret-form-id')
    expect(init.method).toBe('POST')
    expect(JSON.parse(String(init.body))).toEqual(validBody)
    // never leak the formspree id back to the caller
    expect(JSON.stringify(res.body)).not.toContain('secret-form-id')
  })

  it('returns 502 when upstream formspree rejects', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, json: async () => ({}) }) as Response))
    const res = mockRes()
    await handler({ method: 'POST', body: validBody } as never, res as never)
    expect(res.statusCode).toBe(502)
    expect((res.body as { ok: boolean }).ok).toBe(false)
  })
})
