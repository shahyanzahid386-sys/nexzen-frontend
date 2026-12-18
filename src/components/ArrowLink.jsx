import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ArrowLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-1.5 text-sm font-bold text-brand ${className}`}>
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}
