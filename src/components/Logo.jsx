import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" aria-label="Nexzen Digital — home" className="flex items-center gap-2.5 text-base font-extrabold tracking-tight sm:text-lg">
      <span className="h-3 w-3 rounded-full bg-gradient-to-br from-brand to-aqua" aria-hidden="true" />
      <span>
        Nexzen<span className="text-brand">.</span>
      </span>
    </Link>
  )
}
