import { useState, type FormEvent } from 'react'

type Rule = { required?: boolean; email?: boolean }

export function useFormValidation(rules: Record<string, Rule>) {
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const next: Record<string, boolean> = {}
    let valid = true

    Object.entries(rules).forEach(([name, rule]) => {
      const el = form.elements.namedItem(name) as HTMLInputElement | null
      if (!el) return
      const value = el.value.trim()
      let ok = true
      if (rule.required && !value) ok = false
      if (ok && rule.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) ok = false
      next[name] = !ok
      if (!ok) valid = false
      el.closest('.field')?.classList.toggle('invalid', !ok)
    })

    setErrors(next)
    if (!valid) return false

    setSuccess(true)
    form.reset()
    form.querySelectorAll('.field.invalid').forEach((f) => f.classList.remove('invalid'))
    setTimeout(() => setSuccess(false), 9000)
    return true
  }

  const clearField = (name: string) => {
    setErrors((prev) => (prev[name] ? { ...prev, [name]: false } : prev))
    document.querySelectorAll(`#${name}`).forEach((el) => {
      el.closest('.field')?.classList.remove('invalid')
    })
  }

  return { success, errors, handleSubmit, clearField }
}