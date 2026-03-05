import { Link } from 'react-router-dom'
import RatingStars from './RatingStars.jsx'

export default function ArtisanCard({ artisan }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h3 className="h6 mb-1">{artisan.company}</h3>
        <div className="text-muted small mb-2">{artisan.name}</div>
        <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
          <RatingStars value={artisan.rating} />
          <span className="badge text-bg-light">{artisan.speciality}</span>
          <span className="badge text-bg-light">{artisan.city}</span>
        </div>
        <Link className="stretched-link" to={`/artisan/${artisan.id}`}>
          Voir la fiche
        </Link>
      </div>
    </div>
  )
}
