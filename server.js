import express from 'express'
import cors from 'cors'
import multer from 'multer'
import sharp from 'sharp'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEFAULT_SITE_CONTENT } from './src/data/defaultContent.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = Number(process.env.PORT) || 3001
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'lienxo2026'
const STORAGE_DIR = process.env.STORAGE_DIR || path.join(__dirname, 'storage')
const UPLOADS_DIR = path.join(STORAGE_DIR, 'uploads')
const CONTENT_FILE = path.join(STORAGE_DIR, 'site-content.json')
const DIST_DIR = path.join(__dirname, 'dist')

// Asegurar carpetas de almacenamiento persistente (ideal para volúmenes en Coolify)
fs.mkdirSync(UPLOADS_DIR, { recursive: true })

if (!fs.existsSync(CONTENT_FILE)) {
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(DEFAULT_SITE_CONTENT, null, 2), 'utf-8')
}

function readContent() {
  try {
    const raw = fs.readFileSync(CONTENT_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return DEFAULT_SITE_CONTENT
  }
}

function writeContent(data) {
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(data, null, 2), 'utf-8')
}

/**
 * Extrae todas las rutas /uploads/*.webp referenciadas dentro de un objeto de contenido
 */
function collectUploadFilenames(obj, set = new Set()) {
  if (!obj) return set
  if (typeof obj === 'string') {
    if (obj.startsWith('/uploads/')) {
      set.add(path.basename(obj))
    }
    return set
  }
  if (Array.isArray(obj)) {
    for (const item of obj) collectUploadFilenames(item, set)
    return set
  }
  if (typeof obj === 'object') {
    for (const val of Object.values(obj)) collectUploadFilenames(val, set)
  }
  return set
}

/**
 * Elimina de storage/uploads cualquier archivo que ya no esté referenciado
 */
function deleteOrphanUploads(previousContent, nextContent) {
  const prevFiles = collectUploadFilenames(previousContent)
  const nextFiles = collectUploadFilenames(nextContent)
  const deleted = []

  for (const filename of prevFiles) {
    if (!nextFiles.has(filename)) {
      const targetPath = path.join(UPLOADS_DIR, path.basename(filename))
      if (fs.existsSync(targetPath)) {
        try {
          fs.unlinkSync(targetPath)
          deleted.push(filename)
        } catch (err) {
          console.error(`No se pudo eliminar ${filename}:`, err)
        }
      }
    }
  }
  return deleted
}

// Token HMAC stateless basado en ADMIN_PASSWORD
function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = crypto.createHmac('sha256', ADMIN_PASSWORD).update(data).digest('base64url')
  return `${data}.${sig}`
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return false
  const [data, sig] = token.split('.')
  const expectedSig = crypto.createHmac('sha256', ADMIN_PASSWORD).update(data).digest('base64url')
  const a = Buffer.from(sig)
  const b = Buffer.from(expectedSig)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf-8'))
    return parsed.exp > Date.now()
  } catch {
    return false
  }
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!verifyToken(token)) {
    return res.status(401).json({ error: 'Sesión no autorizada. Inicia sesión en /admin.' })
  }
  next()
}

const app = express()
app.use(cors())
app.use(express.json({ limit: '5mb' }))

// Servir imágenes subidas con caché
app.use(
  '/uploads',
  express.static(UPLOADS_DIR, {
    maxAge: '30d',
  })
)

// Multer en memoria para procesar y convertir a .webp con sharp
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB máximo
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Solo se permiten archivos de imagen.'))
    }
  },
})

// Login de administrador
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {}
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Contraseña incorrecta.' })
  }
  const token = signToken({
    role: 'admin',
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 días
  })
  res.json({ token })
})

// Verificar sesión actual
app.get('/api/admin/verify', requireAdmin, (_req, res) => {
  res.json({ ok: true })
})

// Obtener contenido del sitio
app.get('/api/content', (_req, res) => {
  res.json(readContent())
})

// Actualizar contenido completo y limpiar fotos huérfanas automáticamente
app.put('/api/content', requireAdmin, (req, res) => {
  const nextContent = req.body
  if (!nextContent || typeof nextContent !== 'object') {
    return res.status(400).json({ error: 'Contenido inválido.' })
  }
  const previousContent = readContent()
  writeContent(nextContent)
  const deletedFiles = deleteOrphanUploads(previousContent, nextContent)
  res.json({ ok: true, deletedFiles })
})

// Subir cualquier imagen y convertirla automáticamente a .webp optimizado
app.post('/api/upload', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se recibió ninguna imagen.' })
    }

    const baseName = path
      .basename(req.file.originalname, path.extname(req.file.originalname))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'lienxo-media'

    const filename = `${Date.now()}-${baseName}.webp`
    const outputPath = path.join(UPLOADS_DIR, filename)

    const info = await sharp(req.file.buffer)
      .rotate()
      .resize({
        width: 1600,
        height: 1600,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 82, effort: 4 })
      .toFile(outputPath)

    res.json({
      url: `/uploads/${filename}`,
      filename,
      width: info.width,
      height: info.height,
      sizeBytes: info.size,
    })
  } catch (err) {
    console.error('Error convirtiendo imagen a WebP:', err)
    res.status(500).json({ error: 'No se pudo procesar ni optimizar la imagen.' })
  }
})

// Eliminar una imagen específica del servidor
app.delete('/api/upload', requireAdmin, (req, res) => {
  const { url } = req.body || {}
  if (!url || typeof url !== 'string' || !url.startsWith('/uploads/')) {
    return res.json({ ok: true, deleted: false })
  }
  const filename = path.basename(url)
  const targetPath = path.join(UPLOADS_DIR, filename)
  if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath)
    return res.json({ ok: true, deleted: true, filename })
  }
  res.json({ ok: true, deleted: false })
})

// Manejo de errores de Multer
app.use((err, _req, res, next) => {
  if (err) {
    return res.status(400).json({ error: err.message || 'Error al subir archivo.' })
  }
  next()
})

// En producción (Coolify), servir la app compilada dist/ con fallback SPA para /admin
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR))
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'))
  })
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Lienxo Lab API & Server corriendo en http://localhost:${PORT}`)
  console.log(`Almacenamiento persistente: ${STORAGE_DIR}`)
})
