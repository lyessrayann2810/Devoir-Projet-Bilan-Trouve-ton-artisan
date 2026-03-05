import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import data from '../data/artisans.json'
import ArtisanCard from '../components/ArtisanCard.jsx'

export default function Home() {
  const artisansOfMonth = [...data.artisans]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)

  return (
    <>
      <Helmet>
        <title>Accueil — Trouve ton artisan</title>
        <meta
          name="description"
          content="Trouvez un artisan en Auvergne‑Rhône‑Alpes : choisissez une catégorie, sélectionnez un artisan, puis contactez‑le."
        />
      </Helmet>

      <section className="hero p-4 p-md-5 rounded-4 mb-4">
        <h1 className="display-6 mb-2">Trouve ton artisan !</h1>
        <p className="lead mb-0">
          Une plateforme simple pour trouver un artisan de la région Auvergne‑Rhône‑Alpes et le contacter facilement.
        </p>
      </section>

      <section className="mb-5">
        <h2 className="h4">Comment trouver mon artisan ?</h2>
        <ol className="steps mt-3">
          <li>Choisir la catégorie d’artisanat dans le menu</li>
          <li>Choisir un artisan</li>
          <li>Le contacter via le formulaire de contact</li>
          <li>Une réponse sera apportée sous 48h</li>
        </ol>

        <div className="d-flex flex-wrap gap-2 mt-3">
          {data.categories.map((c) => (
            <Link key={c.slug} className="btn btn-outline-primary" to={`/categorie/${c.slug}`}>
              Explorer {c.label}
            </Link>
          ))}
          <Link className="btn btn-primary" to="/artisans">Voir tous les artisans</Link>
        </div>
      </section>

      <section className="mb-3">
        <h2 className="h4">Les artisans du mois</h2>
        <p className="text-muted">Une sélection basée sur la note (sur 5).</p>

        <div className="row g-3">
          {artisansOfMonth.map((a) => (
            <div className="col-12 col-md-4" key={a.id}>
              <ArtisanCard artisan={a} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
