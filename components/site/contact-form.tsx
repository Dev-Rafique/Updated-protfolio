'use client'

import { CheckCircle2, Info, Loader2, Send } from 'lucide-react'
import { useActionState, useState } from 'react'
import { submitContact, type ContactState } from '@/app/actions/contact'
import { PROJECT_TYPES } from '@/lib/site'
import { cn } from '@/lib/utils'

const initial: ContactState = { status: 'idle' }

const fieldBase =
  'w-full rounded-md border border-input bg-background px-3.5 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring/40 aria-invalid:border-destructive'

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial)
  const [startedAt] = useState(() => Date.now())

  if (state.status === 'success') {
    return (
      <div role="status" className="flex h-full flex-col items-start gap-4 rounded-xl border border-border bg-background p-8">
        <CheckCircle2 className="size-8 text-signal" aria-hidden />
        <h3 className="text-xl font-semibold">Message received</h3>
        <p className="leading-relaxed text-muted-foreground">{state.message}</p>
      </div>
    )
  }

  const err = state.fieldErrors ?? {}
  const v = state.values ?? {}

  return (
    <form
      action={action}
      className="relative flex flex-col gap-5 rounded-xl border border-border bg-background p-6 md:p-8"
      aria-describedby={state.message ? 'form-status' : undefined}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" error={err.name}>
          <input
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            defaultValue={v.name}
            aria-invalid={Boolean(err.name)}
            aria-describedby={err.name ? 'name-error' : undefined}
            className={cn(fieldBase, 'h-11')}
          />
        </Field>
        <Field label="Email" id="email" error={err.email}>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            defaultValue={v.email}
            aria-invalid={Boolean(err.email)}
            aria-describedby={err.email ? 'email-error' : undefined}
            className={cn(fieldBase, 'h-11')}
          />
        </Field>
      </div>

      <Field label="Project type" id="projectType" error={err.projectType}>
        <select
          id="projectType"
          name="projectType"
          required
          defaultValue={v.projectType ?? ''}
          aria-invalid={Boolean(err.projectType)}
          aria-describedby={err.projectType ? 'projectType-error' : undefined}
          className={cn(fieldBase, 'h-11')}
        >
          <option value="" disabled>
            Choose one
          </option>
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Project details" id="message" error={err.message}>
        <textarea
          id="message"
          name="message"
          required
          minLength={20}
          maxLength={4000}
          rows={5}
          defaultValue={v.message}
          placeholder="What are you building, and what does success look like?"
          aria-invalid={Boolean(err.message)}
          aria-describedby={err.message ? 'message-error' : undefined}
          className={cn(fieldBase, 'resize-y py-3 leading-relaxed')}
        />
      </Field>

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      {state.message ? (
        <p
          id="form-status"
          role={state.status === 'error' ? 'alert' : 'status'}
          className={cn(
            'flex items-start gap-2 rounded-md border px-3 py-2.5 text-sm leading-relaxed',
            state.status === 'error' ? 'border-destructive/40 text-destructive' : 'border-border text-muted-foreground',
          )}
        >
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
        {pending ? 'Sending…' : 'Send project inquiry'}
      </button>
    </form>
  )
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string
  id: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
