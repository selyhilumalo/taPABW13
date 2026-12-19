export default function StatusBadge({ status }) {
  const returned = status === 'Dikembalikan'
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
      returned ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
    }`}>
      {status}
    </span>
  )
}
