import { Helmet } from 'react-helmet-async'
import { useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import data from '../data/artisans.json'
import ArtisanCard from '../components/ArtisanCard.jsx'

function normalize(str = '') {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
}

export default function CategoryList() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const query = params.get('query') || ''
  const currentCategory = slug ? data.categories.find((c) => c.slug === slug) : null

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    return data.artisans.filter((a) => {
      const matchesCategory = slug ? a.category === slug : true
      if (!matchesCategory) return false
      if (!q) return true

      const haystack = normalize(`${a.name} ${a.company} ${a.speciality} ${a.city}`)
      return haystack.includes(q)
    })
  }, [slug, query])

  const title = currentCategory ? `${currentCategory.label}` : 'Tous les artisans'
  const subtitle = query ? `Résultats pour “${query}”` : (currentCategory ? `Artisans — ${currentCategory.label}` : 'Liste complète des artisans')

  return (
    <>
      <Helmet>
        <title>{title} — Trouve ton artisan</title>
        <meta name="description" content={`${subtitle}. Recherchez par nom, spécialité ou ville.`} />
      </Helmet>

      <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-3">
        <div>
          <h1 className="h3 mb-1">{title}</h1>
          <div className="text-muted">{subtitle}</div>
        </div>

        <div className="small text-muted">
          {filtered.length} artisan{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="alert alert-warning" role="status">
          Aucun artisan trouvé. Essayez un autre terme de recherche.
        </div>
      ) : (
        <div className="row g-3">
          {filtered.map((a) => (
            <div className="col-12 col-md-6 col-lg-4" key={a.id}>
              <ArtisanCard artisan={a} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}
