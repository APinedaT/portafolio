import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Background gradient orb */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(88,166,255,0.06) 0%, transparent 70%)',
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full text-center"
      >
        {/* Badge */}
        {/* <motion.div variants={item} className="mb-6 inline-flex">
          <span className="font-mono text-xs text-accent-primary bg-accent-primary/10 border border-accent-primary/20 px-3 py-1 rounded-full">
            Disponible para proyectos
          </span>
        </motion.div> */}

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-bold tracking-tight text-text-primary mb-4"
        >
          Andres{' '}
          <span className="text-accent-primary">Pineda</span>
        </motion.h1>

        {/* Title */}
        <motion.h2
          variants={item}
          className="text-xl md:text-2xl font-medium text-text-secondary mb-6"
        >
          Desarrollador Full Stack | Odoo
        </motion.h2>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Desarrollador Full Stack con enfoque en procesos empresariales con{' '}
          <span className="text-text-primary font-medium">Python</span>,{' '}
          <span className="text-text-primary font-medium">Odoo</span>,{' '}
          <span className="text-text-primary font-medium">FastAPI</span> y{' '}
          <span className="text-text-primary font-medium">Django</span>.
          Integraciones con DIAN, Meta API y despliegues en producción.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-accent-primary text-base font-medium text-white rounded-lg hover:bg-accent-primary/90 transition-colors w-full sm:w-auto text-center"
            style={{ color: '#0d1117' }}
          >
            Ver Proyectos
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-border-default text-text-primary text-base font-medium rounded-lg hover:border-accent-primary hover:text-accent-primary transition-colors w-full sm:w-auto text-center"
          >
            Contactar
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
      >
        <span className="text-xs font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
