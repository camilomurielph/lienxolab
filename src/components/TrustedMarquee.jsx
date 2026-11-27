import { useSiteContent } from '../context/SiteContentContext'

export default function TrustedMarquee() {
  const { content } = useSiteContent()
  const brands = content.trustedBrands || []
  const repeated = [...brands, ...brands]

  return (
    <section className="border-y border-neutral-200 bg-white py-5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-3 flex items-center justify-between">
        <span className="font-mono-lab text-[11px] uppercase tracking-widest text-neutral-400">
          Han confiado en el laboratorio
        </span>
        <span className="font-mono-lab text-[11px] text-neutral-400 hidden sm:inline">
          0{brands.length} MARCAS &amp; PROYECTOS DESTACADOS
        </span>
      </div>

      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 sm:gap-16 py-2">
          {repeated.map((brand, idx) => (
            <div key={`${brand}-${idx}`} className="flex items-center gap-12 sm:gap-16 shrink-0">
              <span className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0A0A0A]/80 hover:text-[#0A0A0A] transition-colors">
                {brand}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
