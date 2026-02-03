import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 sm:h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/80 backdrop-blur-sm px-4 sm:px-6 shadow-card">
      <button
        type="button"
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
        aria-label="Open menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="flex-1 hidden lg:block text-sm text-slate-500 font-medium">
        AI Creator Analytics Dashboard
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <span className="text-sm text-slate-600 truncate max-w-[120px] sm:max-w-none" title={user?.email}>
          {user?.email}
        </span>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  )
}
