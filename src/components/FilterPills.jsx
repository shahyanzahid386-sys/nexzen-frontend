export default function FilterPills({ options, value, onChange, label = 'Filter' }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          aria-pressed={value === opt}
          onClick={() => onChange(opt)}
          className={`filter-pill rounded-full px-4 py-2 text-xs font-semibold ${value === opt ? 'active' : ''}`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
