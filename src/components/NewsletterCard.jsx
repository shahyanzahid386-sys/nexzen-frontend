import { useState } from 'react'
import { useToast } from '@/context/ToastContext'
import Button from './Button'
import Reveal from './Reveal'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function NewsletterCard() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const { showToast } = useToast()

  const onSubmit = (e) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    setEmail('')
    showToast('Subscribed to Nexzen Digital notes.')
  }

  return (
    <Reveal className="surface-card flex flex-col justify-between gap-6 rounded-3xl p-7 sm:p-10 lg:flex-row lg:items-center">
      <div className="max-w-xl space-y-1.5">
        <div className="text-xs font-bold tracking-widest text-brand uppercase">Studio Dispatch</div>
        <h2 className="text-2xl font-extrabold tracking-tight">Get occasional notes on craft & conversion.</h2>
        <p className="text-sm text-fg-2">No spam—only concise essays and case study lessons.</p>
      </div>
      <form onSubmit={onSubmit} noValidate className="w-full lg:w-auto">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? 'newsletter-error' : undefined}
            placeholder="you@company.com"
            className={`surface-card min-w-[240px] rounded-xl px-4 py-3 text-sm outline-none focus:border-brand ${error ? 'border-coral' : ''}`}
          />
          <Button type="submit" size="form" className="sm:w-auto sm:px-5">
            Subscribe
          </Button>
        </div>
        {error && (
          <p id="newsletter-error" role="alert" className="mt-2 text-xs font-medium text-coral">
            {error}
          </p>
        )}
      </form>
    </Reveal>
  )
}
