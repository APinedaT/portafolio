export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-4 mb-4">
        <div className="h-px w-8 bg-accent-primary" />
        <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">
          {title}
        </span>
        <div className="h-px flex-1 bg-border-subtle" />
      </div>
      <h2 className="text-3xl font-bold text-text-primary">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-text-secondary text-base">{subtitle}</p>
      )}
    </div>
  )
}
