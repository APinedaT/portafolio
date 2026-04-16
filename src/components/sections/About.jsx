import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { User } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'

const stats = [
  { label: 'Especialidad', value: 'Odoo ERP', sub: 'v10 a v19 en producción' },
  { label: 'APIs', value: 'REST & SOAP', sub: 'DIAN · Meta · terceros' },
  { label: 'Formación', value: 'Ing. Electrónico', sub: 'Univ. El Bosque' },
  { label: 'Idiomas', value: 'ES · EN', sub: 'Nativo · Intermedio' },
]

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionTitle
          title="Sobre mí"
          subtitle="Ingeniero Electrónico con amplia experiencia en soluciones ERP y automatización empresarial"
        />

        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-12 items-start"
        >
          {/* Bio + photo */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Profile photo placeholder */}
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-full bg-surface border-2 border-border-subtle flex items-center justify-center overflow-hidden flex-shrink-0">
                <img
                  src="/portafolio/profile.jpg"
                  alt="Andres Pineda"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                <div
                  className="w-full h-full items-center justify-center text-text-muted"
                  style={{ display: 'none' }}
                >
                  <User size={32} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-text-primary">Andres Pineda</h3>
                <p className="text-text-secondary text-sm">Colombia 🇨🇴</p>
              </div>
            </div>

            <p className="text-text-secondary leading-relaxed">
              Ingeniero Electrónico con amplia experiencia en el diseño, implementación y soporte de
              soluciones ERP basadas en{' '}
              <span className="text-text-primary font-medium">Odoo</span>. Especializado en
              desarrollo backend con{' '}
              <span className="text-text-primary font-medium">Python</span>, modelado de bases de
              datos <span className="text-text-primary font-medium">PostgreSQL</span>, integraciones
              API (REST y SOAP) y automatización de procesos empresariales en las áreas contable,
              comercial y operativa.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Experiencia en administración de{' '}
              <span className="text-text-primary font-medium">servidores Linux</span>, configuración
              de <span className="text-text-primary font-medium">Nginx</span>, prácticas DevOps e
              integraciones con sistemas de facturación electrónica de la{' '}
              <span className="text-text-primary font-medium">DIAN</span>. Profesional analítico,
              orientado a resultados, con mentalidad colaborativa y sólidas capacidades de
              documentación y soporte al usuario final.
            </p>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map(({ label, value, sub }) => (
              <motion.div
                key={label}
                variants={itemVariants}
                className="p-5 rounded-xl bg-surface border border-border-subtle hover:border-border-default transition-colors"
              >
                <p className="text-xs font-mono text-text-muted uppercase tracking-wider mb-1">
                  {label}
                </p>
                <p className="text-lg font-bold text-accent-primary">{value}</p>
                <p className="text-xs text-text-secondary mt-0.5">{sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
