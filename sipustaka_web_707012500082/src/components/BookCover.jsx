import { BookOpen } from 'lucide-react'

export default function BookCover({ book, className = '' }) {
  const source = book?.cover_url
  if (!source) {
    return (
      <div className={`grid place-items-center bg-gradient-to-br from-brand-50 to-slate-100 text-brand-600 ${className}`}>
        <BookOpen size={40} />
      </div>
    )
  }
  return <img src={source} alt={`Sampul ${book.judul}`} className={`object-cover ${className}`} />
}
