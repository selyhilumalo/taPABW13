import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import ErrorBanner from '../components/ErrorBanner'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setErrors({})
    try {
      await login(form)
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (err) {
      setError(err.message)
      setErrors(err.errors)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-md py-8">
      <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-card sm:p-8">
        <div className="mb-6">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700"><LogIn /></span>
          <h1 className="mt-4 text-3xl font-extrabold text-ink">Masuk ke SiPustaka</h1>
          <p className="mt-2 text-sm text-slate-500">Gunakan akun yang terdaftar untuk melanjutkan.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <ErrorBanner message={error} />
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700" htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100" />
            {errors.email && <p className="mt-1 text-xs font-semibold text-red-600">{errors.email[0]}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700" htmlFor="password">Password</label>
            <input id="password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100" />
            {errors.password && <p className="mt-1 text-xs font-semibold text-red-600">{errors.password[0]}</p>}
          </div>
          <button type="submit" disabled={loading} className="w-full rounded-xl bg-brand-600 py-3 font-bold text-white transition hover:bg-brand-700 disabled:opacity-60">{loading ? 'Memproses...' : 'Login'}</button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-500">Belum punya akun? <Link to="/register" className="font-bold text-brand-700">Daftar sekarang</Link></p>
      </div>
    </main>
  )
}
