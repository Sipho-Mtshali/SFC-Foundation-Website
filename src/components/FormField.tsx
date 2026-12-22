import type { ReactNode } from 'react'

type Props = {
  id: string
  label: string
  required?: boolean
  full?: boolean
  error: string
  children: ReactNode
}

export default function FormField({
  id,
  label,
  required,
  full,
  error,
  children,
}: Props) {
  return (
    <div className={`field ${full ? 'field--full' : ''}`} data-field={id}>
      <label htmlFor={id}>
        {label} {required && <span className="req">*</span>}
      </label>
      {children}
      {error && (
        <span className="err" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}