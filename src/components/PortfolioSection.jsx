import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSiteContent } from '../context/SiteContentContext'

export default function PortfolioSection() {
  const { content, buildWhatsAppUrl } = useSiteContent()
  const section = content.portfolioSection || {}
  const filters = content.portfolioFilters || []
  const projects = content.portfolio || []

  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const featuredProject = projects.find((p) => p.featured)
  const filteredProjects =
    activeFilter === 'all'
      ? projects.filter((p) => !p.featured)
      : projects.filter((p) => p.filterGroup === activeFilter)

  return (
    <section id="portafolio" className="py-16 sm:py-28 bg-neutral-50/50 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-12">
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

        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10 -mx-5 px-5 sm:mx-0 sm:px-0">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`shrink-0 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                    : 'bg-white text-neutral-600 border-neutral-200 hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {activeFilter === 'all' && featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="mb-10 bg-white border border-[#0A0A0A] shadow-[6px_6px_0px_0px_rgba(10,10,10,1)] overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <button
                type="button"
                onClick={() => setSelectedProject(featuredProject)}
                className="lg:col-span-5 bg-[#0A0A0A] text-white p-6 sm:p-8 flex flex-col justify-between min-h-[280px] sm:min-h-[340px] relative overflow-hidden text-left group"
              >
                {featuredProject.imageUrl && (
                  <img
                    src={featuredProject.imageUrl}
                    alt={featuredProject.client}
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:scale-105 group-hover:opacity-75 transition-all duration-700"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/60" />

                <div className="relative z-10 flex items-center justify-between w-full font-mono-lab text-[10px] sm:text-[11px] text-neutral-300">
                  <span>CASO DESTACADO // 01</span>
                  <span className="inline-flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-full">
                    <i className={`bx ${featuredProject.mediaIcon || 'bx-camera'}`}></i>
                    {featuredProject.mediaType}
                  </span>
                </div>

                <div className="relative z-10 my-auto py-6">
                  <p className="font-mono-lab text-[10px] uppercase tracking-widest text-neutral-300 mb-1.5">
                    Evolución de cuenta
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    {featuredProject.client}
                  </h3>
                </div>

                <div className="relative z-10 flex items-center justify-between w-full font-mono-lab text-[11px] text-neutral-200 border-t border-white/20 pt-3.5">
                  <span>AMPLIAR MUESTRA VISUAL</span>
                  <i className="bx bx-expand-alt text-base"></i>
                </div>
              </button>

              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="font-mono-lab text-[10px] sm:text-[11px] uppercase tracking-widest px-3 py-1 border border-[#0A0A0A] inline-block">
                    Transformación Estratégica
                  </span>
                  <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-neutral-700 leading-relaxed">
                    {featuredProject.summary}
                  </p>

                  {featuredProject.caseStudy && (
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div className="p-4 bg-neutral-50 border border-neutral-200">
                        <div className="flex items-center gap-2 font-mono-lab text-[11px] uppercase text-neutral-500 mb-1.5">
                          <i className="bx bx-minus-circle text-base"></i>
                          <span>Antes</span>
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-600">
                          {featuredProject.caseStudy.before}
                        </p>
                      </div>
                      <div className="p-4 bg-white border border-[#0A0A0A]">
                        <div className="flex items-center gap-2 font-mono-lab text-[11px] uppercase text-[#0A0A0A] font-semibold mb-1.5">
                          <i className="bx bx-trending-up text-base"></i>
                          <span>Después</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#0A0A0A] font-medium">
                          {featuredProject.caseStudy.after}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-7 pt-5 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-mono-lab text-xs text-neutral-500">
                    Ejemplos de video y evolución en perfil oficial
                  </span>
                  <a
                    href={featuredProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-neutral-800 transition-colors"
                  >
                    <i className={`bx ${featuredProject.icon || 'bxl-instagram'} text-lg`}></i>
                    <span>Ver en {featuredProject.platform}</span>
                    <i className="bx bx-link-external text-base"></i>
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group bg-white border border-neutral-200 hover:border-[#0A0A0A] hover:shadow-[6px_6px_0px_0px_rgba(10,10,10,1)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="w-full aspect-[16/10] bg-neutral-900 relative overflow-hidden block text-left"
                >
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.client}
                      className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-neutral-100 text-neutral-400">
                      <i className="bx bx-image text-4xl"></i>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/40" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between font-mono-lab text-[10px] text-white">
                    <span className="inline-flex items-center gap-1.5 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
                      <i className={`bx ${project.mediaIcon || 'bx-camera'} text-xs`}></i>
                      {project.mediaType}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-white/90 text-[#0A0A0A] flex items-center justify-center opacity-90 group-hover:scale-110 transition-transform">
                      <i className="bx bx-expand-alt text-sm"></i>
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white">
                    <span className="font-display text-lg font-bold leading-tight drop-shadow">
                      {project.client}
                    </span>
                  </div>
                </button>

                <div className="p-5 sm:p-6">
                  <span className="font-mono-lab text-[10px] uppercase tracking-widest text-neutral-400">
                    {project.category}
                  </span>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{project.summary}</p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center justify-between">
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] border-b border-[#0A0A0A] pb-0.5 hover:opacity-70 transition-opacity"
                >
                  <i className={`bx ${project.icon || 'bxl-instagram'} text-lg`}></i>
                  <span>Ver en {project.platform}</span>
                  <i className="bx bx-right-arrow-alt text-lg transition-transform group-hover:translate-x-1"></i>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="font-mono-lab text-[11px] text-neutral-500 hover:text-[#0A0A0A] transition-colors"
                >
                  Ver ficha
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#0A0A0A] max-w-2xl w-full overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-[#0A0A0A]">
                {selectedProject.imageUrl ? (
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.client}
                    className="w-full h-full object-cover grayscale"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-500">
                    <i className="bx bx-image text-5xl"></i>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Cerrar vista previa"
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                >
                  <i className="bx bx-x text-2xl"></i>
                </button>
                <span className="absolute bottom-3 left-3 font-mono-lab text-[11px] bg-black/80 text-white px-3 py-1 rounded-full">
                  {selectedProject.mediaType}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <span className="font-mono-lab text-[11px] uppercase tracking-widest text-neutral-400">
                  {selectedProject.category}
                </span>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                  {selectedProject.client}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-neutral-800 transition-colors"
                  >
                    <i className={`bx ${selectedProject.icon || 'bxl-instagram'} text-lg`}></i>
                    <span>Abrir en {selectedProject.platform}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Lienxo Lab, vi el proyecto de ${selectedProject.client} y quiero algo similar para mi marca.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#0A0A0A] text-[#0A0A0A] px-6 py-3 rounded-full text-sm font-medium hover:bg-neutral-100 transition-colors"
                  >
                    <i className="bx bxl-whatsapp text-lg"></i>
                    <span>Quiero algo similar</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
