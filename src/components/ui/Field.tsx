import { useId } from 'react'
import type { Ref } from 'react'
import { WarningCircle } from '@phosphor-icons/react'

export interface FieldProps {
  label: string
  name: string
  value: string
  onValueChange: (value: string) => void
  onBlur?: () => void
  type?: 'text' | 'email'
  inputMode?: 'email'
  autoComplete?: string
  placeholder?: string
  helper?: string
  error?: string
  required?: boolean
  disabled?: boolean
  multiline?: boolean
  rows?: number
  inputRef?: Ref<HTMLInputElement>
}

const controlClasses = [
  'w-full rounded-lg border border-line bg-paper px-3 py-2 body-3 text-ink',
  'placeholder:text-muted transition-colors duration-300 ease-base',
  'disabled:cursor-not-allowed disabled:opacity-60',
].join(' ')

export function Field({
  label,
  name,
  value,
  onValueChange,
  onBlur,
  type = 'text',
  inputMode,
  autoComplete,
  placeholder,
  helper,
  error,
  required,
  disabled,
  multiline,
  rows,
  inputRef,
}: FieldProps) {
  const uid = useId()
  const controlId = `${uid}-control`
  const helperId = `${uid}-helper`
  const errorId = `${uid}-error`
  const describedBy =
    [helper ? helperId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={controlId} className="title-4 text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={controlId}
          name={name}
          value={value}
          rows={rows}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onValueChange(event.target.value)}
          onBlur={onBlur}
          className={`${controlClasses} resize-y`}
        />
      ) : (
        <input
          ref={inputRef}
          id={controlId}
          name={name}
          type={type}
          value={value}
          inputMode={inputMode}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onValueChange(event.target.value)}
          onBlur={onBlur}
          className={controlClasses}
        />
      )}
      {helper ? <p id={helperId} className="body-6 text-muted">{helper}</p> : null}
      {error ? (
        <p id={errorId} className="flex items-start gap-1 body-4 text-ink">
          <WarningCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  )
}
