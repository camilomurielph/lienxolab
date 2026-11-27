import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSiteContent } from '../context/SiteContentContext'

const NAV_LINKS = [
  { label: 'El Lab', href: '#laboratorio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Lienxofilms', href: '#lienxofilms' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Preguntas', href: '#preguntas' },
]

export default function Navbar() {
  const { buildWhatsAppUrl } = useSiteContent()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-neutral-200 py-3'
          : 'bg-white/70 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group" aria-label="Lienxo Lab Inicio">
          <img
            src="/assets/logo-lienxo.png"
            alt="Lienxo Lab."
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-neutral-600 hover:text-[#0A0A0A] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#0A0A0A] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-neutral-800 transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
          >
            <i className="bx bxl-whatsapp text-lg"></i>
            <span>Agendar reunión</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-neutral-200 text-[#0A0A0A] hover:bg-neutral-100 transition-colors"
          aria-label="Abrir menú"
        >
          <i className={`bx ${mobileOpen ? 'bx-x' : 'bx-menu'} text-2xl`}></i>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-neutral-200 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-[#0A0A0A] py-1 border-b border-neutral-100"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#0A0A0A] text-white text-sm font-medium px-5 py-3 rounded-full"
              >
                <i className="bx bxl-whatsapp text-lg"></i>
                <span>Agendar reunión por WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
