import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer mt-auto border-top">
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-12 col-md-6">
            <h2 className="h6">Pages légales</h2>
            <ul className="list-unstyled mb-0">
              <li><NavLink to="/mentions-legales">Mentions légales</NavLink></li>
              <li><NavLink to="/donnees-personnelles">Données personnelles</NavLink></li>
              <li><NavLink to="/accessibilite">Accessibilité</NavLink></li>
              <li><NavLink to="/cookies">Cookies</NavLink></li>
            </ul>
            <p className="small text-muted mt-2 mb-0">
              Ces pages sont volontairement vides et seront complétées plus tard par un cabinet spécialisé.
            </p>
          </div>

          <div className="col-12 col-md-6">
            <h2 className="h6">Contact — antenne de Lyon</h2>
            <address className="mb-0">
              101 cours Charlemagne<br />
              CS 20033<br />
              69269 LYON CEDEX 02<br />
              France<br />
              <a href="tel:+33426734000">+33 (0)4 26 73 40 00</a>
            </address>
          </div>
        </div>

        <div className="small text-muted mt-4">
          © {new Date().getFullYear()} — Trouve ton artisan !
        </div>
      </div>
    </footer>
  )
}
