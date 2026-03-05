import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const location = useLocation()

  // small UX: put focus on top on navigation for accessibility
  // (no scrolling behavior needed by requirement; this is a safe enhancement)
  return (
    <>
      <a className="skip-link" href="#main">Aller au contenu</a>
      <Header />
      <main id="main" className="container py-4" key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
