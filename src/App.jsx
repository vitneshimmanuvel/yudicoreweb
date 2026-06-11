import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import PromoBanner from './components/PromoBanner'
import InitialPopup from './components/InitialPopup'
import Home from './pages/Home'
import Services from './pages/Services'
import Solutions from './pages/Solutions'
import Industries from './pages/Industries'
import Products from './pages/Products'
import TechExpertise from './pages/TechExpertise'
import Partners from './pages/Partners'
import Contact from './pages/Contact'
import Portfolio from './pages/Portfolio'
import AdminDashboard from './admin/Dashboard'
import AdminLeads from './admin/Leads'
import AdminContent from './admin/Content'
import AdminBanners from './admin/Banners'
import AdminProjects from './admin/Projects'
import AdminUsers from './admin/Users'
import AdminAnalytics from './admin/Analytics'

function App() {
  return (
    <>
      <PromoBanner />
      <InitialPopup />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/products" element={<Products />} />
          <Route path="/technology" element={<TechExpertise />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portfolio" element={<Portfolio />} />
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/leads" element={<AdminLeads />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/banners" element={<AdminBanners />} />
          <Route path="/admin/projects" element={<AdminProjects />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
