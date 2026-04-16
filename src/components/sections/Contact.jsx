import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Link2, GitFork } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'apineda099@gmail.com',
    href: 'mailto:apineda099@gmail.com',
    description: 'Enviar correo',
  },
  {
    icon: Link2,
    label: 'LinkedIn',
    value: 'Andres Felipe Pineda',
    href: 'https://www.linkedin.com/in/andres-felipe-pineda-8404a096/',
    description: 'Ver perfil',
  },
  {
    icon: GitFork,
    label: 'GitHub',
    value: 'apinedat',
    href: 'https://github.com/apinedat',
    description: 'Ver código',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-24 px-6 bg-surface/40">
      <div className="max-w-4xl mx-auto text-center" ref={ref}>
        <SectionTitle title="Contacto" />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-text-secondary text-lg mb-12 max-w-xl mx-auto"
        >
          ¿Tienes un proyecto en mente? Estoy disponible para proyectos freelance e
          implementaciones de Odoo. Hablemos.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-3 gap-5"
        >
          {contacts.map(({ icon: Icon, label, value, href, description }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center gap-3 p-6 rounded-xl bg-surface border border-border-subtle hover:border-accent-primary/50 hover:shadow-[0_0_20px_rgba(88,166,255,0.07)] transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center group-hover:bg-accent-primary/15 transition-colors">
                <Icon size={22} className="text-accent-primary" />
              </div>
              <div>
                <p className="text-xs font-mono text-text-muted uppercase tracking-wider mb-1">
                  {label}
                </p>
                <p className="text-sm font-medium text-text-primary">{value}</p>
                <p className="text-xs text-accent-primary mt-1">{description} →</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
