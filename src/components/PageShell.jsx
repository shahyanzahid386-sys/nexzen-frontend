
/** Consistent page container. Pass width / padding / spacing utilities via className. */

export default function PageShell({ className = '', children }) {
  return (
    <section className={`w-full mx-auto ${className}`}>
      {children}
    </section>
  )
}
