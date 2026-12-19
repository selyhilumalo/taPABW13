import { BookOpen, LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const linkClass = ({ isActive }) =>
  `rounded-xl px-3 py-2 text-sm font-semibold transition ${
    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-ink">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-500/20">
            <BookOpen size={21} />
          </span>
          SiPustaka
        </Link>

        <button
          type="button"
          className="rounded-xl p-2 text-slate-600 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b bg-white p-4 md:static md:flex md:flex-row md:border-0 md:p-0`}>
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>Beranda</NavLink>
          {user ? (
            <>
              <NavLink to="/loans" className={linkClass} onClick={() => setOpen(false)}>Peminjaman Saya</NavLink>
              <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>
                <span className="flex items-center gap-1"><LayoutDashboard size={16} /> Dashboard</span>
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>Login</NavLink>
              <NavLink to="/register" className={linkClass} onClick={() => setOpen(false)}>Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
