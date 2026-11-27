/**
 * ============================================================================
 * ARCHIVO DE CONFIGURACIÓN CENTRAL — LIENXO LAB.
 * ============================================================================
 * Edita aquí fácilmente tu número de WhatsApp, enlaces de Instagram/LinkedIn,
 * rangos de precios en COP, textos y rutas de fotografías/videos reales.
 */

export const CONTACT_CONFIG = {
  // Reemplaza con tu número real en formato internacional sin "+" ni espacios (ej: 573001234567)
  whatsappNumber: '573000000000',
  instagramUrl: 'https://instagram.com/lienxolab',
  linkedinUrl: 'https://linkedin.com/company/lienxolab',
  cityLabel: 'Colombia · Presencial & Remoto Global',
  email: 'hola@lienxolab.com',
}

export function buildWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(
    customMessage ||
      'Hola Lienxo Lab, vi su portafolio y me gustaría agendar una reunión para conversar sobre mi marca.'
  )
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${text}`
}

export const HERO_CONFIG = {
  badge: 'LABORATORIO CREATIVO · NO AGENCIA · NO ESTUDIO',
  headlineLine1: 'Humanizamos tu marca.',
  headlineLine2: 'Despejamos su esencia.',
  subheadline:
    'Conectamos marcas personales, emprendedores y empresas con su audiencia a través de video genuino, dirección creativa y fotografía sin poses falsas.',
  primaryCta: 'Agendar reunión por WhatsApp',
  secondaryCta: 'Explorar portafolio',
  viewfinderFrames: [
    {
      code: 'EXP_01 // ESENCIA',
      label: 'Contenido orgánico que transmite emoción real',
      metric: '24 FPS · RAW',
      imageUrl: '/assets/stock/rodaje-video.jpg',
    },
    {
      code: 'EXP_02 // PRODUCTO',
      label: 'Fotografía de producto y dirección estética limpia',
      metric: 'ISO 100 · 85MM',
      imageUrl: '/assets/stock/producto-editorial.jpg',
    },
    {
      code: 'EXP_03 // LIENXOFILMS',
      label: 'Historias de boda contadas con sensibilidad',
      metric: '35MM · F/1.4',
      imageUrl: '/assets/stock/boda-lienxofilms.jpg',
    },
  ],
}

export const LAB_MANIFESTO = {
  founderName: 'Valentina Leyton',
  founderRole: 'Directora creativa y fundadora',
  founderEducation: 'Comunicadora social, Universidad del Valle',
  // Foto temporal: reemplázala luego por tu PNG sin fondo en /public/assets/
  founderPhoto: '/assets/stock/valentina-temporal.jpg',
  shortTitle: 'Esencia real. Sin poses.',
  paragraphs: [
    'No creemos en lo montado ni en lo falso. Entramos a tu marca para despejar el ruido, encontrar su esencia real y traducirla en piezas que se sienten humanas.',
    'Lienxo Lab es un laboratorio creativo —no una agencia tradicional ni un estudio rígido—. Trabajamos de cerca frente y detrás de cámara, integrando una red de aliados profesionales para cubrir todo el ecosistema cuando tu proyecto lo necesita.',
  ],
  allies: [
    {
      title: 'Pauta Digital',
      icon: 'bx-line-chart',
      detail: 'Distribución y tráfico para que el contenido llegue a la audiencia correcta.',
    },
    {
      title: 'Diseño Gráfico',
      icon: 'bx-palette',
      detail: 'Identidad visual y piezas gráficas coherentes en cada punto de contacto.',
    },
    {
      title: 'Páginas Web',
      icon: 'bx-code-alt',
      detail: 'Experiencias digitales pensadas para convertir visitas en conversaciones.',
    },
  ],
}

export const SERVICES_PACKAGES = [
  {
    id: 'video-direccion',
    tag: 'VIDEO & DIRECCIÓN',
    icon: 'bx-video-recording',
    title: 'Generación de Video & Dirección Creativa',
    description:
      'Conceptualización, guion orgánico, rodaje y edición de videos para humanizar tu marca.',
    priceRange: '$1.200.000 — $3.500.000 COP',
    priceNote: 'Paquetes mensuales o por campaña',
    deliverables: [
      'Auditoría de esencia y tono de marca',
      'Dirección creativa y guiones naturales',
      'Jornada de grabación y edición con ritmo narrativo',
      'Adaptación vertical (Reels / TikTok / LinkedIn)',
    ],
    whatsappMessage:
      'Hola Lienxo Lab, me interesa el paquete de Generación de Video y Dirección Creativa. Quisiera agendar una reunión.',
  },
  {
    id: 'fotografia',
    tag: 'FOTO PRODUCTO & CREATIVA',
    icon: 'bx-camera',
    title: 'Fotografía Creativa y de Producto',
    description:
      'Retratos de marca personal, lifestyle orgánico y fotografía de producto con carácter.',
    priceRange: '$650.000 — $1.800.000 COP',
    priceNote: 'Por sesión o paquete de catálogo',
    deliverables: [
      'Moodboard y propuesta de dirección visual',
      'Sesión presencial en locación o espacio de marca',
      'Curaduría y revelado profesional de color / B&N',
      'Entrega en alta resolución y formatos web',
    ],
    whatsappMessage:
      'Hola Lienxo Lab, quiero cotizar una sesión de Fotografía Creativa / Producto.',
  },
  {
    id: 'lienxofilms',
    tag: 'BODAS & HISTORIAS',
    icon: 'bx-film',
    title: 'Lienxofilms — Cine de Bodas',
    description:
      'Películas íntimas y atemporales que capturan cómo se sintió ese día, sin poses forzadas.',
    priceRange: '$2.800.000 — $6.500.000 COP',
    priceNote: 'Cobertura local, nacional e internacional',
    deliverables: [
      'Reunión previa para conocer la historia de la pareja',
      'Cobertura documental discreta y orgánica',
      'Film principal narrativo + teaser para compartir',
      'Audio real de votos y momentos clave',
    ],
    whatsappMessage:
      'Hola Lienxo Lab, nos encantaría conocer disponibilidad y paquetes de Lienxofilms para nuestra boda.',
  },
]

export const LIENXOFILMS_FEATURE = {
  eyebrow: 'DIVISIÓN DE BODAS · LIENXOFILMS',
  title: 'No hacemos videos de boda. Guardamos cómo se sintió.',
  description:
    'Cada pareja tiene un ritmo propio. En Lienxofilms trabajamos de manera silenciosa y cercana para capturar miradas, voces y detalles irrepetibles sin interrumpir el momento.',
  previewImage: '/assets/stock/boda-lienxofilms.jpg',
  highlights: [
    { icon: 'bx-heart', label: 'Enfoque 100% documental y emotivo' },
    { icon: 'bx-map', label: 'Disponible en tu ciudad y bodas de destino' },
    { icon: 'bx-movie-play', label: 'Colorización cinematográfica atemporal' },
  ],
  whatsappMessage:
    'Hola Lienxofilms, queremos consultar disponibilidad para nuestra boda y agendar una llamada.',
}

export const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'Todo el trabajo' },
  { id: 'video', label: 'Video & Estrategia' },
  { id: 'producto', label: 'Foto de Producto' },
  { id: 'creativa', label: 'Foto Creativa' },
  { id: 'bodas', label: 'Lienxofilms' },
]

export const PORTFOLIO_PROJECTS = [
  {
    id: 'diana-sanclemente',
    client: 'Diana Sanclemente',
    category: 'Video & Estrategia de Cuenta',
    filterGroup: 'video',
    mediaType: 'VIDEO / ESTRATEGIA',
    mediaIcon: 'bx-play-circle',
    featured: true,
    imageUrl: '/assets/stock/rodaje-video.jpg',
    summary:
      'Transformación estratégica de cuenta: pasamos de contenido genérico e intermitente a una narrativa cercana, humana y con dirección creativa clara.',
    caseStudy: {
      before: 'Cuenta sin hilo conductor ni conexión emocional con su audiencia.',
      after: 'Identidad audiovisual coherente, videos orgánicos con propósito y posicionamiento auténtico.',
    },
    platform: 'Instagram',
    icon: 'bxl-instagram',
    externalUrl: 'https://instagram.com/',
  },
  {
    id: 'odecopack',
    client: 'ODECOPACK',
    category: 'Fotografía de Producto & Video B2B',
    filterGroup: 'producto',
    mediaType: 'FOTO PRODUCTO',
    mediaIcon: 'bx-camera',
    featured: false,
    imageUrl: '/assets/stock/producto-editorial.jpg',
    summary:
      'Dirección de arte para empaques y fotografía de producto con iluminación arquitectónica, resaltando texturas, materialidad y valor empresarial.',
    platform: 'LinkedIn',
    icon: 'bxl-linkedin',
    externalUrl: 'https://linkedin.com/',
  },
  {
    id: 'aurornails',
    client: 'Aurornails',
    category: 'Fotografía Creativa & Reels de Detalle',
    filterGroup: 'producto',
    mediaType: 'FOTO PRODUCTO / REEL',
    mediaIcon: 'bx-camera',
    featured: false,
    imageUrl: '/assets/stock/producto-editorial.jpg',
    summary:
      'Macro-fotografía de detalle y piezas dinámicas que elevan la estética y el valor percibido de cada servicio y producto.',
    platform: 'Instagram',
    icon: 'bxl-instagram',
    externalUrl: 'https://instagram.com/',
  },
  {
    id: 'maria-angelica-pena',
    client: 'Dra. María Angélica Peña',
    category: 'Fotografía Creativa & Marca Personal',
    filterGroup: 'creativa',
    mediaType: 'FOTO CREATIVA',
    mediaIcon: 'bx-image',
    featured: false,
    imageUrl: '/assets/stock/retrato-creativo.jpg',
    summary:
      'Retratos espontáneos y contenido educativo cercano que humanizan la consulta odontológica y generan confianza genuina.',
    platform: 'Instagram',
    icon: 'bxl-instagram',
    externalUrl: 'https://instagram.com/',
  },
  {
    id: 'ecofem',
    client: 'Ecofem',
    category: 'Video Orgánico & Fotografía Creativa',
    filterGroup: 'creativa',
    mediaType: 'VIDEO / FOTO CREATIVA',
    mediaIcon: 'bx-video',
    featured: false,
    imageUrl: '/assets/stock/rodaje-video.jpg',
    summary:
      'Producción audiovisual y retratos naturales enfocados en transmitir propósito, cercanía y comunidad consciente.',
    platform: 'Instagram',
    icon: 'bxl-instagram',
    externalUrl: 'https://instagram.com/',
  },
  {
    id: 'lienxofilms-bodas',
    client: 'Lienxofilms (Bodas)',
    category: 'Cine Documental de Bodas',
    filterGroup: 'bodas',
    mediaType: 'CINE DE BODAS',
    mediaIcon: 'bx-film',
    featured: false,
    imageUrl: '/assets/stock/boda-lienxofilms.jpg',
    summary:
      'Películas de boda contadas desde la espontaneidad, el audio real de los votos y una estética atemporal.',
    platform: 'Instagram',
    icon: 'bxl-instagram',
    externalUrl: 'https://instagram.com/',
  },
]

export const TRUSTED_BRANDS = [
  'Diana Sanclemente',
  'Ecofem',
  'Lienxofilms',
  'Aurornails',
  'Dra. María Angélica Peña',
  'ODECOPACK',
]

export const FAQS = [
  {
    question: '¿Con qué marcas han trabajado y dónde puedo ver referencias?',
    answer:
      'Hemos colaborado con marcas personales, emprendimientos y empresas como Diana Sanclemente, Ecofem, Aurornails, la Dra. María Angélica Peña, ODECOPACK y parejas en Lienxofilms. En la sección de Portafolio arriba puedes explorar muestras por categoría y abrir sus perfiles en Instagram o LinkedIn.',
  },
  {
    question: '¿Cómo es el proceso de trabajo en Lienxo Lab?',
    answer:
      '1) Nos reunimos para entender tu marca y despejar su esencia real. 2) Diseñamos la dirección creativa o el paquete a tu medida (incluyendo aliados en pauta, diseño o web si hace falta). 3) Producimos con un enfoque orgánico y cercano, sin poses falsas. 4) Entregamos piezas listas para conectar con tu audiencia.',
  },
  {
    question: '¿Cuánto cuesta trabajar con ustedes?',
    answer:
      'Manejamos paquetes cerrados con rangos públicos claros (desde $650.000 COP en fotografía hasta $3.500.000 COP en dirección y video, o planes de Lienxofilms desde $2.800.000 COP). Si tu proyecto requiere algo distinto, adaptamos una cotización 100% a la medida.',
  },
  {
    question: '¿Trabajan solo en su ciudad o también a distancia?',
    answer:
      'Trabajamos de forma presencial en nuestra ciudad, nos desplazamos a otras ciudades o destinos (especialmente para rodajes y bodas de Lienxofilms), y también ofrecemos dirección creativa, estrategia y edición de forma 100% remota.',
  },
]
