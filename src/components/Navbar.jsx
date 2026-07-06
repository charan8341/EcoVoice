import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/leaf2.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/community', label: 'Community' },
  { to: '/learn', label: 'Learn' },
  { to: '/climate-map', label: 'ClimateMap' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Navbar({ theme, toggleTheme, mobileMenu, setMobileMenu, onNotify }) {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-200/60 bg-white/95 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 rounded-3xl bg-emerald-50/80 px-3 py-2 transition hover:bg-emerald-100 dark:bg-slate-900/70 dark:hover:bg-slate-800" onClick={() => setMobileMenu(false)}>
          <img src={logo} alt="Globe Environment logo" className="h-10 w-10 rounded-full object-cover" />
          <div>
            <p className="text-base font-semibold text-slate-900 dark:text-white">EcoVoice</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400">Sustainability in action</p>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-4 text-sm font-medium text-slate-700 md:flex dark:text-slate-200">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenu(false)}
              className="rounded-full px-4 py-2 transition hover:bg-emerald-100 hover:text-emerald-700 dark:hover:bg-slate-800 dark:hover:text-emerald-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNotify('Global environment information')}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-200 md:flex"
            aria-label="Notifications"
          >
            🔔
          </button>
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-100 dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-300 md:flex"
                onClick={() => setMobileMenu(false)}
              >
                <span className="h-3.5 w-3.5 rounded-full bg-emerald-600" />
                Dashboard
              </Link>
              <button
                type="button"
                onClick={() => logout()}
                className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 md:flex"
              >
                Sign Out
              </button>
            </>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
                onClick={() => setMobileMenu(false)}
              >
                <span className="h-3.5 w-3.5 rounded-full bg-white" />
                Sign In
              </Link>
            </div>
          )}
          <button
            type="button"
            className="rounded-full border border-slate-200 p-2 text-slate-700 md:hidden dark:border-slate-700 dark:text-slate-200"
            onClick={() => setMobileMenu((open) => !open)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="w-full rounded-full px-4 py-2 text-left transition hover:bg-emerald-100 dark:hover:bg-slate-800"
                onClick={() => setMobileMenu(false)}
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="w-full rounded-full px-4 py-2 text-left transition hover:bg-emerald-100 dark:hover:bg-slate-800"
                  onClick={() => setMobileMenu(false)}
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  className="w-full rounded-full border border-slate-200 px-4 py-2 text-left transition hover:bg-emerald-100 dark:border-slate-800 dark:hover:bg-slate-800"
                  onClick={() => {
                    logout()
                    setMobileMenu(false)
                  }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="w-full rounded-full px-4 py-2 text-left transition hover:bg-emerald-100 dark:hover:bg-slate-800"
                onClick={() => setMobileMenu(false)}
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
