import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60'

const sizes = {
  lg: 'rounded-full px-6 py-3.5 text-sm',
  md: 'rounded-full px-5 py-3 text-xs',
  sm: 'rounded-full px-4 py-2.5 text-xs',
  block: 'w-full rounded-xl py-2.5 text-xs',
  form: 'w-full rounded-xl py-3 text-sm',
}

const variants = {
  primary: 'bg-brand text-white hover:-translate-y-0.5 hover:brightness-110 active:scale-95',
  secondary: 'surface-card text-fg font-semibold',
}

/** Renders a router <Link> when `to` is given, otherwise a <button>. */
export default function Button({ to, variant = 'primary', size = 'lg', className = '', children, ...props }) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
