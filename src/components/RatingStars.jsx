export default function RatingStars({ value = 0, labelPrefix = 'Note' }) {
  const full = Math.max(0, Math.min(5, Math.round(value)))
  const stars = Array.from({ length: 5 }, (_, i) => (i < full ? '★' : '☆')).join('')

  return (
    <span className="rating" aria-label={`${labelPrefix} : ${full} sur 5`}>
      <span aria-hidden="true">{stars}</span>
    </span>
  )
}
