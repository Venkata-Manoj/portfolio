/* =====================================================================
   Contact submission — posts to our secure serverless proxy (/api/contact).
   The Formspree form id lives server-side only; it is never shipped to the client.
   ===================================================================== */

export interface ContactSubmission {
  name: string
  email: string
  message: string
}

export interface ContactResult {
  ok: boolean
  error?: string
}

export async function submitContact(data: ContactSubmission): Promise<ContactResult> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    })
    const body = (await res.json().catch(() => null)) as ContactResult | null
    if (res.ok && body?.ok) return { ok: true }
    return { ok: false, error: body?.error ?? `Submission failed (${res.status})` }
  } catch {
    return { ok: false, error: 'Network error. Please try again.' }
  }
}
