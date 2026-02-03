import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Profile</h1>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card">
        <dl className="grid gap-4 sm:grid-cols-1">
          <div>
            <dt className="text-sm font-medium text-slate-500">Email</dt>
            <dd className="mt-1 text-slate-900 font-medium">{user?.email}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Full name</dt>
            <dd className="mt-1 text-slate-900">{user?.full_name || '–'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Member since</dt>
            <dd className="mt-1 text-slate-900">
              {user?.created_at ? new Date(user.created_at).toLocaleDateString() : '–'}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
