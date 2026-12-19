import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { apiRequest } from '../api/client'
import { useAuth } from '../context/AuthContext'
import BookCover from '../components/BookCover'
import ErrorBanner from '../components/ErrorBanner'

export default function Home() {
  const { user } = useAuth()
  const [books, setBooks] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadBooks = async (search = '') => {
    setLoading(true)
    setError('')
    try {
      const data = await apiRequest('/books', { params: search ? { q: search } : undefined })
      setBooks(data.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBooks()
  }, [])

  const visibleBooks = useMemo(() => books, [books])

  return (
    <main>
      <section className="rounded-[2rem] bg-gradient-to-r from-brand-700 to-brand-500 px-6 py-10 text-white shadow-card sm:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-brand-100">Perpustakaan Digital</p>
            <h1 className="text-3xl font-extrabold sm:text-4xl">Temukan buku favoritmu</h1>
            <p className="mt-3 max-w-xl text-brand-50">Kelola koleksi dan peminjaman dalam satu aplikasi yang mudah digunakan.</p>
          </div>
          {user && (
            <Link to="/books/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-brand-700 shadow-lg transition hover:-translate-y-0.5">
              <Plus size={18} /> Tambah Buku
            </Link>
          )}
        </div>
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && loadBooks(query)}
            placeholder="Cari judul, penulis, atau penerbit..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </div>
        <button type="button" onClick={() => loadBooks(query)} className="rounded-2xl bg-brand-600 px-6 py-3 font-bold text-white transition hover:bg-brand-700">
          Cari
        </button>
      </div>

      <ErrorBanner message={error} />

      {loading ? (
        <div className="grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => <div key={item} className="h-72 animate-pulse rounded-3xl bg-slate-200" />)}
        </div>
      ) : visibleBooks.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <p className="font-bold text-slate-700">Buku tidak ditemukan</p>
          <p className="mt-2 text-sm text-slate-500">Coba kata kunci pencarian yang berbeda.</p>
        </div>
      ) : (
        <div className="grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBooks.map((book) => (
            <Link key={book.id} to={`/books/${book.id}`} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-xl">
              <BookCover book={book} className="h-52 w-full" />
              <div className="p-5">
                <h2 className="line-clamp-2 text-lg font-extrabold text-ink transition group-hover:text-brand-700">{book.judul}</h2>
                <p className="mt-2 text-sm text-slate-500">{book.penulis}</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{book.penerbit} · {book.tahun_terbit}</span>
                  <span className="rounded-full bg-brand-50 px-3 py-1 font-bold text-brand-700">Stok {book.stok}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
