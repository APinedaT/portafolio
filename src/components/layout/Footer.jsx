export default function Footer() {
  return (
    <footer className="border-t border-border-subtle py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-text-muted text-sm">
        <span>Andres Pineda © {new Date().getFullYear()}</span>
        <span className="font-mono text-xs">Hecho con React + Vite</span>
      </div>
    </footer>
  )
}
