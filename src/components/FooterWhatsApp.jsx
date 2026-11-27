import { motion } from 'framer-motion'
import { useSiteContent } from '../context/SiteContentContext'

export default function FooterWhatsApp() {
  const { content, buildWhatsAppUrl } = useSiteContent()
  const contact = content.contact || {}
  const cta = content.footerCta || {}

  return (
    <>
      <section className="py-16 sm:py-28 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
          >
            <span className="font-mono-lab text-xs uppercase tracking-widest text-neutral-500">
              {contact.cityLabel}
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-6xl font-bold tracking-tight text-[#0A0A0A] leading-[1.06]">
              {cta.headlineLine1}
              <span className="block font-serif-editorial italic font-normal text-4xl sm:text-7xl mt-1">
                {cta.headlineLine2}
              </span>
            </h2>
            <p className="mt-5 sm:mt-6 text-sm sm:text-lg text-neutral-600 max-w-xl mx-auto">
              {cta.description}
            </p>

            <div className="mt-8 sm:mt-9 flex justify-center">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#0A0A0A] text-white px-7 sm:px-8 py-4 rounded-full text-sm sm:text-lg font-medium hover:bg-neutral-800 transition-all duration-300 hover:-translate-y-0.5 shadow-xl shadow-black/15"
              >
                <i className="bx bxl-whatsapp text-2xl"></i>
                <span>{cta.ctaLabel}</span>
                <i className="bx bx-right-arrow-alt text-2xl transition-transform group-hover:translate-x-1"></i>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-white border-t border-neutral-200 py-10 pb-24 sm:pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 sm:pr-24 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/assets/logo-lienxo.png"
              alt="Lienxo Lab."
              className="h-7 w-auto object-contain"
            />
            <span className="text-xs text-neutral-400 font-mono-lab">
              © {new Date().getFullYear()} LIENXO LAB.
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Lienxo Lab"
              className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-[#0A0A0A] transition-colors"
            >
              <i className="bx bxl-instagram text-xl"></i>
              <span className="hidden sm:inline">Instagram</span>
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Lienxo Lab"
              className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-[#0A0A0A] transition-colors"
            >
              <i className="bx bxl-linkedin text-xl"></i>
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp de Lienxo Lab"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] hover:opacity-75 transition-opacity"
            >
              <i className="bx bxl-whatsapp text-xl"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir a Lienxo Lab por WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center shadow-2xl shadow-black/25 hover:scale-110 transition-transform duration-300 border border-white/20"
      >
        <i className="bx bxl-whatsapp text-3xl"></i>
      </a>
    </>
  )
}
