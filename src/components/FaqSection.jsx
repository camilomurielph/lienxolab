import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSiteContent } from '../context/SiteContentContext'

export default function FaqSection() {
  const { content } = useSiteContent()
  const faqs = content.faqs || []
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="preguntas" className="py-16 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="font-mono-lab text-xs uppercase tracking-widest text-neutral-500">
            04 // PREGUNTAS FRECUENTES
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A]">
            Todo claro antes de empezar.
          </h2>
        </div>

        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={`${faq.question}-${idx}`} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base sm:text-xl font-bold text-[#0A0A0A] group-hover:opacity-75 transition-opacity">
                    {faq.question}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] rotate-45' : 'text-[#0A0A0A]'
                    }`}
                  >
                    <i className="bx bx-plus text-xl"></i>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 pr-10 text-sm sm:text-base text-neutral-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
