import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/videos', label: 'Video Analytics', icon: '🎬' },
  { to: '/insights', label: 'AI Insights', icon: '💡' },
  { to: '/profile', label: 'Profile', icon: '👤' },
]

export default function Sidebar({ open, onClose }) {
  const base = 'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200'
  const active = 'bg-primary-500 text-white shadow-soft'
  const inactive = 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'

  return (
    <aside
      className={`
        fixed left-0 top-0 z-50 h-full w-64 bg-white border-r border-slate-200 shadow-card
        transform transition-transform duration-300 ease-out lg:translate-x-0
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}
    >
      <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5 lg:justify-center">
        <span className="text-lg font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
          Creator Analytics
        </span>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
          aria-label="Close menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <nav className="space-y-1 p-4">
        {links.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `${base} ${isActive ? active : inactive}`
            }
          >
            <span className="text-lg" aria-hidden="true">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
