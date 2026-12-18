
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

/**
 * Top row of inner pages.
 * Shared 1500px container alignment.
 */
export default function BackBar({
  to = '/',
  label = 'Back to Home',
  children,
}) {
  return (
    <div className="mx-auto flex w-full max-w-[1500px] items-center justify-between gap-4">
      <Link
        to={to}
        className="group inline-flex items-center gap-1.5 text-xs font-bold text-fg-2 transition-colors hover:text-fg"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
        <span>{label}</span>
      </Link>

      <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-fg-3">
        {children || (
          <>
            <span>Our Work</span>
            <span className="h-1 w-1 rounded-full bg-brand" />
            <span>2024 — 2026</span>
          </>
        )}
      </div>
    </div>
  )
}
