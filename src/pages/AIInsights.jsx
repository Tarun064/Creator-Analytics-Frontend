import { useState, useEffect } from 'react'
import api from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

const priorityStyles = {
  high: 'bg-rose-50 text-rose-800 border-rose-200',
  medium: 'bg-amber-50 text-amber-800 border-amber-200',
  low: 'bg-slate-50 text-slate-700 border-slate-200',
}

export default function AIInsights() {
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/ai/suggestions')
      .then((res) => {
        setItems(res.data.items)
        setTotal(res.data.total)
      })
      .catch(() => {
        setItems([])
        setTotal(0)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">AI Insights</h1>
      <p className="text-slate-600">Personalized suggestions to grow your channel.</p>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-center text-slate-500 shadow-card">
          No AI suggestions yet. Log in as demo@example.com / demo123 to see seeded insights.
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-slate-500">{total} suggestion(s)</p>
          <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl border p-5 sm:p-6 transition-shadow hover:shadow-soft ${priorityStyles[item.priority] || priorityStyles.low}`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{item.insight_type}</span>
                  <span className={`rounded-lg px-2.5 py-1 text-xs font-medium ${priorityStyles[item.priority]}`}>
                    {item.priority}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm opacity-90">{item.content}</p>
                <p className="mt-3 text-xs text-slate-500">
                  {new Date(item.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
