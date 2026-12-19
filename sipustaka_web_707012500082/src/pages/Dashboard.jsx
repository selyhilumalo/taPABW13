import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, CalendarDays, Plus } from 'lucide-react'
import { apiRequest } from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ books: 0, active: 0 })

  useEffect(() => {
    Promise.all([
      apiRequest('/books'),
      apiRequest('/loans'),
    ]).then(([books, loans]) => {
      setStats({
        books: (books.data || []).length,
        active: (loans.data || []).filter((loan) => loan.status === 'Dipinjam').length,
      })
    }).catch(() => {})
  }, [])

  return (
    <main>
      <section className="rounded-[2rem] bg-ink px-6 py-9 text-white shadow-card sm:px-9">
        <p className="text-sm font-bold text-brand-100">Dashboard Pengguna</p>
        <h1 className="mt-2 text-3xl font-extrabold">Halo, {user?.name}</h1>
        <p className="mt-2 text-slate-300">Kelola koleksi dan pantau peminjaman buku Anda.</p>
      </section>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700"><BookOpen /></span>
          <p className="mt-5 text-sm font-bold text-slate-500">Jumlah Koleksi</p>
          <p className="mt-1 text-3xl font-extrabold text-ink">{stats.books}</p>
        </div>
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-50 text-amber-700"><CalendarDays /></span>
          <p className="mt-5 text-sm font-bold text-slate-500">Peminjaman Aktif</p>
          <p className="mt-1 text-3xl font-extrabold text-ink">{stats.active}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/books/new" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-bold text-white"><Plus size={18} /> Tambah Buku</Link>
        <Link to="/loans" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-bold text-slate-700">Lihat Peminjaman</Link>
      </div>
    </main>
  )
}
