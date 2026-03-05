import { NavLink, Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import data from '../data/artisans.json'

export default function Header() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('query') || '')

  useEffect(() => {
    setQuery(searchParams.get('query') || '')
  }, [searchParams])

  function onSubmit(e) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/artisans?query=${encodeURIComponent(q)}` : '/artisans')
  }

  return (
    <header className="site-header border-bottom">
      <div className="container py-3 d-flex flex-column flex-lg-row align-items-lg-center gap-3">
        <Link to="/" className="brand d-flex align-items-center gap-2 text-decoration-none">
          <img src="/favicon.svg" alt="" width="32" height="32" />
          <div className="lh-sm">
            <div className="brand-title">Trouve ton artisan !</div>
            <div className="brand-subtitle">Avec la région Auvergne‑Rhône‑Alpes</div>
          </div>
        </Link>

        <nav aria-label="Navigation principale" className="ms-lg-auto">
          <ul className="nav nav-pills flex-wrap gap-1">
            {data.categories.map((c) => (
              <li className="nav-item" key={c.slug}>
                <NavLink className="nav-link" to={`/categorie/${c.slug}`}>
                  {c.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <form role="search" className="searchbar d-flex ms-lg-3" onSubmit={onSubmit}>
          <label className="visually-hidden" htmlFor="q">Rechercher</label>
          <input
            id="q"
            className="form-control"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nom, spécialité ou ville…"
            autoComplete="off"
          />
          <button className="btn btn-primary ms-2" type="submit">Rechercher</button>
        </form>
      </div>
    </header>
  )
}
