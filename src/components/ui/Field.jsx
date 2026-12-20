import { useId } from 'react'
import styles from './primitives.module.css'

function useFieldIds(id, error, hint) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const describedBy =
    [error ? `${fieldId}-error` : null, hint && !error ? `${fieldId}-hint` : null].filter(Boolean).join(' ') ||
    undefined
  return { fieldId, describedBy }
}

function Label({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className={styles.label}>
      {children}
      {required ? (
        <span className={styles.req} aria-hidden="true">
          *
        </span>
      ) : null}
    </label>
  )
}

function Messages({ fieldId, error, hint }) {
  return (
    <>
      {hint && !error ? (
        <p id={`${fieldId}-hint`} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${fieldId}-error`} className={styles.error}>
          {error}
        </p>
      ) : null}
    </>
  )
}

export function Input({ label, error, hint, id, className = '', ...rest }) {
  const { fieldId, describedBy } = useFieldIds(id, error, hint)
  return (
    <div className={`${styles.field} ${className}`}>
      <Label htmlFor={fieldId} required={rest.required}>
        {label}
      </Label>
      <input
        id={fieldId}
        className={`${styles.control} ${error ? styles.invalid : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      <Messages fieldId={fieldId} error={error} hint={hint} />
    </div>
  )
}

export function Textarea({ label, error, hint, id, className = '', ...rest }) {
  const { fieldId, describedBy } = useFieldIds(id, error, hint)
  return (
    <div className={`${styles.field} ${className}`}>
      <Label htmlFor={fieldId} required={rest.required}>
        {label}
      </Label>
      <textarea
        id={fieldId}
        className={`${styles.control} ${styles.textarea} ${error ? styles.invalid : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      <Messages fieldId={fieldId} error={error} hint={hint} />
    </div>
  )
}

export function Select({ label, error, hint, id, className = '', children, ...rest }) {
  const { fieldId, describedBy } = useFieldIds(id, error, hint)
  return (
    <div className={`${styles.field} ${className}`}>
      <Label htmlFor={fieldId} required={rest.required}>
        {label}
      </Label>
      <div className={styles.selectWrap}>
        <select
          id={fieldId}
          className={`${styles.control} ${styles.select} ${error ? styles.invalid : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          {...rest}
        >
          {children}
        </select>
      </div>
      <Messages fieldId={fieldId} error={error} hint={hint} />
    </div>
  )
}
