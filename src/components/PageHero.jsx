import Reveal from './Reveal'

/** Large editorial page header: eyebrow + h1 on the left, intro text on the right. */
export default function PageHero({ eyebrow, eyebrowClass = 'text-brand', title, text }) {
  return (
    <Reveal className="grid grid-cols-1 items-end gap-8 border-b border-line pb-10 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div className={`text-xs font-bold tracking-widest uppercase ${eyebrowClass}`}>{eyebrow}</div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      </div>
      <div className="lg:col-span-5">
        <p className="text-sm leading-relaxed text-fg-2 sm:text-base">{text}</p>
      </div>
    </Reveal>
  )
}
