import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Edit, Trash2 } from 'lucide-react'
import { apiRequest } from '../api/client'
import { useAuth } from '../context/AuthContext'
import BookCover from '../components/BookCover'
import ErrorBanner from '../components/ErrorBanner'

export default function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const data = await apiRequest(`/books/${id}`)
      setBook(data.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [id])

  const borrow = async () => {
    setError('')
    setSuccess('')
    try {
      await apiRequest('/loans', {
        method: 'POST',
        body: {
          book_id: book.id,
          tanggal_pinjam: new Date().toISOString().slice(0, 10),
          status: 'Dipinjam',
        },
      })
      setSuccess('Buku berhasil dipinjam.')
    } catch (err) {
      setError(err.message)
    }
  }

  const remove = async () => {
    if (!window.confirm(`Hapus buku "${book.judul}"?`)) return
    try {
      await apiRequest(`/books/${book.id}`, { method: 'DELETE' })
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <div className="h-96 animate-pulse rounded-3xl bg-slate-200" />

  if (!book) return <ErrorBanner message={error || 'Buku tidak ditemukan.'} />

  return (
    <main>
      <Link to="/" className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-brand-700">
        <ArrowLeft size={17} /> Kembali ke daftar
      </Link>
      <div className="grid gap-8 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-card md:grid-cols-[320px_1fr] md:p-8">
        <BookCover book={book} className="h-[420px] w-full rounded-3xl" />
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-600">Detail Buku</p>
          <h1 className="mt-3 text-3xl font-extrabold text-ink">{book.judul}</h1>
          <dl className="mt-7 grid gap-4 sm:grid-cols-2">
            {[
              ['Penulis', book.penulis],
              ['Penerbit', book.penerbit],
              ['Tahun terbit', book.tahun_terbit],
              ['Stok', `${book.stok} buku`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">{label}</dt>
                <dd className="mt-1 font-bold text-slate-700">{value}</dd>
              </div>
            ))}
          </dl>

          <ErrorBanner message={error} />
          {success && <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">{success}</div>}

          <div className="mt-7 flex flex-wrap gap-3">
            {user && (
              <>
                <button type="button" onClick={borrow} disabled={book.stok < 1} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50">
                  <CalendarDays size={18} /> Pinjam Buku
                </button>
                <Link to={`/books/${book.id}/edit`} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-bold text-slate-700 transition hover:bg-slate-50">
                  <Edit size={18} /> Edit
                </Link>
                <button type="button" onClick={remove} className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 font-bold text-red-600 transition hover:bg-red-50">
                  <Trash2 size={18} /> Hapus
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
