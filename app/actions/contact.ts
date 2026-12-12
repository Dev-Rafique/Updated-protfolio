'use server'

import { PROJECT_TYPES, site } from '@/lib/site'

export type ContactState = {
  status: 'idle' | 'success' | 'error' | 'unavailable'
  message?: string
  fieldErrors?: Partial<Record<'name' | 'email' | 'projectType' | 'message', string>>
  values?: Record<string, string>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function str(form: FormData, key: string) {
  const v = form.get(key)
  return typeof v === 'string' ? v.trim() : ''
}

export async function submitContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const name = str(form, 'name')
  const email = str(form, 'email')
  const projectType = str(form, 'projectType')
  const message = str(form, 'message')
  const values = { name, email, projectType, message }

  // Honeypot and minimum fill time: silently accept bots without delivering anything.
  const startedAt = Number(str(form, 'startedAt'))
  if (str(form, 'company') || !Number.isFinite(startedAt) || Date.now() - startedAt < 2500) {
    return { status: 'success', message: 'Thanks — your message has been received.' }
  }

  const fieldErrors: ContactState['fieldErrors'] = {}
  if (name.length < 2 || name.length > 80) fieldErrors.name = 'Please enter your name (2–80 characters).'
  if (!EMAIL_RE.test(email) || email.length > 254) fieldErrors.email = 'Please enter a valid email address.'
  if (!PROJECT_TYPES.includes(projectType as (typeof PROJECT_TYPES)[number]))
    fieldErrors.projectType = 'Please choose a project type.'
  if (message.length < 20 || message.length > 4000)
    fieldErrors.message = 'Please describe your project in 20–4000 characters.'

  if (Object.keys(fieldErrors).length) {
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors, values }
  }

  if (!site.contactWebhookUrl) {
    return {
      status: 'unavailable',
      message:
        'The contact form is not connected to a delivery service yet, so your message was not sent. Please reach out through one of the profile links instead.',
      values,
    }
  }

  try {
    const res = await fetch(site.contactWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, projectType, message, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
  } catch (err) {
    console.error('Contact delivery failed:', err)
    return {
      status: 'error',
      message: 'Something went wrong while sending your message. Please try again in a moment.',
      values,
    }
  }

  return { status: 'success', message: "Thanks — your message is on its way. I'll reply as soon as I can." }
}
