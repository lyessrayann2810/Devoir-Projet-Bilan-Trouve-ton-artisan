import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Home from '../pages/Home.jsx'
import CategoryList from '../pages/CategoryList.jsx'
import ArtisanDetail from '../pages/ArtisanDetail.jsx'
import LegalPage from '../pages/LegalPage.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/categorie/:slug" element={<CategoryList />} />
        <Route path="/artisans" element={<CategoryList />} />
        <Route path="/artisan/:id" element={<ArtisanDetail />} />

        <Route path="/mentions-legales" element={<LegalPage title="Mentions légales" />} />
        <Route path="/donnees-personnelles" element={<LegalPage title="Données personnelles" />} />
        <Route path="/accessibilite" element={<LegalPage title="Accessibilité" />} />
        <Route path="/cookies" element={<LegalPage title="Cookies" />} />

        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  )
}
