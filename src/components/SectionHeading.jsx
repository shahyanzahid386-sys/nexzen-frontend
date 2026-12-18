import ArrowLink from './ArrowLink'

/** Eyebrow + title with an optional "view all" link, separated by a rule (home page sections). */
export default function SectionHeading({ eyebrow, eyebrowClass = 'text-brand', title, linkTo, linkLabel }) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
      <div>
        <div className={`mb-1 text-xs font-bold tracking-widest uppercase ${eyebrowClass}`}>{eyebrow}</div>
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {linkTo && <ArrowLink to={linkTo}>{linkLabel}</ArrowLink>}
    </div>
  )
}
