import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-4 py-8 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
      <p>
        {profile.name} · {new Date().getFullYear()} · Full Stack Developer
      </p>
    </footer>
  )
}
