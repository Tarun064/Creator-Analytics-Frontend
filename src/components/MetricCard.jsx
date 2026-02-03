export default function MetricCard({ title, value, subtitle, icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-card hover:shadow-soft transition-shadow duration-200 animate-slide-up">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 truncate">{title}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 truncate">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
        </div>
        {icon && (
          <span className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-2xl" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
    </div>
  )
}
