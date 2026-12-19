import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, Trash2 } from 'lucide-react'
import { apiRequest } from '../api/client'
import ErrorBanner from '../components/ErrorBanner'
import StatusBadge from '../components/StatusBadge'

export default function Loans() {
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await apiRequest('/loans')
      setLoans(data.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (loan) => {
    setError('')
    try {
      await apiRequest(`/loans/${loan.id}`, {
        method: 'PATCH',
        body: {
          status: 'Dikembalikan',
          tanggal_kembali: new Date().toISOString().slice(0, 10),
        },
      })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  const remove = async (loan) => {
    if (!window.confirm('Hapus catatan peminjaman ini?')) return
    setError('')
    try {
      await apiRequest(`/loans/${loan.id}`, { method: 'DELETE' })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main>
      <div className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-600">Aktivitas Saya</p>
        <h1 className="mt-2 text-3xl font-extrabold text-ink">Peminjaman Saya</h1>
      </div>
      <ErrorBanner message={error} />
      {loading ? (
        <div className="h-64 animate-pulse rounded-3xl bg-slate-200" />
      ) : loans.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <p className="font-bold text-slate-700">Belum ada peminjaman</p>
          <Link to="/" className="mt-3 inline-block text-sm font-bold text-brand-700">Cari buku untuk dipinjam</Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {loans.map((loan) => (
            <article key={loan.id} className="grid gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-card sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link to={`/books/${loan.book_id}`} className="text-lg font-extrabold text-ink hover:text-brand-700">{loan.book?.judul || `Buku #${loan.book_id}`}</Link>
                  <StatusBadge status={loan.status} />
                </div>
                <div className="mt-3 grid gap-2 text-sm text-slate-500 sm:grid-cols-2">
                  <p>Tanggal pinjam: <b className="text-slate-700">{loan.tanggal_pinjam}</b></p>
                  <p>Tanggal kembali: <b className="text-slate-700">{loan.tanggal_kembali || '-'}</b></p>
                </div>
              </div>
              <div className="flex gap-2">
                {loan.status !== 'Dikembalikan' && (
                  <button type="button" onClick={() => updateStatus(loan)} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700">
                    <CalendarCheck size={17} /> Dikembalikan
                  </button>
                )}
                <button type="button" onClick={() => remove(loan)} className="grid h-10 w-10 place-items-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50" aria-label="Hapus peminjaman">
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
