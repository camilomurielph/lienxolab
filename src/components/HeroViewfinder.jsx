import { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { useSiteContent } from '../context/SiteContentContext'

export default function HeroViewfinder() {
  const { content, buildWhatsAppUrl } = useSiteContent()
  const hero = content.hero
  const frames = hero.viewfinderFrames || []

  const containerRef = useRef(null)
  const [activeFrame, setActiveFrame] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const [timecode, setTimecode] = useState('00:00:10:00')

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 180, damping: 24 })
  const springY = useSpring(mouseY, { stiffness: 180, damping: 24 })

  useEffect(() => {
    let fCount = 0
    const interval = setInterval(() => {
      fCount = (fCount + 1) % 2400
      const secs = Math.floor(fCount / 24)
      const mins = Math.floor(secs / 60)
      const f = String(fCount % 24).padStart(2, '0')
      const s = String(secs % 60).padStart(2, '0')
      const m = String(mins % 60).padStart(2, '0')
      setTimecode(`01:${m}:${s}:${f}`)
    }, 42)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (frames.length === 0) return
    const timer = setInterval(() => {
      setActiveFrame((prev) => (prev + 1) % frames.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [frames.length])

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const safeIndex = activeFrame < frames.length ? activeFrame : 0
  const currentFrame = frames[safeIndex] || {
    code: 'EXP_01 // ESENCIA',
    label: 'Contenido orgánico que transmite emoción real',
    metric: '24 FPS · RAW',
    imageUrl: '/assets/stock/rodaje-video.jpg',
  }

  return (
    <section
      id="top"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative min-h-[92vh] sm:min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-20 bg-white bg-lab-grid overflow-hidden flex flex-col justify-between"
    >
      <motion.div
        style={{
          left: springX,
          top: springY,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          opacity: isHovering ? 1 : 0,
          scale: isHovering ? 1 : 0.75,
        }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none hidden lg:flex absolute z-10 w-56 h-56 rounded-full border border-[#0A0A0A]/25 items-center justify-center backdrop-contrast-125"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 rounded-full border border-dashed border-[#0A0A0A]/20"
        />
        <div className="relative w-12 h-12 flex items-center justify-center">
          <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#0A0A0A]" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#0A0A0A]" />
          <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#0A0A0A]" />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#0A0A0A]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A]" />
        </div>
        <span className="absolute -bottom-6 font-mono-lab text-[10px] tracking-widest uppercase text-[#0A0A0A]/70 bg-white/90 px-2 py-0.5 rounded">
          FOCUS · ESENCIA
        </span>
      </motion.div>

      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 border-y border-neutral-200 py-2.5 sm:py-3 font-mono-lab text-[10px] sm:text-xs text-neutral-500 uppercase tracking-widest"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0A0A0A] opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#0A0A0A]"></span>
            </span>
            <span className="text-[#0A0A0A] font-medium">REC</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">{currentFrame.metric}</span>
            <span className="text-[#0A0A0A] font-medium tabular-nums">{timecode}</span>
          </div>
        </motion.div>
      </div>

      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto py-8 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-[2.35rem] sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight text-[#0A0A0A] leading-[1.04]">
                {hero.headlineLine1}
                <br />
                <span className="inline-block mt-1">
                  {hero.headlineLine2Prefix}{' '}
                  <span className="font-serif-editorial italic font-normal text-[2.75rem] sm:text-7xl lg:text-[5.1rem] underline decoration-1 underline-offset-8 decoration-neutral-300">
                    {hero.headlineLine2Accent}
                  </span>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-7 text-[15px] sm:text-xl text-neutral-600 max-w-2xl leading-relaxed"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-[#0A0A0A] text-white px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-medium hover:bg-neutral-800 transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-black/10"
              >
                <i className="bx bxl-whatsapp text-xl"></i>
                <span>{hero.primaryCta}</span>
                <i className="bx bx-right-arrow-alt text-xl transition-transform duration-300 group-hover:translate-x-1"></i>
              </a>

              <a
                href="#portafolio"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0A0A0A] border border-neutral-300 px-6 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-medium hover:border-[#0A0A0A] transition-colors"
              >
                <i className="bx bx-play-circle text-xl"></i>
                <span>{hero.secondaryCta}</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="lg:col-span-5 xl:col-span-4"
          >
            <div className="relative bg-white border border-[#0A0A0A] p-4 sm:p-5 shadow-[6px_6px_0px_0px_rgba(10,10,10,1)]">
              <div className="flex items-center justify-between font-mono-lab text-[11px] text-neutral-500 mb-3.5">
                <span>VISOR // EN VIVO</span>
                <i
                  className="bx bx-aperture text-lg text-[#0A0A0A] animate-spin"
                  style={{ animationDuration: '12s' }}
                ></i>
              </div>

              <div className="relative h-48 sm:h-52 bg-[#0A0A0A] text-white p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`img-${safeIndex}-${currentFrame.imageUrl}`}
                    src={currentFrame.imageUrl}
                    alt={currentFrame.label}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 0.55, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full object-cover grayscale"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60" />

                <div className="relative z-10 flex items-center justify-between font-mono-lab text-[10px] tracking-widest text-neutral-300">
                  <span>{currentFrame.code}</span>
                  <span>{currentFrame.metric}</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={safeIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10"
                  >
                    <p className="font-serif-editorial italic text-xl sm:text-2xl leading-snug text-white">
                      “{currentFrame.label}”
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-lab text-neutral-300">
                  <span>+ AF-C</span>
                  <span>100% ORGÁNICO</span>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2">
                {frames.map((frame, idx) => (
                  <button
                    key={`${frame.code}-${idx}`}
                    type="button"
                    onClick={() => setActiveFrame(idx)}
                    className={`py-2.5 px-2 text-center font-mono-lab text-[11px] tracking-wider border transition-all ${
                      safeIndex === idx
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-neutral-500 border-neutral-200 hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 flex items-center justify-between text-[11px] sm:text-xs text-neutral-400 font-mono-lab">
        <span className="truncate pr-4">MARCAS PERSONALES · EMPRESAS · EMPRENDEDORES</span>
        <a
          href="#portafolio"
          className="inline-flex items-center gap-1.5 text-[#0A0A0A] hover:translate-y-0.5 transition-transform shrink-0"
        >
          <span>VER PORTAFOLIO</span>
          <i className="bx bx-down-arrow-alt text-base"></i>
        </a>
      </div>
    </section>
  )
}
