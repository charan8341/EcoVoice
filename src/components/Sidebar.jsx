import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/community', label: 'Community' },
  { to: '/report-issue', label: 'Report issue' },
  { to: '/climate-map', label: 'Climate map' },
  { to: '/petitions', label: 'Petitions' },
  { to: '/carbon-calculator', label: 'Carbon calculator' },
  { to: '/ai-assistant', label: 'AI assistant' },
]

function Sidebar() {
  const { user, logout } = useAuth()

  return (
    <aside className="w-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:w-72">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Workspace</p>
      <nav className="mt-6 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                  : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      {user && (
        <button
          type="button"
          className="mt-6 w-full rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-emerald-300"
          onClick={logout}
        >
          Sign Out
        </button>
      )}
    </aside>
  )
}

export default Sidebar
