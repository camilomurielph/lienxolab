import { useState, useEffect } from 'react'
import { SiteContentProvider } from './context/SiteContentContext'
import Navbar from './components/Navbar'
import HeroViewfinder from './components/HeroViewfinder'
import TrustedMarquee from './components/TrustedMarquee'
import LabManifesto from './components/LabManifesto'
import ServicesSection from './components/ServicesSection'
import LienxofilmsSection from './components/LienxofilmsSection'
import PortfolioSection from './components/PortfolioSection'
import FaqSection from './components/FaqSection'
import FooterWhatsApp from './components/FooterWhatsApp'
import AdminPage from './pages/AdminPage'

function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main>
        <HeroViewfinder />
        <TrustedMarquee />
        <LabManifesto />
        <ServicesSection />
        <LienxofilmsSection />
        <PortfolioSection />
        <FaqSection />
      </main>
      <FooterWhatsApp />
    </div>
  )
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/')

  return (
    <SiteContentProvider>
      {isAdminRoute ? <AdminPage /> : <LandingPage />}
    </SiteContentProvider>
  )
}
