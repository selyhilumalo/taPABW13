import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import ErrorBanner from '../components/ErrorBanner'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setErrors({})
    try {
      await register(form)
      navigate('/dashboard')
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
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700"><UserPlus /></span>
        <h1 className="mt-4 text-3xl font-extrabold text-ink">Buat Akun Baru</h1>
        <p className="mt-2 text-sm text-slate-500">Daftar untuk meminjam dan mengelola buku.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <ErrorBanner message={error} />
          {[
            ['name', 'Nama', 'text'],
            ['email', 'Email', 'email'],
            ['password', 'Password', 'password'],
          ].map(([name, label, type]) => (
            <div key={name}>
              <label htmlFor={name} className="mb-1 block text-sm font-bold text-slate-700">{label}</label>
              <input id={name} type={type} value={form[name]} onChange={(event) => setForm({ ...form, [name]: event.target.value })} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100" />
              {errors[name] && <p className="mt-1 text-xs font-semibold text-red-600">{errors[name][0]}</p>}
            </div>
          ))}
          <button type="submit" disabled={loading} className="w-full rounded-xl bg-brand-600 py-3 font-bold text-white transition hover:bg-brand-700 disabled:opacity-60">{loading ? 'Memproses...' : 'Register'}</button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-500">Sudah punya akun? <Link to="/login" className="font-bold text-brand-700">Masuk</Link></p>
      </div>
    </main>
  )
}
