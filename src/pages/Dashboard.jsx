import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import MetricCard from '../components/MetricCard'
import ChartCard from '../components/ChartCard'
import LoadingSpinner from '../components/LoadingSpinner'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const PERIODS = [
  { label: '7d', value: 7 },
  { label: '30d', value: 30 },
  { label: '90d', value: 90 },
]

export default function Dashboard() {
  const [periodDays, setPeriodDays] = useState(30)
  const [overview, setOverview] = useState(null)
  const [growth, setGrowth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [connecting, setConnecting] = useState(false)

  const fetchOverview = () => {
    api.get('/analytics/overview', { params: { period_days: periodDays } })
      .then((res) => setOverview(res.data))
      .catch(() => setOverview(null))
  }

  const fetchGrowth = () => {
    api.get('/analytics/growth', { params: { period_days: periodDays } })
      .then((res) => setGrowth(res.data))
      .catch(() => setGrowth(null))
  }

  useEffect(() => {
    setLoading(true)
    Promise.all([
      api.get('/analytics/overview', { params: { period_days: periodDays } }),
      api.get('/analytics/growth', { params: { period_days: periodDays } }),
    ])
      .then(([overviewRes, growthRes]) => {
        setOverview(overviewRes.data)
        setGrowth(growthRes.data)
      })
      .catch(() => {
        setOverview(null)
        setGrowth(null)
      })
      .finally(() => setLoading(false))
  }, [periodDays])

  const connectYouTube = () => {
    setConnecting(true)
    api.post('/youtube/connect', { channel_name: 'My Channel' })
      .then(() => {
        toast.success('YouTube connected (mock data)')
        fetchOverview()
        fetchGrowth()
      })
      .catch(() => toast.error('Failed to connect'))
      .finally(() => setConnecting(false))
  }

  if (loading) return <LoadingSpinner />

  const hasData = overview && (overview.total_videos > 0 || overview.total_views > 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Dashboard</h1>
        <div className="flex items-center gap-2">
          {PERIODS.map((p) => (
            <button
              key={p.value}
              onClick={() => setPeriodDays(p.value)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                periodDays === p.value
                  ? 'bg-primary-600 text-white shadow-soft'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {!hasData && (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-8 sm:p-12 text-center animate-fade-in">
          <p className="text-slate-600 font-medium">Connect your YouTube channel to see analytics.</p>
          <button
            onClick={connectYouTube}
            disabled={connecting}
            className="mt-6 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 disabled:opacity-50 transition-all"
          >
            {connecting ? 'Connecting...' : 'Connect YouTube (mock)'}
          </button>
        </div>
      )}

      {hasData && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard title="Total Views" value={overview.total_views?.toLocaleString() || 0} icon="👁️" />
            <MetricCard title="Total Likes" value={overview.total_likes?.toLocaleString() || 0} icon="👍" />
            <MetricCard title="Total Comments" value={overview.total_comments?.toLocaleString() || 0} icon="💬" />
            <MetricCard
              title="Videos"
              value={overview.total_videos || 0}
              subtitle={`${overview.subscriber_count?.toLocaleString() || 0} subscribers`}
              icon="🎬"
            />
          </div>

          <ChartCard title="Growth (views & subscribers)">
            {growth?.data?.length > 0 ? (
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={growth.data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                    labelStyle={{ color: '#475569' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="views" stroke="#7c3aed" name="Views" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="subscribers" stroke="#10b981" name="Subscribers" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="py-8 text-center text-slate-500">No growth data for this period.</p>
            )}
          </ChartCard>
        </>
      )}
    </div>
  )
}
