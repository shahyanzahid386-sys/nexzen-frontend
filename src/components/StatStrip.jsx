import Reveal from './Reveal'

export default function StatStrip({ items }) {
  return (
    <Reveal className="grid grid-cols-2 divide-y divide-line border-y border-line lg:grid-cols-4 lg:divide-x lg:divide-y-0">
      {items.map((s) => (
        <div key={s.label} className="px-4 py-6">
          <div className={`text-2xl font-extrabold sm:text-3xl ${s.color ?? ''}`}>{s.value}</div>
          <div className="mt-1 text-xs text-fg-3">{s.label}</div>
        </div>
      ))}
    </Reveal>
  )
}
