import { levelLabel } from '../../data/skills'

export default function SkillBadge({ name, level }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-surface border border-border-subtle hover:border-border-default transition-colors group">
      <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">
        {name}
      </span>
      <div className="flex items-center gap-1.5">
        {[1, 2, 3].map((dot) => (
          <div
            key={dot}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              dot <= level ? 'bg-accent-primary' : 'bg-border-default'
            }`}
          />
        ))}
        <span className="ml-2 text-xs text-text-muted font-mono hidden sm:inline">
          {levelLabel[level]}
        </span>
      </div>
    </div>
  )
}
