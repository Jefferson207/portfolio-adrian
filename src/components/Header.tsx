import { useEffect, useState } from 'react'
import { Download, Moon, Sparkles, Sun } from 'lucide-react'
import { navItems } from '../data/portfolio'

export function Header() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') {
      return true
    }

    const savedTheme = window.localStorage.getItem('theme')

    if (savedTheme) {
      return savedTheme === 'dark'
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 pt-4 sm:px-6 lg:px-8 lg:py-4">
        <a className="flex items-center gap-3 text-slate-950 dark:text-white" href="#inicio" aria-label="Ir al inicio">
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-400 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20">
            JP
          </span>
          <span className="hidden text-sm font-semibold leading-tight sm:block">
            Jefferson Adrian
            <small className="block font-medium text-slate-500 dark:text-slate-400">Full Stack Developer</small>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-950/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-cyan-300 hover:text-slate-950 dark:border-white/10 dark:bg-white/10 dark:text-cyan-100 dark:hover:border-cyan-300/50 dark:hover:bg-white/15"
            type="button"
            onClick={() => setIsDark((current) => !current)}
            aria-label={isDark ? 'Activar modo día' : 'Activar modo noche'}
            title={isDark ? 'Modo día' : 'Modo noche'}
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <a
            className="hidden items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-700 transition hover:border-cyan-500/50 hover:bg-cyan-500/15 sm:inline-flex dark:border-cyan-300/30 dark:bg-cyan-300/10 dark:text-cyan-100 dark:hover:border-cyan-200/70 dark:hover:bg-cyan-300/15"
            href="/cv-adrian-perales.pdf"
            download
          >
            <Download className="size-4" />
            CV
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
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
            className="shrink-0 rounded-full border border-slate-200 bg-slate-950/[0.03] px-3 py-2 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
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
