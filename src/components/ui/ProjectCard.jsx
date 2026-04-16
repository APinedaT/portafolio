import { motion } from 'framer-motion'
import { Server, Zap, TrendingUp, Brain, Globe, ExternalLink } from 'lucide-react'
import Tag from './Tag'
import { categoryMeta } from '../../data/projects'

const categoryIcons = {
  odoo: Server,
  fastapi: Zap,
  django: TrendingUp,
  ia: Brain,
  web: Globe,
}

export default function ProjectCard({ title, description, tags, category, link, isHighlighted }) {
  const Icon = categoryIcons[category] || Globe
  const meta = categoryMeta[category] || { label: category, color: 'text-text-secondary' }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`flex flex-col rounded-xl bg-surface border transition-colors duration-200 p-6 h-full ${
        isHighlighted
          ? 'border-accent-primary/40 shadow-[0_0_20px_rgba(88,166,255,0.07)]'
          : 'border-border-subtle hover:border-border-default'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`flex items-center gap-2 ${meta.color}`}>
          <Icon size={16} />
          <span className="text-xs font-mono uppercase tracking-wider">{meta.label}</span>
        </div>
        {isHighlighted && (
          <span className="text-xs font-mono text-accent-primary bg-accent-primary/10 px-2 py-0.5 rounded-full border border-accent-primary/20">
            Destacado
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-text-primary mb-2 leading-snug">{title}</h3>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed flex-1 mb-4">{description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      {/* CTA */}
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center gap-1.5 text-sm text-accent-primary hover:underline"
        >
          Ver proyecto <ExternalLink size={14} />
        </a>
      )}
    </motion.div>
  )
}
