import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionTitle from '../ui/SectionTitle'
import SkillBadge from '../ui/SkillBadge'
import { skillGroups } from '../../data/skills'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-24 px-6 bg-surface/40">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionTitle
          title="Habilidades"
          subtitle="Tecnologías y herramientas que uso en el día a día"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillGroups.map(({ category, skills }) => (
            <motion.div key={category} variants={itemVariants}>
              <h3 className="text-xs font-mono uppercase tracking-widest text-accent-primary mb-3">
                {category}
              </h3>
              <div className="space-y-2">
                {skills.map(({ name, level }) => (
                  <SkillBadge key={name} name={name} level={level} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Legend */}
        <div className="mt-10 flex items-center gap-6 text-xs text-text-muted font-mono">
          <span>Nivel:</span>
          {[
            { dots: 1, label: 'Básico' },
            { dots: 2, label: 'Intermedio' },
            { dots: 3, label: 'Avanzado' },
          ].map(({ dots, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              {[1, 2, 3].map((d) => (
                <div
                  key={d}
                  className={`w-1.5 h-1.5 rounded-full ${d <= dots ? 'bg-accent-primary' : 'bg-border-default'}`}
                />
              ))}
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
