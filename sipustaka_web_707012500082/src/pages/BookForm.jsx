import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Upload } from 'lucide-react'
import { apiRequest } from '../api/client'
import ErrorBanner from '../components/ErrorBanner'

export default function BookForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const editing = Boolean(id)
  const [form, setForm] = useState({
    judul: '',
    penulis: '',
    penerbit: '',
    tahun_terbit: '',
    stok: '',
  })
  const [cover, setCover] = useState(null)
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(editing)

  useEffect(() => {
    if (!editing) return
    apiRequest(`/books/${id}`)
      .then((data) => {
        const book = data.data
        setForm({
          judul: book.judul,
          penulis: book.penulis,
          penerbit: book.penerbit,
          tahun_terbit: book.tahun_terbit,
          stok: book.stok,
        })
        setPreview(book.cover_url || '')
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id, editing])

  useEffect(() => () => {
    if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview)
  }, [preview])

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleCover = (event) => {
    const file = event.target.files?.[0]
    setError('')
    if (!file) return

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setCover(null)
      setError('Sampul harus berformat JPG, JPEG, atau PNG.')
      event.target.value = ''
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setCover(null)
      setError('Ukuran sampul maksimal 2 MB.')
      event.target.value = ''
      return
    }
    setCover(file)
    setPreview(URL.createObjectURL(file))
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setErrors({})

    const body = new FormData()
    Object.entries(form).forEach(([key, value]) => body.append(key, value))
    if (editing) body.append('_method', 'PATCH')
    if (cover) body.append('cover', cover)

    try {
      const data = await apiRequest(editing ? `/books/${id}` : '/books', {
        method: 'POST',
        body,
      })
      navigate(`/books/${data.data.id}`)
    } catch (err) {
      setError(err.message)
      setErrors(err.errors)
    }
  }

  if (loading) return <div className="h-96 animate-pulse rounded-3xl bg-slate-200" />

  const fields = [
    ['judul', 'Judul'],
    ['penulis', 'Penulis'],
    ['penerbit', 'Penerbit'],
  ]

  return (
    <main className="mx-auto max-w-4xl">
      <div className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-600">Koleksi Buku</p>
        <h1 className="mt-2 text-3xl font-extrabold text-ink">{editing ? 'Edit Buku' : 'Tambah Buku'}</h1>
      </div>
      <form onSubmit={submit} className="grid gap-6 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-card md:grid-cols-[230px_1fr] md:p-8">
        <div>
          <label className="block text-sm font-bold text-slate-700">Sampul Buku</label>
          <div className="mt-3 overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-50">
            {preview ? (
              <img src={preview} alt="Preview sampul" className="h-64 w-full object-cover" />
            ) : (
              <div className="grid h-64 place-items-center text-slate-400"><Upload size={38} /></div>
            )}
          </div>
          <input type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" onChange={handleCover} className="mt-3 block w-full text-xs text-slate-500" />
          {cover && <p className="mt-2 truncate text-xs text-slate-500">{cover.name}</p>}
          {errors.cover && <p className="mt-2 text-xs font-semibold text-red-600">{errors.cover[0]}</p>}
        </div>

        <div className="space-y-4">
          <ErrorBanner message={error} />
          {fields.map(([name, label]) => (
            <div key={name}>
              <label htmlFor={name} className="mb-1 block text-sm font-bold text-slate-700">{label}</label>
              <input id={name} name={name} value={form[name]} onChange={handleChange} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100" />
              {errors[name] && <p className="mt-1 text-xs font-semibold text-red-600">{errors[name][0]}</p>}
            </div>
          ))}
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['tahun_terbit', 'Tahun Terbit', 'number'],
              ['stok', 'Stok', 'number'],
            ].map(([name, label, type]) => (
              <div key={name}>
                <label htmlFor={name} className="mb-1 block text-sm font-bold text-slate-700">{label}</label>
                <input id={name} name={name} type={type} min={name === 'stok' ? 0 : 1900} value={form[name]} onChange={handleChange} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100" />
                {errors[name] && <p className="mt-1 text-xs font-semibold text-red-600">{errors[name][0]}</p>}
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate(-1)} className="rounded-xl border border-slate-200 px-5 py-3 font-bold text-slate-600 hover:bg-slate-50">Batal</button>
            <button type="submit" className="rounded-xl bg-brand-600 px-5 py-3 font-bold text-white transition hover:bg-brand-700">{editing ? 'Simpan Perubahan' : 'Tambah Buku'}</button>
          </div>
        </div>
      </form>
    </main>
  )
}
