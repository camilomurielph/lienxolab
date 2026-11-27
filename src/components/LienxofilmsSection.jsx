import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSiteContent } from '../context/SiteContentContext'

function getEmbedUrl(rawUrl) {
  if (!rawUrl) return null
  try {
    const url = new URL(rawUrl)
    // YouTube standard, share, shorts
    if (url.hostname.includes('youtube.com')) {
      if (url.pathname.startsWith('/embed/')) return rawUrl
      if (url.pathname.startsWith('/shorts/')) {
        const id = url.pathname.split('/')[2]
        return id ? `https://www.youtube.com/embed/${id}` : null
      }
      const v = url.searchParams.get('v')
      return v ? `https://www.youtube.com/embed/${v}` : null
    }
    if (url.hostname === 'youtu.be') {
      const id = url.pathname.replace('/', '')
      return id ? `https://www.youtube.com/embed/${id}` : null
    }
    // Vimeo
    if (url.hostname.includes('vimeo.com')) {
      if (url.hostname === 'player.vimeo.com') return rawUrl
      const match = url.pathname.match(/\/(\d+)/)
      return match ? `https://player.vimeo.com/video/${match[1]}` : null
    }
  } catch {
    return null
  }
  return null
}

export default function LienxofilmsSection() {
  const { content, buildWhatsAppUrl } = useSiteContent()
  const lf = content.lienxofilms || {}

  // Lista unificada de fotos y videos
  const mediaItems =
    lf.mediaItems && lf.mediaItems.length > 0
      ? lf.mediaItems
      : lf.previewImage
        ? [{ id: 'default', type: 'photo', url: lf.previewImage, caption: 'Historias reales, sin guiones rígidos' }]
        : []

  const [currentIdx, setCurrentIdx] = useState(0)
  const safeIdx = currentIdx < mediaItems.length ? currentIdx : 0
  const currentItem = mediaItems[safeIdx]

  const goPrev = () => {
    if (mediaItems.length <= 1) return
    setCurrentIdx((prev) => (prev - 1 + mediaItems.length) % mediaItems.length)
  }

  const goNext = () => {
    if (mediaItems.length <= 1) return
    setCurrentIdx((prev) => (prev + 1) % mediaItems.length)
  }

  const embedUrl = currentItem?.type === 'video' ? getEmbedUrl(currentItem.url) : null

  return (
    <section id="lienxofilms" className="py-16 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#0A0A0A] text-white p-6 sm:p-12 lg:p-16 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20 film-grain pointer-events-none" />
          <div className="hidden sm:block absolute top-6 left-6 w-4 h-4 border-t border-l border-white/40" />
          <div className="hidden sm:block absolute top-6 right-6 w-4 h-4 border-t border-r border-white/40" />
          <div className="hidden sm:block absolute bottom-6 left-6 w-4 h-4 border-b border-l border-white/40" />
          <div className="hidden sm:block absolute bottom-6 right-6 w-4 h-4 border-b border-r border-white/40" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="font-mono-lab text-[11px] sm:text-xs tracking-widest uppercase text-neutral-400">
                {lf.eyebrow}
              </span>

              <h2 className="mt-3 sm:mt-4 font-serif-editorial italic text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-white">
                {lf.title}
              </h2>

              <p className="mt-5 text-sm sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                {lf.description}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {(lf.highlights || []).map((item, idx) => (
                  <div key={idx} className="border border-white/15 p-3.5 sm:p-4 bg-white/[0.03]">
                    <i className={`bx ${item.icon} text-xl text-white mb-1.5 inline-block`}></i>
                    <p className="text-xs sm:text-sm text-neutral-200 leading-snug">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={buildWhatsAppUrl(lf.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-white text-[#0A0A0A] px-7 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-semibold hover:bg-neutral-200 transition-colors"
                >
                  <i className="bx bxl-whatsapp text-xl"></i>
                  <span>{lf.ctaLabel}</span>
                </a>
                <span className="font-mono-lab text-xs text-neutral-400 text-center sm:text-left">
                  {lf.priceBadge}
                </span>
              </div>
            </div>

            {/* Right: Interactive Photo & Video Carousel with Left / Right Arrows */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] border border-white/25 bg-neutral-950 overflow-hidden">
                <AnimatePresence mode="wait">
                  {currentItem ? (
                    currentItem.type === 'video' && embedUrl ? (
                      <motion.div
                        key={`vid-${currentItem.id || safeIdx}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-full"
                      >
                        <iframe
                          src={embedUrl}
                          title={currentItem.caption || 'Lienxofilms Video'}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`pic-${currentItem.id || safeIdx}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="w-full h-full relative"
                      >
                        <img
                          src={currentItem.url}
                          alt={currentItem.caption || 'Lienxofilms Bodas'}
                          className="w-full h-full object-cover grayscale"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45 pointer-events-none" />
                        {currentItem.caption && (
                          <p className="absolute bottom-4 left-4 right-16 font-serif-editorial italic text-lg sm:text-xl text-white drop-shadow">
                            {currentItem.caption}
                          </p>
                        )}
                      </motion.div>
                    )
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-500">
                      <i className="bx bx-film text-5xl"></i>
                    </div>
                  )}
                </AnimatePresence>

                {/* Top Overlay Info */}
                <div className="pointer-events-none absolute top-3.5 left-4 right-4 flex items-center justify-between font-mono-lab text-[10px] text-neutral-200">
                  <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
                    {currentItem?.type === 'video' ? 'VIDEO // FILM' : 'FOTO // 35MM'}
                  </span>
                  {mediaItems.length > 0 && (
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
                      {String(safeIdx + 1).padStart(2, '0')} / {String(mediaItems.length).padStart(2, '0')}
                    </span>
                  )}
                </div>

                {/* Left / Right Navigation Arrows */}
                {mediaItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Anterior foto o video"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-white text-white hover:text-[#0A0A0A] border border-white/30 flex items-center justify-center transition-all"
                    >
                      <i className="bx bx-chevron-left text-2xl"></i>
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Siguiente foto o video"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-white text-white hover:text-[#0A0A0A] border border-white/30 flex items-center justify-center transition-all"
                    >
                      <i className="bx bx-chevron-right text-2xl"></i>
                    </button>
                  </>
                )}
              </div>

              {/* Bottom Thumb / Navigation Bar */}
              {mediaItems.length > 1 && (
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 overflow-x-auto">
                    {mediaItems.map((item, idx) => (
                      <button
                        key={item.id || idx}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          safeIdx === idx ? 'w-8 bg-white' : 'w-2.5 bg-white/30 hover:bg-white/60'
                        }`}
                        aria-label={`Ir al elemento ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Anterior"
                      className="w-8 h-8 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0A0A0A] flex items-center justify-center transition-colors"
                    >
                      <i className="bx bx-left-arrow-alt text-lg"></i>
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Siguiente"
                      className="w-8 h-8 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0A0A0A] flex items-center justify-center transition-colors"
                    >
                      <i className="bx bx-right-arrow-alt text-lg"></i>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
