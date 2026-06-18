import { Download, Sparkles } from 'lucide-react'
import { navItems } from '../data/portfolio'

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 pt-4 sm:px-6 lg:px-8 lg:py-4">
        <a className="flex items-center gap-3 text-white" href="#inicio" aria-label="Ir al inicio">
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-400 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20">
            JP
          </span>
          <span className="hidden text-sm font-semibold leading-tight sm:block">
            Jefferson Adrian
            <small className="block font-medium text-slate-400">Full Stack Developer</small>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            className="hidden items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/15 sm:inline-flex"
            href="/cv-adrian-perales.pdf"
            download
          >
            <Download className="size-4" />
            CV
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
            href="#contacto"
          >
            <Sparkles className="size-4" />
            Contactar
          </a>
        </div>
      </div>
      <nav
        className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-3 pt-2 sm:px-6 lg:hidden"
        aria-label="Navegación móvil"
      >
        {navItems.map((item) => (
          <a
            className="shrink-0 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-300"
            href={item.href}
            key={item.href}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
