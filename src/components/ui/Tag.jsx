export default function Tag({ label }) {
  return (
    <span className="inline-block font-mono text-xs px-2 py-0.5 rounded bg-elevated text-accent-primary border border-border-subtle">
      {label}
    </span>
  )
}
