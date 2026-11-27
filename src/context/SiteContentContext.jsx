import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { DEFAULT_SITE_CONTENT } from '../data/defaultContent'

const SiteContentContext = createContext(null)

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_SITE_CONTENT)
  const [loadedFromApi, setLoadedFromApi] = useState(false)

  const refreshContent = useCallback(async () => {
    try {
      const res = await fetch('/api/content', { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        if (data && typeof data === 'object') {
          setContent(data)
          setLoadedFromApi(true)
        }
      }
    } catch {
      // Mantiene DEFAULT_SITE_CONTENT como fallback si el backend no está activo
    }
  }, [])

  useEffect(() => {
    refreshContent()
  }, [refreshContent])

  const buildWhatsAppUrl = useCallback(
    (customMessage) => {
      const num = content?.contact?.whatsappNumber || '573000000000'
      const text = encodeURIComponent(
        customMessage ||
          'Hola Lienxo Lab, vi su portafolio y me gustaría agendar una reunión para conversar sobre mi marca.'
      )
      return `https://wa.me/${num}?text=${text}`
    },
    [content?.contact?.whatsappNumber]
  )

  return (
    <SiteContentContext.Provider
      value={{ content, setContent, refreshContent, buildWhatsAppUrl, loadedFromApi }}
    >
      {children}
    </SiteContentContext.Provider>
  )
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext)
  if (!ctx) {
    throw new Error('useSiteContent debe usarse dentro de SiteContentProvider')
  }
  return ctx
}
