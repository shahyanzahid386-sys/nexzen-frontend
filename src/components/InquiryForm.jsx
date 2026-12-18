// ============================================================================
// 1. IMPORTS & SUPABASE CONFIG
// ============================================================================
import { useRef, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { SERVICES, BUDGETS } from '@/data/services'
import { useToast } from '@/context/ToastContext'
import Button from './Button'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// ============================================================================
// 2. VALIDATION & FIELD HELPERS
// ============================================================================
export function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  else if (v.name.trim().length < 2) e.name = 'Name must be at least 2 characters.'
  if (!v.email.trim()) e.email = 'Please enter your work email.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, e.g. alex@company.com.'
  if (!v.service) e.service = 'Choose a service.'
  if (!v.budget) e.budget = 'Choose an estimated budget.'
  if (!v.message.trim()) e.message = 'Tell us a little about your project.'
  else if (v.message.trim().length < 10) e.message = 'Please add a bit more detail (at least 10 characters).'
  return e
}

const inputClass = (invalid) =>
  `surface-card w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-colors focus:border-brand ${invalid ? 'border-coral' : ''
  }`

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-coral">
          {error}
        </p>
      )}
    </div>
  )
}

// ============================================================================
// 3. MAIN COMPONENT & SUPABASE SUBMIT HANDLER
// ============================================================================
/**
 * Project inquiry form with client-side validation. Used in the modal and on /contact.
 * Submits directly to the Supabase `inquiries` table.
 */
export default function InquiryForm({
  defaultService = '',
  idPrefix = 'inquiry',
  source = 'modal',
  submitLabel = 'Send Project Brief',
  onSuccess,
}) {
  const initialService = SERVICES.some((s) => s.title === defaultService)
    ? defaultService
    : SERVICES[0].title

  const empty = {
    name: '',
    email: '',
    service: initialService,
    budget: BUDGETS[0],
    message: '',
  }

  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const formRef = useRef(null)
  const { showToast } = useToast()

  const errors = validate(values)
  const show = (name) => (touched[name] ? errors[name] : undefined)

  const bind = (name) => ({
    id: `${idPrefix}-${name}`,
    name,
    value: values[name],
    'aria-invalid': show(name) ? 'true' : 'false',
    'aria-describedby': show(name) ? `${idPrefix}-${name}-error` : undefined,
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
  })

  // --- Insert inquiry into Supabase ---
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return

    const current = validate(values)
    const keys = Object.keys(current)
    if (keys.length) {
      setTouched({ name: true, email: true, service: true, budget: true, message: true })
      formRef.current?.elements[keys[0]]?.focus()
      return
    }

    setSubmitting(true)

    const { error } = await supabase.from('inquiries').insert([
      {
        name: values.name.trim(),
        email: values.email.trim(),
        service: values.service,
        budget: values.budget,
        message: values.message.trim(),
        source,
        status: 'new',
      },
    ])

    setSubmitting(false)

    if (error) {
      console.error('Inquiry submission failed:', error)
      showToast('Something went wrong. Please try again.')
      return
    }

    setValues(empty)
    setTouched({})
    showToast('Project brief received! We will respond within 24 hours.')
    onSuccess?.()
  }

  // ==========================================================================
  // 4. RENDER
  // ==========================================================================
  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
      <Field id={`${idPrefix}-name`} label="Your Name" error={show('name')}>
        <input
          {...bind('name')}
          type="text"
          autoComplete="name"
          placeholder="Alex Morgan"
          className={inputClass(show('name'))}
        />
      </Field>

      <Field id={`${idPrefix}-email`} label="Work Email" error={show('email')}>
        <input
          {...bind('email')}
          type="email"
          autoComplete="email"
          placeholder="alex@company.com"
          className={inputClass(show('email'))}
        />
      </Field>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field id={`${idPrefix}-service`} label="Service" error={show('service')}>
          <select {...bind('service')} className={inputClass(show('service'))}>
            {SERVICES.map((s) => (
              <option key={s.title} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </Field>

        <Field id={`${idPrefix}-budget`} label="Estimated Budget" error={show('budget')}>
          <select {...bind('budget')} className={inputClass(show('budget'))}>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id={`${idPrefix}-message`} label="Project Brief" error={show('message')}>
        <textarea
          {...bind('message')}
          rows={4}
          placeholder="Tell us about your goals, timeline, and what you are building..."
          className={`${inputClass(show('message'))} resize-y`}
        />
      </Field>

      <Button type="submit" size="form" disabled={submitting}>
        {submitting && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {submitting ? 'Sending…' : submitLabel}
      </Button>
    </form>
  )
}