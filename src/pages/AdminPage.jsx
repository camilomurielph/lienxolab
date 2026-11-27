import { useState, useEffect } from 'react'
import { useSiteContent } from '../context/SiteContentContext'

const TOKEN_KEY = 'lienxo_admin_token'

const TABS = [
  { id: 'portfolio', label: 'Portafolio & Fotos', icon: 'bx-images' },
  { id: 'services', label: 'Servicios & Precios', icon: 'bx-dollar-circle' },
  { id: 'lab', label: 'El Laboratorio', icon: 'bx-user-pin' },
  { id: 'hero', label: 'Hero & Contacto', icon: 'bx-layout' },
  { id: 'faqs', label: 'FAQs & Marcas', icon: 'bx-help-circle' },
]

function ImageUploaderField({ label, value, token, onChange, onStatus }) {
  const [uploading, setUploading] = useState(false)

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('image', file)
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error subiendo imagen')

      // Si había una foto previa en /uploads/, la limpiamos del servidor al reemplazarla
      if (value && value.startsWith('/uploads/')) {
        await fetch('/api/upload', {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ url: value }),
        })
      }

      onChange(data.url)
      const kb = Math.round((data.sizeBytes || 0) / 1024)
      onStatus?.(`Imagen optimizada a WebP (${kb} KB) y subida al servidor.`)
    } catch (err) {
      onStatus?.(err.message || 'Error al subir la imagen', true)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleRemove = async () => {
    if (value && value.startsWith('/uploads/')) {
      try {
        await fetch('/api/upload', {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ url: value }),
        })
      } catch {
        // Se limpiará también al guardar cambios
      }
    }
    onChange('')
    onStatus?.('Foto removida. Si estaba en el servidor, fue eliminada para liberar espacio.')
  }

  return (
    <div className="space-y-2">
      <label className="block font-mono-lab text-[11px] uppercase tracking-wider text-neutral-500">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {value ? (
          <div className="w-28 h-20 border border-neutral-300 bg-neutral-100 overflow-hidden shrink-0">
            <img src={value} alt="Vista previa" className="w-full h-full object-cover grayscale" />
          </div>
        ) : (
          <div className="w-28 h-20 border border-dashed border-neutral-300 bg-neutral-50 flex items-center justify-center text-neutral-400 shrink-0">
            <i className="bx bx-image text-2xl"></i>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <label className="cursor-pointer inline-flex items-center gap-2 bg-[#0A0A0A] text-white text-xs font-medium px-4 py-2.5 rounded-full hover:bg-neutral-800 transition-colors">
            <i className={`bx ${uploading ? 'bx-loader-alt bx-spin' : 'bx-upload'} text-base`}></i>
            <span>{uploading ? 'Convirtiendo a .webp...' : 'Subir foto (auto .webp)'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
          </label>

          {value && (
            <button
              type="button"
              onClick={handleRemove}
              className="inline-flex items-center gap-1.5 border border-neutral-300 text-neutral-700 text-xs font-medium px-3.5 py-2.5 rounded-full hover:border-red-600 hover:text-red-600 transition-colors"
            >
              <i className="bx bx-trash text-sm"></i>
              <span>Quitar foto</span>
            </button>
          )}
        </div>
      </div>
      {value && (
        <p className="font-mono-lab text-[10px] text-neutral-400 truncate">Ruta: {value}</p>
      )}
    </div>
  )
}

function InputField({ label, value, onChange, multiline = false, placeholder = '' }) {
  return (
    <div>
      <label className="block font-mono-lab text-[11px] uppercase tracking-wider text-neutral-500 mb-1.5">
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={3}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors"
        />
      ) : (
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors"
        />
      )}
    </div>
  )
}

