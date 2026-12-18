export default function ServiceCard({ service, titleClass = 'text-lg', onInquire }) {
  return (
    <div className="surface-card flex h-full flex-col justify-between gap-4 rounded-2xl p-6">
      <div className="space-y-2">
        <div className={`text-xs font-bold ${service.color}`}>{service.label}</div>
        <h3 className={`${titleClass} font-bold`}>{service.title}</h3>
        <p className="text-sm text-fg-2">{service.text}</p>
      </div>
      {onInquire && (
        <button type="button" onClick={onInquire} className="text-left text-xs font-bold text-brand">
          {service.inquire} →
        </button>
      )}
    </div>
  )
}
