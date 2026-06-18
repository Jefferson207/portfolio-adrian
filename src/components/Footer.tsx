import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500 dark:border-white/10 dark:bg-slate-950 dark:text-slate-400 sm:px-6 lg:px-8">
      <p>
        {profile.name} · {new Date().getFullYear()} · Full Stack Developer
      </p>
    </footer>
  )
}
