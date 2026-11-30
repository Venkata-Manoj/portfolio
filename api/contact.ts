/* =====================================================================
   Secure contact proxy (Vercel Function).
   - Formspree form id read from server-only FORMSPREE_FORM_ID (never shipped to client).
   - Server-side validation + length caps before forwarding.
   - No upstream internals returned to the caller.
   ===================================================================== */
import type { IncomingMessage, ServerResponse } from 'node:http'

type VercelRequest = IncomingMessage & { body?: unknown }
type VercelResponse = ServerResponse & {
  status(code: number): VercelResponse
  json(body: unknown): void
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f'
const MAX_LEN = { name: 200, email: 254, message: 5000 } as const
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readBody(req: VercelRequest): Record<string, unknown> {
  const b = req.body
  if (!b) return {}
  if (typeof b === 'string') {
    try {
      return JSON.parse(b) as Record<string, unknown>
    } catch {
      return {}
    }
  }
  if (typeof b === 'object') return b as Record<string, unknown>
  return {}
}

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : ''
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ ok: false, error: 'Method not allowed' })
    return
  }

  const body = readBody(req)
  const name = str(body.name)
  const email = str(body.email)
  const message = str(body.message)

  if (!name || !email || !message) {
    res.status(400).json({ ok: false, error: 'name, email and message are required' })
    return
  }
  if (name.length > MAX_LEN.name || email.length > MAX_LEN.email || message.length > MAX_LEN.message) {
    res.status(400).json({ ok: false, error: 'Input too long' })
    return
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ ok: false, error: 'Invalid email address' })
    return
  }

  const formspreeId = process.env.FORMSPREE_FORM_ID ?? 'xaqzelqw'

  try {
    const upstream = await fetch(`${FORMSPREE_ENDPOINT}/${formspreeId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, message }),
    })

    if (!upstream.ok) {
      res.status(502).json({ ok: false, error: 'Could not deliver message. Please try again.' })
      return
    }

    res.status(200).json({ ok: true })
  } catch {
    res.status(502).json({ ok: false, error: 'Could not deliver message. Please try again.' })
  }
}