export default function AdminPage() {
  const { content, setContent, refreshContent } = useSiteContent()
  const [draft, setDraft] = useState(() => structuredClone(content))
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [authenticated, setAuthenticated] = useState(false)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [activeTab, setActiveTab] = useState('portfolio')
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState({ text: '', isError: false })

  useEffect(() => {
    setDraft(structuredClone(content))
  }, [content])

  useEffect(() => {
    const verify = async () => {
      if (!token) {
        setCheckingAuth(false)
        return
      }
      try {
        const res = await fetch('/api/admin/verify', {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (res.ok) {
          setAuthenticated(true)
        } else {
          localStorage.removeItem(TOKEN_KEY)
          setToken('')
        }
      } catch {
        // Ignorar si API no responde
      } finally {
        setCheckingAuth(false)
      }
    }
    verify()
  }, [token])

  const showStatus = (text, isError = false) => {
    setStatusMsg({ text, isError })
    setTimeout(() => setStatusMsg({ text: '', isError: false }), 5000)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setLoginError(data.error || 'Contraseña incorrecta')
        return
      }
      localStorage.setItem(TOKEN_KEY, data.token)
      setToken(data.token)
      setAuthenticated(true)
      setPassword('')
    } catch {
      setLoginError('No se pudo conectar con el servidor. Asegúrate de que el backend esté corriendo.')
    }
  }

  const handleSave = async (customDraft) => {
    const payload = customDraft || draft
    setSaving(true)
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error guardando cambios')
      setContent(payload)
      await refreshContent()
      const deletedCount = data.deletedFiles?.length || 0
      showStatus(
        deletedCount > 0
          ? `Cambios guardados. ${deletedCount} foto(s) sin uso eliminada(s) del servidor.`
          : 'Todos los cambios se guardaron en el servidor.'
      )
    } catch (err) {
      showStatus(err.message || 'Error al guardar', true)
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY)
    setToken('')
    setAuthenticated(false)
  }

  // Helpers de actualización inmutable del draft
  const updateField = (section, key, val) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: val,
      },
    }))
  }

  const updateProject = (idx, key, val) => {
    setDraft((prev) => {
      const next = [...prev.portfolio]
      next[idx] = { ...next[idx], [key]: val }
      return { ...prev, portfolio: next }
    })
  }

  const addProject = () => {
    const newProj = {
      id: `proyecto-${Date.now()}`,
      client: 'Nuevo Cliente',
      category: 'Fotografía de Producto',
      filterGroup: 'producto',
      mediaType: 'FOTO PRODUCTO',
      mediaIcon: 'bx-camera',
      featured: false,
      imageUrl: '',
      summary: 'Descripción breve del proyecto y cómo conectamos la esencia de la marca.',
      platform: 'Instagram',
      icon: 'bxl-instagram',
      externalUrl: 'https://instagram.com/',
    }
    setDraft((prev) => ({ ...prev, portfolio: [newProj, ...prev.portfolio] }))
    showStatus('Nuevo proyecto agregado. Recuerda subir su foto y guardar los cambios.')
  }

  const deleteProject = async (idx) => {
    const target = draft.portfolio[idx]
    const nextPortfolio = draft.portfolio.filter((_, i) => i !== idx)
    const nextDraft = { ...draft, portfolio: nextPortfolio }
    setDraft(nextDraft)
    // Guardamos de inmediato para limpiar la foto del servidor si existía
    if (authenticated && target?.imageUrl?.startsWith('/uploads/')) {
      await handleSave(nextDraft)
    } else {
      showStatus('Proyecto eliminado de la lista. Guarda los cambios para confirmar.')
    }
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center font-mono-lab text-xs text-neutral-500">
        VERIFICANDO ACCESO...
      </div>
    )
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-neutral-50 bg-lab-grid flex items-center justify-center p-5">
        <div className="w-full max-w-md bg-white border border-[#0A0A0A] p-8 shadow-[8px_8px_0px_0px_rgba(10,10,10,1)]">
          <div className="flex items-center justify-between mb-6">
            <img src="/assets/logo-lienxo.png" alt="Lienxo Lab" className="h-8 w-auto" />
            <span className="font-mono-lab text-[10px] uppercase tracking-widest border border-[#0A0A0A] px-2.5 py-1 rounded-full">
              ADMIN
            </span>
          </div>

          <h1 className="font-display text-2xl font-bold text-[#0A0A0A]">Panel de Administración</h1>
          <p className="mt-1.5 text-sm text-neutral-600">
            Ingresa la contraseña para editar textos, precios, proyectos y optimizar fotos a WebP.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block font-mono-lab text-[11px] uppercase tracking-wider text-neutral-500 mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoFocus
                className="w-full border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-600 font-medium">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#0A0A0A] text-white py-3.5 rounded-full text-sm font-medium hover:bg-neutral-800 transition-colors"
            >
              Entrar al panel
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500">
            <a href="/" className="hover:text-[#0A0A0A] inline-flex items-center gap-1">
              <i className="bx bx-arrow-back"></i> Volver al sitio
            </a>
            <span className="font-mono-lab text-[10px]">Default: lienxo2026</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-[#0A0A0A] pb-24">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src="/assets/logo-lienxo.png" alt="Lienxo Lab" className="h-7 w-auto" />
            <span className="font-mono-lab text-[11px] uppercase tracking-widest bg-[#0A0A0A] text-white px-2.5 py-0.5 rounded-full">
              ADMIN
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-neutral-300 text-xs sm:text-sm font-medium px-4 py-2 rounded-full hover:border-[#0A0A0A] transition-colors"
            >
              <i className="bx bx-link-external"></i>
              <span className="hidden sm:inline">Ver sitio</span>
            </a>

            <button
              type="button"
              onClick={() => handleSave()}
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white text-xs sm:text-sm font-medium px-5 py-2 rounded-full hover:bg-neutral-800 transition-colors disabled:opacity-50"
            >
              <i className={`bx ${saving ? 'bx-loader-alt bx-spin' : 'bx-save'} text-base`}></i>
              <span>{saving ? 'Guardando...' : 'Guardar cambios'}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title="Cerrar sesión"
              className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center hover:border-[#0A0A0A]"
            >
              <i className="bx bx-log-out text-lg"></i>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center gap-2 overflow-x-auto border-t border-neutral-100 py-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              <i className={`bx ${tab.icon} text-base`}></i>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Status Toast */}
      {statusMsg.text && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-4">
          <div
            className={`px-4 py-3 border text-xs sm:text-sm font-medium flex items-center gap-2 ${
              statusMsg.isError
                ? 'bg-red-50 border-red-300 text-red-700'
                : 'bg-white border-[#0A0A0A] text-[#0A0A0A]'
            }`}
          >
            <i className={`bx ${statusMsg.isError ? 'bx-error-circle' : 'bx-check-circle'} text-lg`}></i>
            <span>{statusMsg.text}</span>
          </div>
        </div>
      )}

      {/* Tab Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 mt-6 space-y-6">
        {/* TAB 1: PORTAFOLIO */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <div className="bg-white border border-neutral-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold">Proyectos del Portafolio</h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  Las fotos que subas se optimizan automáticamente a <strong>.webp</strong>. Si quitas una foto o borras un proyecto, el archivo se elimina del servidor.
                </p>
              </div>
              <button
                type="button"
                onClick={addProject}
                className="shrink-0 inline-flex items-center gap-2 bg-[#0A0A0A] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-neutral-800"
              >
                <i className="bx bx-plus text-lg"></i>
                <span>Agregar proyecto</span>
              </button>
            </div>

            <div className="bg-white border border-neutral-200 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Título sección Portafolio"
                value={draft.portfolioSection?.title}
                onChange={(v) => updateField('portfolioSection', 'title', v)}
              />
              <InputField
                label="Subtítulo itálico"
                value={draft.portfolioSection?.subtitle}
                onChange={(v) => updateField('portfolioSection', 'subtitle', v)}
              />
              <div className="md:col-span-2">
                <InputField
                  label="Descripción sección"
                  value={draft.portfolioSection?.description}
                  onChange={(v) => updateField('portfolioSection', 'description', v)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {draft.portfolio.map((project, idx) => (
                <div key={project.id} className="bg-white border border-neutral-200 p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-lab text-xs bg-neutral-100 px-2.5 py-1">
                        #{idx + 1}
                      </span>
                      <h3 className="font-display text-lg font-bold">{project.client}</h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteProject(idx)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 border border-red-200 px-3.5 py-1.5 rounded-full hover:bg-red-50 transition-colors"
                    >
                      <i className="bx bx-trash"></i>
                      <span>Eliminar proyecto</span>
                    </button>
                  </div>

                  <ImageUploaderField
                    label="Fotografía / Frame del proyecto (se convierte a .webp)"
                    value={project.imageUrl}
                    token={token}
                    onChange={(url) => updateProject(idx, 'imageUrl', url)}
                    onStatus={showStatus}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <InputField
                      label="Cliente / Proyecto"
                      value={project.client}
                      onChange={(v) => updateProject(idx, 'client', v)}
                    />
                    <InputField
                      label="Categoría visible"
                      value={project.category}
                      onChange={(v) => updateProject(idx, 'category', v)}
                    />
                    <div>
                      <label className="block font-mono-lab text-[11px] uppercase tracking-wider text-neutral-500 mb-1.5">
                        Filtro de categoría
                      </label>
                      <select
                        value={project.filterGroup || 'video'}
                        onChange={(e) => updateProject(idx, 'filterGroup', e.target.value)}
                        className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A0A0A]"
                      >
                        <option value="video">Video &amp; Estrategia</option>
                        <option value="producto">Foto de Producto</option>
                        <option value="creativa">Foto Creativa</option>
                        <option value="bodas">Lienxofilms (Bodas)</option>
                      </select>
                    </div>
                    <InputField
                      label="Etiqueta de formato (ej. FOTO PRODUCTO)"
                      value={project.mediaType}
                      onChange={(v) => updateProject(idx, 'mediaType', v)}
                    />
                    <div>
                      <label className="block font-mono-lab text-[11px] uppercase tracking-wider text-neutral-500 mb-1.5">
                        Red social
                      </label>
                      <select
                        value={project.platform || 'Instagram'}
                        onChange={(e) => {
                          const platform = e.target.value
                          updateProject(idx, 'platform', platform)
                          updateProject(
                            idx,
                            'icon',
                            platform === 'LinkedIn' ? 'bxl-linkedin' : 'bxl-instagram'
                          )
                        }}
                        className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A0A0A]"
                      >
                        <option value="Instagram">Instagram</option>
                        <option value="LinkedIn">LinkedIn</option>
                      </select>
                    </div>
                    <InputField
                      label="Enlace externo (Instagram / LinkedIn)"
                      value={project.externalUrl}
                      onChange={(v) => updateProject(idx, 'externalUrl', v)}
                    />
                  </div>

                  <InputField
                    label="Resumen del proyecto"
                    value={project.summary}
                    onChange={(v) => updateProject(idx, 'summary', v)}
                    multiline
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SERVICIOS & PRECIOS */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="bg-white border border-neutral-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold">Encabezado de Servicios</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Título principal"
                  value={draft.servicesSection?.title}
                  onChange={(v) => updateField('servicesSection', 'title', v)}
                />
                <InputField
                  label="Subtítulo itálico"
                  value={draft.servicesSection?.subtitle}
                  onChange={(v) => updateField('servicesSection', 'subtitle', v)}
                />
                <div className="sm:col-span-2">
                  <InputField
                    label="Descripción"
                    value={draft.servicesSection?.description}
                    onChange={(v) => updateField('servicesSection', 'description', v)}
                  />
                </div>
              </div>
            </div>

            {/* Servicios & Paquetes */}
            <div className="bg-white border border-neutral-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold">Paquetes de Servicios</h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  Marca hasta <strong>3 paquetes principales</strong> (los demás aparecerán al pulsar &ldquo;Ver más paquetes&rdquo;). Seleccionados:{' '}
                  <strong>{draft.services.filter((s) => s.isFeatured).length}/3</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newPkg = {
                    id: `paquete-${Date.now()}`,
                    isFeatured: draft.services.filter((s) => s.isFeatured).length < 3,
                    tag: 'NUEVO PAQUETE',
                    icon: 'bx-star',
                    title: 'Nuevo Paquete de Servicio',
                    description: 'Descripción breve del paquete.',
                    priceRange: '$900.000 — $1.500.000 COP',
                    priceNote: 'Rango estimado',
                    deliverables: ['Entregable 1', 'Entregable 2'],
                    whatsappMessage: 'Hola Lienxo Lab, me interesa cotizar este nuevo paquete.',
                  }
                  setDraft((prev) => ({ ...prev, services: [...prev.services, newPkg] }))
                  showStatus('Nuevo paquete agregado. Edítalo y guarda los cambios.')
                }}
                className="shrink-0 inline-flex items-center gap-2 bg-[#0A0A0A] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-neutral-800"
              >
                <i className="bx bx-plus text-lg"></i>
                <span>Agregar paquete</span>
              </button>
            </div>

            {draft.services.map((pkg, idx) => (
              <div key={pkg.id} className="bg-white border border-neutral-200 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-3">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-lg font-bold">
                      Paquete #{idx + 1}: {pkg.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer border border-neutral-300 px-3 py-1.5 rounded-full hover:border-[#0A0A0A]">
                      <input
                        type="checkbox"
                        checked={Boolean(pkg.isFeatured)}
                        onChange={(e) => {
                          const wantsFeatured = e.target.checked
                          const currentFeaturedCount = draft.services.filter((s) => s.isFeatured).length
                          if (wantsFeatured && currentFeaturedCount >= 3) {
                            showStatus('Ya tienes 3 paquetes principales. Desmarca uno primero si deseas cambiarlo.', true)
                            return
                          }
                          const next = [...draft.services]
                          next[idx] = { ...next[idx], isFeatured: wantsFeatured }
                          setDraft({ ...draft, services: next })
                        }}
                        className="accent-[#0A0A0A]"
                      />
                      <span>Principal (Top 3)</span>
                    </label>

                    {draft.services.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setDraft((prev) => ({
                            ...prev,
                            services: prev.services.filter((_, i) => i !== idx),
                          }))
                          showStatus('Paquete eliminado. Guarda los cambios para confirmar.')
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-600 border border-red-200 px-3 py-1.5 rounded-full hover:bg-red-50"
                      >
                        <i className="bx bx-trash"></i>
                        <span>Eliminar</span>
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Etiqueta superior"
                    value={pkg.tag}
                    onChange={(v) => {
                      const next = [...draft.services]
                      next[idx] = { ...next[idx], tag: v }
                      setDraft({ ...draft, services: next })
                    }}
                  />
                  <InputField
                    label="Título del servicio"
                    value={pkg.title}
                    onChange={(v) => {
                      const next = [...draft.services]
                      next[idx] = { ...next[idx], title: v }
                      setDraft({ ...draft, services: next })
                    }}
                  />
                  <InputField
                    label="Rango de precio (COP)"
                    value={pkg.priceRange}
                    onChange={(v) => {
                      const next = [...draft.services]
                      next[idx] = { ...next[idx], priceRange: v }
                      setDraft({ ...draft, services: next })
                    }}
                  />
                  <InputField
                    label="Nota del precio"
                    value={pkg.priceNote}
                    onChange={(v) => {
                      const next = [...draft.services]
                      next[idx] = { ...next[idx], priceNote: v }
                      setDraft({ ...draft, services: next })
                    }}
                  />
                </div>
                <InputField
                  label="Descripción breve"
                  value={pkg.description}
                  onChange={(v) => {
                    const next = [...draft.services]
                    next[idx] = { ...next[idx], description: v }
                    setDraft({ ...draft, services: next })
                  }}
                  multiline
                />
                <InputField
                  label="Entregables (uno por línea)"
                  value={(pkg.deliverables || []).join('\n')}
                  onChange={(v) => {
                    const next = [...draft.services]
                    next[idx] = {
                      ...next[idx],
                      deliverables: v.split('\n').filter((line) => line.trim() !== ''),
                    }
                    setDraft({ ...draft, services: next })
                  }}
                  multiline
                />
                <InputField
                  label="Mensaje prellenado de WhatsApp"
                  value={pkg.whatsappMessage}
                  onChange={(v) => {
                    const next = [...draft.services]
                    next[idx] = { ...next[idx], whatsappMessage: v }
                    setDraft({ ...draft, services: next })
                  }}
                />
              </div>
            ))}

            {/* Lienxofilms Editorial + Galería Fotos Drag&Drop / Videos */}
            <div className="bg-white border border-neutral-200 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-3">
                <h3 className="font-display text-lg font-bold">
                  Sección Exclusiva Lienxofilms (Bodas)
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    const current = draft.lienxofilms?.mediaItems || []
                    const nextItems = [
                      ...current,
                      {
                        id: `lf-vid-${Date.now()}`,
                        type: 'video',
                        url: 'https://www.youtube.com/watch?v=',
                        caption: 'Film de boda',
                      },
                    ]
                    updateField('lienxofilms', 'mediaItems', nextItems)
                    showStatus('Video agregado a Lienxofilms. Pega el enlace de YouTube o Vimeo.')
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#0A0A0A] text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-neutral-800"
                >
                  <i className="bx bx-video-plus text-base"></i>
                  <span>Agregar Video (YouTube / Vimeo)</span>
                </button>
              </div>

              {/* Dropzone Drag & Drop para agregar fotos de bodas */}
              <div
                onDragOver={(e) => {
                  e.preventDefault()
                  e.currentTarget.classList.add('border-[#0A0A0A]', 'bg-neutral-100')
                }}
                onDragLeave={(e) => {
                  e.currentTarget.classList.remove('border-[#0A0A0A]', 'bg-neutral-100')
                }}
                onDrop={async (e) => {
                  e.preventDefault()
                  e.currentTarget.classList.remove('border-[#0A0A0A]', 'bg-neutral-100')
                  const files = Array.from(e.dataTransfer.files || []).filter((f) =>
                    f.type.startsWith('image/')
                  )
                  if (files.length === 0) return
                  for (const file of files) {
                    const formData = new FormData()
                    formData.append('image', file)
                    try {
                      const res = await fetch('/api/upload', {
                        method: 'POST',
                        headers: { Authorization: `Bearer ${token}` },
                        body: formData,
                      })
                      const data = await res.json()
                      if (!res.ok) throw new Error(data.error)
                      setDraft((prev) => ({
                        ...prev,
                        lienxofilms: {
                          ...prev.lienxofilms,
                          mediaItems: [
                            ...(prev.lienxofilms?.mediaItems || []),
                            {
                              id: `lf-pic-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                              type: 'photo',
                              url: data.url,
                              caption: '',
                            },
                          ],
                        },
                      }))
                      showStatus(`Foto agregada a Lienxofilms (${Math.round(data.sizeBytes / 1024)} KB .webp).`)
                    } catch (err) {
                      showStatus(err.message || 'Error subiendo foto', true)
                    }
                  }
                }}
                className="border-2 border-dashed border-neutral-300 bg-neutral-50 p-6 text-center transition-colors"
              >
                <i className="bx bx-cloud-upload text-3xl text-[#0A0A0A] mb-2"></i>
                <p className="text-sm font-medium text-[#0A0A0A]">
                  Arrastra aquí tus fotos de bodas para agregarlas al carrusel
                </p>
                <p className="text-xs text-neutral-500 mt-1 mb-3">
                  Se convierten automáticamente a .webp optimizado
                </p>
                <label className="cursor-pointer inline-flex items-center gap-2 border border-[#0A0A0A] bg-white text-[#0A0A0A] text-xs font-medium px-4 py-2 rounded-full hover:bg-[#0A0A0A] hover:text-white transition-colors">
                  <i className="bx bx-image-add text-base"></i>
                  <span>O selecciona archivo(s)</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={async (e) => {
                      const files = Array.from(e.target.files || [])
                      for (const file of files) {
                        const formData = new FormData()
                        formData.append('image', file)
                        try {
                          const res = await fetch('/api/upload', {
                            method: 'POST',
                            headers: { Authorization: `Bearer ${token}` },
                            body: formData,
                          })
                          const data = await res.json()
                          if (!res.ok) throw new Error(data.error)
                          setDraft((prev) => ({
                            ...prev,
                            lienxofilms: {
                              ...prev.lienxofilms,
                              mediaItems: [
                                ...(prev.lienxofilms?.mediaItems || []),
                                {
                                  id: `lf-pic-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                                  type: 'photo',
                                  url: data.url,
                                  caption: '',
                                },
                              ],
                            },
                          }))
                          showStatus(`Foto agregada (${Math.round(data.sizeBytes / 1024)} KB .webp).`)
                        } catch (err) {
                          showStatus(err.message || 'Error subiendo foto', true)
                        }
                      }
                      e.target.value = ''
                    }}
                  />
                </label>
              </div>

              {/* Lista de fotos y videos en Lienxofilms */}
              <div className="space-y-3">
                {(draft.lienxofilms?.mediaItems || []).map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="border border-neutral-200 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                  >
                    <div className="w-24 h-16 bg-neutral-900 border border-neutral-300 shrink-0 overflow-hidden flex items-center justify-center text-white">
                      {item.type === 'video' ? (
                        <i className="bx bxl-youtube text-2xl"></i>
                      ) : (
                        <img src={item.url} alt="" className="w-full h-full object-cover grayscale" />
                      )}
                    </div>

                    <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.type === 'video' ? (
                        <InputField
                          label="Link de YouTube o Vimeo"
                          value={item.url}
                          placeholder="https://www.youtube.com/watch?v=..."
                          onChange={(v) => {
                            const next = [...(draft.lienxofilms?.mediaItems || [])]
                            next[idx] = { ...next[idx], url: v }
                            updateField('lienxofilms', 'mediaItems', next)
                          }}
                        />
                      ) : (
                        <div>
                          <span className="block font-mono-lab text-[10px] uppercase text-neutral-400 mb-1">
                            Foto .webp
                          </span>
                          <p className="font-mono-lab text-xs text-neutral-600 truncate">{item.url}</p>
                        </div>
                      )}

                      <InputField
                        label="Texto / Descripción corta"
                        value={item.caption}
                        onChange={(v) => {
                          const next = [...(draft.lienxofilms?.mediaItems || [])]
                          next[idx] = { ...next[idx], caption: v }
                          updateField('lienxofilms', 'mediaItems', next)
                        }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const next = (draft.lienxofilms?.mediaItems || []).filter((_, i) => i !== idx)
                        updateField('lienxofilms', 'mediaItems', next)
                        showStatus('Elemento eliminado del carrusel. Guarda los cambios para confirmar.')
                      }}
                      className="text-xs text-red-600 border border-red-200 px-3 py-1.5 rounded-full hover:bg-red-50 shrink-0"
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-neutral-100">
                <InputField
                  label="Título editorial"
                  value={draft.lienxofilms?.title}
                  onChange={(v) => updateField('lienxofilms', 'title', v)}
                />
                <InputField
                  label="Texto de precio (ej. DESDE $2.800.000 COP)"
                  value={draft.lienxofilms?.priceBadge}
                  onChange={(v) => updateField('lienxofilms', 'priceBadge', v)}
                />
              </div>
              <InputField
                label="Descripción"
                value={draft.lienxofilms?.description}
                onChange={(v) => updateField('lienxofilms', 'description', v)}
                multiline
              />
            </div>
          </div>
        )}

        {/* TAB 3: EL LABORATORIO */}
        {activeTab === 'lab' && (
          <div className="bg-white border border-neutral-200 p-6 space-y-5">
            <h2 className="font-display text-xl font-bold">El Laboratorio &amp; Fundadora</h2>
            <ImageUploaderField
              label="Foto de Valentina Leyton (se convierte a .webp)"
              value={draft.lab?.founderPhoto}
              token={token}
              onChange={(url) => updateField('lab', 'founderPhoto', url)}
              onStatus={showStatus}
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InputField
                label="Nombre"
                value={draft.lab?.founderName}
                onChange={(v) => updateField('lab', 'founderName', v)}
              />
              <InputField
                label="Cargo"
                value={draft.lab?.founderRole}
                onChange={(v) => updateField('lab', 'founderRole', v)}
              />
              <InputField
                label="Formación"
                value={draft.lab?.founderEducation}
                onChange={(v) => updateField('lab', 'founderEducation', v)}
              />
            </div>
            <InputField
              label="Título corto del apartado"
              value={draft.lab?.shortTitle}
              onChange={(v) => updateField('lab', 'shortTitle', v)}
            />
            <InputField
              label="Párrafo 1 (Frase principal)"
              value={draft.lab?.paragraphs?.[0]}
              onChange={(v) => {
                const next = [...(draft.lab?.paragraphs || [])]
                next[0] = v
                updateField('lab', 'paragraphs', next)
              }}
              multiline
            />
            <InputField
              label="Párrafo 2 (Descripción laboratorio)"
              value={draft.lab?.paragraphs?.[1]}
              onChange={(v) => {
                const next = [...(draft.lab?.paragraphs || [])]
                next[1] = v
                updateField('lab', 'paragraphs', next)
              }}
              multiline
            />
          </div>
        )}

        {/* TAB 4: HERO & CONTACTO */}
        {activeTab === 'hero' && (
          <div className="space-y-6">
            <div className="bg-white border border-neutral-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold">Contacto &amp; Redes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Número de WhatsApp (con código país, sin +)"
                  value={draft.contact?.whatsappNumber}
                  onChange={(v) => updateField('contact', 'whatsappNumber', v)}
                />
                <InputField
                  label="Ubicación / Modalidad"
                  value={draft.contact?.cityLabel}
                  onChange={(v) => updateField('contact', 'cityLabel', v)}
                />
                <InputField
                  label="Instagram URL"
                  value={draft.contact?.instagramUrl}
                  onChange={(v) => updateField('contact', 'instagramUrl', v)}
                />
                <InputField
                  label="LinkedIn URL"
                  value={draft.contact?.linkedinUrl}
                  onChange={(v) => updateField('contact', 'linkedinUrl', v)}
                />
              </div>
            </div>

            <div className="bg-white border border-neutral-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold">Hero Principal</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <InputField
                  label="Titular línea 1"
                  value={draft.hero?.headlineLine1}
                  onChange={(v) => updateField('hero', 'headlineLine1', v)}
                />
                <InputField
                  label="Titular línea 2 (prefijo)"
                  value={draft.hero?.headlineLine2Prefix}
                  onChange={(v) => updateField('hero', 'headlineLine2Prefix', v)}
                />
                <InputField
                  label="Palabra en itálica"
                  value={draft.hero?.headlineLine2Accent}
                  onChange={(v) => updateField('hero', 'headlineLine2Accent', v)}
                />
              </div>
              <InputField
                label="Subtítulo"
                value={draft.hero?.subheadline}
                onChange={(v) => updateField('hero', 'subheadline', v)}
                multiline
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Botón principal"
                  value={draft.hero?.primaryCta}
                  onChange={(v) => updateField('hero', 'primaryCta', v)}
                />
                <InputField
                  label="Botón secundario"
                  value={draft.hero?.secondaryCta}
                  onChange={(v) => updateField('hero', 'secondaryCta', v)}
                />
              </div>
            </div>

            <div className="bg-white border border-neutral-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold">Cierre CTA (Footer)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Titular línea 1"
                  value={draft.footerCta?.headlineLine1}
                  onChange={(v) => updateField('footerCta', 'headlineLine1', v)}
                />
                <InputField
                  label="Titular línea 2 (itálica)"
                  value={draft.footerCta?.headlineLine2}
                  onChange={(v) => updateField('footerCta', 'headlineLine2', v)}
                />
              </div>
              <InputField
                label="Descripción"
                value={draft.footerCta?.description}
                onChange={(v) => updateField('footerCta', 'description', v)}
                multiline
              />
            </div>
          </div>
        )}

        {/* TAB 5: FAQS & MARCAS */}
        {activeTab === 'faqs' && (
          <div className="space-y-6">
            <div className="bg-white border border-neutral-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold">Preguntas Frecuentes</h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      faqs: [
                        ...prev.faqs,
                        { question: 'Nueva pregunta', answer: 'Respuesta aquí...' },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 bg-[#0A0A0A] text-white text-xs font-medium px-4 py-2 rounded-full"
                >
                  <i className="bx bx-plus"></i> Agregar pregunta
                </button>
              </div>

              {draft.faqs.map((faq, idx) => (
                <div key={idx} className="border border-neutral-200 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-lab text-xs text-neutral-500">FAQ #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          faqs: prev.faqs.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Eliminar
                    </button>
                  </div>
                  <InputField
                    label="Pregunta"
                    value={faq.question}
                    onChange={(v) => {
                      const next = [...draft.faqs]
                      next[idx] = { ...next[idx], question: v }
                      setDraft({ ...draft, faqs: next })
                    }}
                  />
                  <InputField
                    label="Respuesta"
                    value={faq.answer}
                    onChange={(v) => {
                      const next = [...draft.faqs]
                      next[idx] = { ...next[idx], answer: v }
                      setDraft({ ...draft, faqs: next })
                    }}
                    multiline
                  />
                </div>
              ))}
            </div>

            <div className="bg-white border border-neutral-200 p-6 space-y-3">
              <h2 className="font-display text-xl font-bold">Marcas en la cinta superior</h2>
              <InputField
                label="Lista de marcas (una por línea)"
                value={(draft.trustedBrands || []).join('\n')}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    trustedBrands: v.split('\n').filter((line) => line.trim() !== ''),
                  })
                }
                multiline
              />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
