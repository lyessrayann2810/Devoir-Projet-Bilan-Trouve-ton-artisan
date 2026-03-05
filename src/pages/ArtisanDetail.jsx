import { Helmet } from 'react-helmet-async'
import { Link, useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import axios from 'axios'
import data from '../data/artisans.json'
import RatingStars from '../components/RatingStars.jsx'

export default function ArtisanDetail() {
  const { id } = useParams()
  const artisan = useMemo(() => data.artisans.find((a) => a.id === id), [id])

  const [senderName, setSenderName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState({ type: 'idle', text: '' })

  if (!artisan) {
    return (
      <div className="alert alert-danger">
        Artisan introuvable. <Link to="/artisans">Retour à la liste</Link>
      </div>
    )
  }

  async function onSubmit(e) {
    e.preventDefault()
    setStatus({ type: 'loading', text: 'Envoi en cours…' })

    const payload = {
      artisanEmail: artisan.email,
      senderName: senderName.trim(),
      subject: subject.trim(),
      message: message.trim()
    }

    try {
      // This endpoint is provided by the optional local Node server (see /server).
      await axios.post('/api/contact', payload)
      setStatus({ type: 'success', text: 'Message envoyé ! (Vérifiez Maildev en local)' })
      setSenderName('')
      setSubject('')
      setMessage('')
    } catch (err) {
      // Fallback: open the user's mail client if the local server is not running.
      const mailto = `mailto:${artisan.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(`De: ${payload.senderName}\n\n${payload.message}`)}`
      window.location.href = mailto
      setStatus({ type: 'info', text: 'Ouverture de votre logiciel de messagerie…' })
    }
  }

  return (
    <>
      <Helmet>
        <title>{artisan.company} — Trouve ton artisan</title>
        <meta name="description" content={`Fiche artisan : ${artisan.company} (${artisan.speciality}) à ${artisan.city}.`} />
      </Helmet>

      <nav aria-label="Fil d’Ariane" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Accueil</Link></li>
          <li className="breadcrumb-item"><Link to={`/categorie/${artisan.category}`}>Catégorie</Link></li>
          <li className="breadcrumb-item active" aria-current="page">Fiche artisan</li>
        </ol>
      </nav>

      <div className="row g-4">
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="h4 mb-1">{artisan.company}</h1>
              <div className="text-muted">{artisan.name}</div>

              <div className="d-flex flex-wrap gap-2 align-items-center mt-2">
                <RatingStars value={artisan.rating} />
                <span className="badge text-bg-light">{artisan.speciality}</span>
                <span className="badge text-bg-light">{artisan.city}</span>
              </div>

              <hr />

              <h2 className="h6">À propos</h2>
              <p className="mb-0">{artisan.about}</p>

              {artisan.website ? (
                <>
                  <hr />
                  <a className="btn btn-outline-primary" href={artisan.website} target="_blank" rel="noreferrer">
                    Site web de l’artisan
                  </a>
                </>
              ) : null}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5">Contacter l’artisan</h2>
              <p className="text-muted">
                Le message est envoyé par e‑mail à l’artisan (en développement : Maildev en local).
              </p>

              {status.type !== 'idle' ? (
                <div
                  className={`alert ${
                    status.type === 'success'
                      ? 'alert-success'
                      : status.type === 'loading'
                        ? 'alert-info'
                        : 'alert-secondary'
                  }`}
                  role="status"
                >
                  {status.text}
                </div>
              ) : null}

              <form onSubmit={onSubmit} className="vstack gap-3" noValidate>
                <div>
                  <label className="form-label" htmlFor="senderName">Nom</label>
                  <input
                    id="senderName"
                    className="form-control"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="subject">Objet</label>
                  <input
                    id="subject"
                    className="form-control"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    className="form-control"
                    rows="6"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <button className="btn btn-primary" disabled={status.type === 'loading'}>
                  Envoyer
                </button>

                <p className="small text-muted mb-0">
                  Astuce : si le serveur local n’est pas lancé, votre logiciel de messagerie s’ouvrira (mailto).
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
