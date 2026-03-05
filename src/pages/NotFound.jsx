import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — Page introuvable</title>
        <meta name="description" content="Erreur 404 : la page demandée est introuvable." />
      </Helmet>

      <div className="text-center py-5">
        <div className="display-1 fw-bold text-primary">404</div>
        <p className="lead">Oups… cette page n’existe pas.</p>
        <img
          className="img-fluid rounded-4 shadow-sm my-3"
          alt="Illustration d’erreur"
          src="https://picsum.photos/seed/404-artisan/900/300"
          loading="lazy"
        />
        <div className="d-flex justify-content-center gap-2">
          <Link className="btn btn-primary" to="/">Retour à l’accueil</Link>
          <Link className="btn btn-outline-primary" to="/artisans">Voir les artisans</Link>
        </div>
      </div>
    </>
  )
}
