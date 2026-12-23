import { useEffect, useId, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, MouseEvent } from 'react'
import { CheckCircle, Info, WarningCircle, X } from '@phosphor-icons/react'
import { workshopContent } from '../content/workshop'
import { submitReservation } from '../lib/reserve'
import { Button } from './ui/Button'
import { Field } from './ui/Field'

type Phase = 'idle' | 'submitting' | 'success'
type FieldKey = 'name' | 'email' | 'consent'
type FieldErrors = Partial<Record<FieldKey, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export interface ReserveDialogProps {
  onClose: () => void
}

function updateError(errors: FieldErrors, key: FieldKey, message: string | undefined): FieldErrors {
  const next: FieldErrors = { ...errors }
  if (message) {
    next[key] = message
  } else {
    delete next[key]
  }
  return next
}

export function ReserveDialog({ onClose }: ReserveDialogProps) {
  const dialog = workshopContent.reservationDialog

  const [phase, setPhase] = useState<Phase>('idle')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [workflow, setWorkflow] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [attempted, setAttempted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedEmail, setSubmittedEmail] = useState('')

  const panelRef = useRef<HTMLDivElement | null>(null)
  const nameRef = useRef<HTMLInputElement | null>(null)
  const emailRef = useRef<HTMLInputElement | null>(null)
  const consentRef = useRef<HTMLInputElement | null>(null)
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null)

  const uid = useId()
  const titleId = `${uid}-title`
  const introId = `${uid}-intro`
  const consentId = `${uid}-consent`
  const consentErrorId = `${uid}-consent-error`
  const successHeadingId = `${uid}-success-heading`
  const successBodyId = `${uid}-success-body`
  const submitErrorId = `${uid}-submit-error`

  const isSubmitting = phase === 'submitting'

  const validateName = (value: string): string | undefined =>
    value.trim() === '' ? dialog.validation.name : undefined

  const validateEmail = (value: string): string | undefined => {
    const trimmed = value.trim()
    if (trimmed === '') return dialog.validation.emailEmpty
    return EMAIL_PATTERN.test(trimmed) ? undefined : dialog.validation.emailInvalid
  }

  const validateConsent = (checked: boolean): string | undefined =>
    checked ? undefined : dialog.validation.consent

  // Lock background scroll while the dialog is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Opening focus starts on the full name field.
  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  // Move focus to the success heading once the request resolves.
  useEffect(() => {
    if (phase === 'success') {
      successHeadingRef.current?.focus()
    }
  }, [phase])

  // Escape closes, Tab cycles inside the dialog. Both are ignored while submitting.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (phase === 'submitting') return
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('disabled'))
      if (focusables.length === 0) {
        event.preventDefault()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [phase, onClose])

  const handleNameChange = (value: string) => {
    setName(value)
    if (attempted) setErrors((prev) => updateError(prev, 'name', validateName(value)))
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (attempted) setErrors((prev) => updateError(prev, 'email', validateEmail(value)))
  }

  const handleConsentChange = (event: ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked
    setConsent(checked)
    if (attempted) setErrors((prev) => updateError(prev, 'consent', validateConsent(checked)))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (phase === 'submitting') return

    const nextErrors: FieldErrors = {
      name: validateName(name),
      email: validateEmail(email),
      consent: validateConsent(consent),
    }
    setAttempted(true)

    if (nextErrors.name || nextErrors.email || nextErrors.consent) {
      setErrors(nextErrors)
      if (nextErrors.name) nameRef.current?.focus()
      else if (nextErrors.email) emailRef.current?.focus()
      else consentRef.current?.focus()
      return
    }

    setErrors({})
    setSubmitError(null)
    setPhase('submitting')

    void (async () => {
      const result = await submitReservation({
        fullName: name.trim(),
        email: email.trim(),
        workflow: workflow.trim(),
        consent,
      })
      if (result.ok) {
        setSubmittedEmail(email.trim())
        setPhase('success')
      } else {
        setPhase('idle')
        setSubmitError(result.error)
      }
    })()
  }

  const handleOverlayMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (phase === 'submitting') return
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      onMouseDown={handleOverlayMouseDown}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={phase === 'success' ? successBodyId : introId}
        className="flex max-h-full w-full max-w-lg shrink-0 flex-col overflow-y-auto rounded-2xl border border-line bg-surface p-8"
      >
        <div className="flex shrink-0 items-start justify-between gap-4">
          <h2 id={titleId} className="heading-4 text-ink">
            {dialog.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label={dialog.closeLabel}
            className="flex size-10 shrink-0 items-center justify-center rounded-lg text-ink transition-colors duration-300 ease-base hover:bg-paper disabled:cursor-not-allowed disabled:opacity-60"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>

        {phase === 'success' ? (
          <div className="mt-6 flex shrink-0 flex-col gap-6">
            <span className="flex size-10 items-center justify-center rounded-lg bg-yellow">
              <CheckCircle aria-hidden="true" className="size-6 text-ink" />
            </span>
            <h2
              id={successHeadingId}
              tabIndex={-1}
              ref={successHeadingRef}
              className="heading-4 text-ink focus:outline-hidden"
            >
              {dialog.success.heading}
            </h2>
            <p id={successBodyId} className="body-3 text-muted">
              {dialog.success.body} {submittedEmail}.
            </p>
            <Button variant="ink" onClick={onClose} className="w-full">
              {dialog.success.button}
            </Button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="mt-6 flex shrink-0 flex-col gap-6">
            <p id={introId} className="body-3 text-muted">
              {dialog.intro}
            </p>

            <div className="flex items-start gap-2 rounded-lg border border-line bg-paper p-3">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink" />
              <p className="body-6 text-ink">{dialog.demoNote}</p>
            </div>

            {submitError ? (
              <div role="alert" className="flex items-start gap-2 rounded-lg border border-line bg-paper p-3">
                <WarningCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink" />
                <p id={submitErrorId} className="body-6 text-ink">
                  {submitError}
                </p>
              </div>
            ) : null}

            <div className="flex flex-col gap-4">
              <Field
                label={dialog.fields.fullName.label}
                name="name"
                value={name}
                onValueChange={handleNameChange}
                onBlur={() => {
                  if (attempted) setErrors((prev) => updateError(prev, 'name', validateName(name)))
                }}
                autoComplete={dialog.fields.fullName.autocomplete}
                placeholder={dialog.fields.fullName.placeholder}
                required={dialog.fields.fullName.required}
                disabled={isSubmitting}
                error={errors.name}
                inputRef={nameRef}
              />
              <Field
                label={dialog.fields.workEmail.label}
                name="email"
                type="email"
                value={email}
                onValueChange={handleEmailChange}
                onBlur={() => {
                  if (attempted) setErrors((prev) => updateError(prev, 'email', validateEmail(email)))
                }}
                inputMode={dialog.fields.workEmail.inputmode as 'email'}
                autoComplete={dialog.fields.workEmail.autocomplete}
                placeholder={dialog.fields.workEmail.placeholder}
                required={dialog.fields.workEmail.required}
                disabled={isSubmitting}
                error={errors.email}
                inputRef={emailRef}
              />
              <Field
                label={dialog.fields.workflow.label}
                name="workflow"
                value={workflow}
                onValueChange={setWorkflow}
                helper={dialog.fields.workflow.helper}
                multiline
                rows={3}
                required={dialog.fields.workflow.required}
                disabled={isSubmitting}
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-start gap-2">
                <input
                  ref={consentRef}
                  id={consentId}
                  name="consent"
                  type="checkbox"
                  checked={consent}
                  disabled={isSubmitting}
                  required={dialog.consent.required}
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? consentErrorId : undefined}
                  onChange={handleConsentChange}
                  className="mt-0.5 size-4 shrink-0 rounded accent-ink"
                />
                <label htmlFor={consentId} className="body-5 text-ink">
                  {dialog.consent.prefix}
                  <a
                    href="/privacy.html"
                    className="text-ink underline underline-offset-2"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {dialog.consent.linkLabel}
                  </a>
                  {dialog.consent.suffix}
                </label>
              </div>
              {errors.consent ? (
                <p id={consentErrorId} className="flex items-start gap-1 body-4 text-ink">
                  <WarningCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  <span>{errors.consent}</span>
                </p>
              ) : null}
            </div>

            {isSubmitting ? (
              <>
                <div
                  aria-hidden="true"
                  className="flex flex-col gap-3 rounded-lg border border-line bg-paper p-4"
                >
                  <span className="block h-4 w-3/4 bg-line/60 dialog-skeleton" />
                  <span className="block h-3 w-full bg-line/60 dialog-skeleton" />
                  <span className="block h-3 w-1/2 bg-line/60 dialog-skeleton" />
                </div>
                <p role="status" className="sr-only">
                  {dialog.loading.accessibleLabel}
                </p>
              </>
            ) : null}

            <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full">
              {isSubmitting ? dialog.submit.submitting : dialog.submit.label}
            </Button>
          </form>
        )}
      </div>
    </div>
  )
}
