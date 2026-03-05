import { Helmet } from 'react-helmet-async'

export default function LegalPage({ title }) {
  return (
    <>
      <Helmet>
        <title>{title} — Trouve ton artisan</title>
        <meta name="description" content={`${title} — page à compléter ultérieurement.`} />
      </Helmet>

      <h1 className="h3">{title}</h1>
      <div className="alert alert-secondary mt-3" role="status">
        Contenu en cours de rédaction. Cette page sera complétée ultérieurement par un cabinet spécialisé.
      </div>
    </>
  )
}
