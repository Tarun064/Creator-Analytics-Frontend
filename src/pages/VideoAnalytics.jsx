import { useState, useEffect } from 'react'
import api from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

export default function VideoAnalytics() {
  const [videos, setVideos] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.get('/analytics/videos', { params: { page, page_size: pageSize } })
      .then((res) => {
        setVideos(res.data.items)
        setTotal(res.data.total)
      })
      .catch(() => {
        setVideos([])
        setTotal(0)
      })
      .finally(() => setLoading(false))
  }, [page, pageSize])

  const totalPages = Math.ceil(total / pageSize) || 1

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Video Analytics</h1>

      {videos.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-center text-slate-500 shadow-card">
          No videos yet. Log in as demo@example.com / demo123 to see seeded data, or connect YouTube from the Dashboard.
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Title</th>
                    <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Views</th>
                    <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Likes</th>
                    <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Comments</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 hidden sm:table-cell">Published</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {videos.map((v) => (
                    <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 sm:px-6 py-4 text-sm font-medium text-slate-900 truncate max-w-[200px] sm:max-w-none">{v.title || v.external_id}</td>
                      <td className="px-4 sm:px-6 py-4 text-right text-sm text-slate-600">{v.view_count?.toLocaleString()}</td>
                      <td className="px-4 sm:px-6 py-4 text-right text-sm text-slate-600">{v.like_count?.toLocaleString()}</td>
                      <td className="px-4 sm:px-6 py-4 text-right text-sm text-slate-600">{v.comment_count?.toLocaleString()}</td>
                      <td className="px-4 sm:px-6 py-4 text-sm text-slate-500 hidden sm:table-cell">
                        {v.published_at ? new Date(v.published_at).toLocaleDateString() : '–'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                Page {page} of {totalPages} ({total} videos)
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-all"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-all"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
