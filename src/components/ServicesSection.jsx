import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSiteContent } from '../context/SiteContentContext'

function ServiceCard({ pkg, idx, isExpanded, onToggleExpand, buildWhatsAppUrl }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="flex flex-col justify-between p-6 sm:p-8 bg-white border border-neutral-200 transition-all duration-300 hover:border-[#0A0A0A] hover:-translate-y-1.5 hover:shadow-[8px_8px_0px_0px_rgba(10,10,10,1)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className="font-mono-lab text-[10px] tracking-widest uppercase px-2.5 py-1 border border-neutral-300 text-neutral-700">
            {pkg.tag}
          </span>
          <i className={`bx ${pkg.icon} text-2xl text-[#0A0A0A]`}></i>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] leading-snug">
          {pkg.title}
        </h3>

        <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed">{pkg.description}</p>

        <div className="mt-6 pt-5 border-t border-neutral-200">
          <span className="font-mono-lab text-[10px] uppercase tracking-widest text-neutral-400">
            Inversión estimada
          </span>
          <p className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A0A0A] tabular-nums">
            {pkg.priceRange}
          </p>
          <p className="mt-0.5 text-xs text-neutral-500">{pkg.priceNote}</p>
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => onToggleExpand(pkg.id)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A0A0A] hover:opacity-70 transition-opacity py-1"
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? 'Ocultar detalles' : 'Ver qué incluye'}</span>
            <i
              className={`bx bx-chevron-down text-lg transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            ></i>
          </button>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden mt-3 space-y-2 border-t border-neutral-100 pt-3"
              >
                {(pkg.deliverables || []).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700">
                    <i className="bx bx-check text-base text-[#0A0A0A] shrink-0 mt-0.5"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-neutral-100">
        <a
          href={buildWhatsAppUrl(pkg.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#0A0A0A] text-white py-3.5 px-5 rounded-full text-sm font-medium hover:bg-neutral-800 transition-colors"
        >
          <i className="bx bxl-whatsapp text-lg"></i>
          <span>Cotizar este paquete</span>
        </a>
      </div>
    </motion.article>
  )
}

export default function ServicesSection() {
  const { content, buildWhatsAppUrl } = useSiteContent()
  const section = content.servicesSection || {}
  const services = content.services || []
  const [expandedIds, setExpandedIds] = useState({})
  const [showMorePackages, setShowMorePackages] = useState(false)

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  // Separa los 3 paquetes principales de los adicionales
  const featuredFlagged = services.filter((s) => s.isFeatured)
  const primaryPackages =
    featuredFlagged.length > 0 ? featuredFlagged.slice(0, 3) : services.slice(0, 3)
  const primaryIds = new Set(primaryPackages.map((s) => s.id))
  const extraPackages = services.filter((s) => !primaryIds.has(s.id))

  return (
    <section id="servicios" className="py-16 sm:py-28 bg-neutral-50/60 border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div>
            <span className="font-mono-lab text-xs uppercase tracking-widest text-neutral-500">
              {section.eyebrow}
            </span>
            <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A]">
              {section.title}
              <span className="block font-serif-editorial italic font-normal text-4xl sm:text-5xl text-neutral-600 mt-1">
                {section.subtitle}
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md">{section.description}</p>
        </div>

        {/* 3 Paquetes Principales */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-start">
          {primaryPackages.map((pkg, idx) => (
            <ServiceCard
              key={pkg.id}
              pkg={pkg}
              idx={idx}
              isExpanded={Boolean(expandedIds[pkg.id])}
              onToggleExpand={toggleExpand}
              buildWhatsAppUrl={buildWhatsAppUrl}
            />
          ))}
        </div>

        {/* Paquetes Adicionales desplegables */}
        {extraPackages.length > 0 && (
          <div className="mt-8">
            <AnimatePresence initial={false}>
              {showMorePackages && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden mb-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 pt-2 items-start">
                    {extraPackages.map((pkg, idx) => (
                      <ServiceCard
                        key={pkg.id}
                        pkg={pkg}
                        idx={idx}
                        isExpanded={Boolean(expandedIds[pkg.id])}
                        onToggleExpand={toggleExpand}
                        buildWhatsAppUrl={buildWhatsAppUrl}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowMorePackages((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-white border border-[#0A0A0A] text-[#0A0A0A] px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#0A0A0A] hover:text-white transition-all duration-300"
              >
                <span>
                  {showMorePackages
                    ? 'Ver menos paquetes'
                    : `Ver más paquetes (${extraPackages.length})`}
                </span>
                <i
                  className={`bx ${
                    showMorePackages ? 'bx-chevron-up' : 'bx-chevron-down'
                  } text-xl`}
                ></i>
              </button>
            </div>
          </div>
        )}

        {/* Custom Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="mt-8 sm:mt-10 bg-white border border-neutral-200 hover:border-[#0A0A0A] transition-colors p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center shrink-0">
              <i className="bx bx-slider-alt text-xl sm:text-2xl"></i>
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A0A0A]">
                {section.customTitle}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">{section.customDescription}</p>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Hola Lienxo Lab, necesito una cotización personalizada para mi proyecto.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 border border-[#0A0A0A] text-[#0A0A0A] px-6 py-3.5 rounded-full text-sm font-medium hover:bg-[#0A0A0A] hover:text-white transition-all"
          >
            <i className="bx bxl-whatsapp text-lg"></i>
            <span>{section.customCta}</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
