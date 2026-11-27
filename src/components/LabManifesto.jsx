import { motion } from 'framer-motion'
import { useSiteContent } from '../context/SiteContentContext'

export default function LabManifesto() {
  const { content } = useSiteContent()
  const lab = content.lab

  return (
    <section id="laboratorio" className="py-16 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-5 mb-10 sm:mb-14">
          <span className="font-mono-lab text-xs uppercase tracking-widest text-neutral-500">
            01 // EL LABORATORIO
          </span>
          <span className="font-mono-lab text-[11px] uppercase tracking-widest text-[#0A0A0A] border border-[#0A0A0A] px-3 py-1 rounded-full">
            NO AGENCIA · NO ESTUDIO
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] bg-white border border-[#0A0A0A] overflow-hidden group flex flex-col justify-end">
              <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between font-mono-lab text-[10px] text-neutral-400">
                <span>FUNDADORA // LAB</span>
                <i className="bx bx-camera text-base text-[#0A0A0A]"></i>
              </div>

              <div className="relative w-full h-full flex items-end justify-center bg-white pt-10 px-4">
                {lab.founderPhoto ? (
                  <img
                    src={lab.founderPhoto}
                    alt={lab.founderName}
                    className="w-full h-full object-contain object-bottom grayscale contrast-110 mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <i className="bx bx-user text-7xl text-neutral-300 my-auto"></i>
                )}
              </div>

              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-white/95 backdrop-blur-sm border border-[#0A0A0A] px-4 py-3.5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-display text-base sm:text-lg font-bold text-[#0A0A0A] leading-tight">
                      {lab.founderName}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-neutral-700 mt-0.5">
                      {lab.founderRole}
                    </p>
                    <p className="font-mono-lab text-[10px] sm:text-[11px] text-neutral-500 mt-1">
                      {lab.founderEducation}
                    </p>
                  </div>
                  <i className="bx bx-sparkles text-xl text-[#0A0A0A] shrink-0"></i>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A] leading-[1.08]">
              {lab.shortTitle}
            </h2>

            <div className="mt-5 sm:mt-6 space-y-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
              {(lab.paragraphs || []).map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'text-[#0A0A0A] font-medium' : 'text-neutral-600'}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9 pt-7 border-t border-neutral-200">
              <div className="flex items-center gap-2 mb-4">
                <i className="bx bx-group text-xl text-[#0A0A0A]"></i>
                <h3 className="font-display text-xs sm:text-sm uppercase tracking-wider font-bold text-[#0A0A0A]">
                  Red de Aliados Profesionales
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {(lab.allies || []).map((ally, idx) => (
                  <div
                    key={`${ally.title}-${idx}`}
                    className="p-4 sm:p-5 border border-neutral-200 bg-neutral-50/50 hover:border-[#0A0A0A] hover:bg-white transition-all duration-300 group"
                  >
                    <i
                      className={`bx ${ally.icon} text-2xl text-[#0A0A0A] mb-2.5 inline-block transition-transform duration-300 group-hover:scale-110`}
                    ></i>
                    <h4 className="font-display font-bold text-base text-[#0A0A0A]">{ally.title}</h4>
                    <p className="mt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {ally.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
