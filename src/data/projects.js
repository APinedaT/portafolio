export const projects = [
  {
    id: 1,
    title: 'Odoo para Ferreterías',
    description:
      'Implementación completa de Odoo ERP para ferreterías: facturación electrónica DIAN, punto de venta, ecommerce, compras e inventario. Desplegado en Ubuntu Server con Nginx y PostgreSQL.',
    tags: ['Odoo', 'Python', 'Ubuntu Server', 'Nginx', 'DIAN', 'PostgreSQL'],
    category: 'odoo',
    link: null,
    isHighlighted: true,
  },
  {
    id: 2,
    title: 'Integración Meta Leads → Odoo CRM',
    description:
      'Webhook que captura leads de campañas de Facebook e Instagram mediante la Meta API y los crea automáticamente en el CRM de Odoo, eliminando la gestión manual.',
    tags: ['Python', 'Odoo', 'Meta API', 'Webhooks', 'FastAPI'],
    category: 'odoo',
    link: null,
    isHighlighted: false,
  },
  {
    id: 3,
    title: 'Notificaciones SLA de Soporte',
    description:
      'Sistema de alertas que notifica a ingenieros cuando se crean tickets de soporte y cuando están próximos a violar los acuerdos de nivel de servicio (SLA) en Odoo Helpdesk.',
    tags: ['Python', 'Odoo', 'Automatización', 'Notificaciones'],
    category: 'odoo',
    link: null,
    isHighlighted: false,
  },
  {
    id: 4,
    title: 'Nómina Electrónica DIAN',
    description:
      'Módulo Odoo de recursos humanos para el envío de reportes de nómina electrónica a la DIAN, cumpliendo la normativa colombiana de seguridad social y tributación.',
    tags: ['Python', 'Odoo', 'DIAN', 'XML', 'Colombia', 'RRHH'],
    category: 'odoo',
    link: null,
    isHighlighted: true,
  },
  {
    id: 5,
    title: 'Módulos de Clínica',
    description:
      'Módulos personalizados de Odoo para gestión clínica: historias clínicas, agendamiento de citas, gestión de pacientes y reportes médicos con QWeb.',
    tags: ['Python', 'Odoo', 'XML', 'QWeb', 'Salud'],
    category: 'odoo',
    link: null,
    isHighlighted: false,
  },
  {
    id: 6,
    title: 'ChessPredator.com',
    description:
      'Sitio web de ajedrez competitivo creado desde cero. Plataforma dedicada al análisis y seguimiento del rendimiento en ajedrez.',
    tags: ['Web', 'JavaScript', 'HTML', 'CSS'],
    category: 'web',
    link: 'https://chesspredator.com',
    isHighlighted: false,
  },
  {
    id: 7,
    title: 'API de Facturación Electrónica',
    description:
      'API REST construida con FastAPI para el envío de facturas electrónicas a la DIAN. Maneja autenticación, generación de XML, firma digital y envío al servicio del gobierno colombiano.',
    tags: ['FastAPI', 'Python', 'DIAN', 'REST API', 'XML', 'Firma Digital'],
    category: 'fastapi',
    link: null,
    isHighlighted: true,
  },
  {
    id: 8,
    title: 'IA – Predicción de Edad y Género',
    description:
      'Modelo de visión artificial que predice edad y género de personas en tiempo real para análisis estadístico en centros comerciales. Proyecto de grado universitario.',
    tags: ['Python', 'OpenCV', 'TensorFlow', 'Keras', 'Computer Vision', 'ML'],
    category: 'ia',
    link: null,
    isHighlighted: true,
  },
  {
    id: 9,
    title: 'Portal de Portafolio de Inversiones',
    description:
      'Aplicación web en Django conectada a Odoo mediante XML-RPC para extraer y visualizar la información del portafolio de inversiones de clientes de forma segura.',
    tags: ['Django', 'Python', 'Odoo', 'XML-RPC', 'Bootstrap'],
    category: 'django',
    link: null,
    isHighlighted: false,
  },
]

export const categoryMeta = {
  odoo: { label: 'Odoo ERP', color: 'text-accent-secondary' },
  fastapi: { label: 'FastAPI', color: 'text-accent-primary' },
  django: { label: 'Django', color: 'text-green-400' },
  ia: { label: 'Inteligencia Artificial', color: 'text-purple-400' },
  web: { label: 'Web', color: 'text-yellow-400' },
}
