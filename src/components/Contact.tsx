import { motion } from 'framer-motion'
import { ArrowUpRight, Send } from 'lucide-react'
import { contactLinks, profile } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section className="relative bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8" id="contacto">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.16),transparent_34%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-8 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:rounded-[2rem] sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:p-10">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Conversemos sobre oportunidades Full Stack, Cloud o IA."
            description="Disponible para equipos que necesiten construir productos web, APIs, microservicios, arquitecturas AWS e integraciones inteligentes."
          />
          <a
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3.5 font-black text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-100 sm:px-6 sm:py-4"
            href={`mailto:${profile.email}`}
          >
            <Send className="size-5" />
            Escribir correo
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {contactLinks.map((link, index) => (
            <motion.a
              className="group rounded-3xl border border-white/10 bg-slate-950/70 p-5 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-slate-900"
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              key={link.label}
            >
              <div className="mb-5 flex items-center justify-between">
                <link.icon className="size-6 text-cyan-300" />
                <ArrowUpRight className="size-5 text-slate-500 transition group-hover:text-white" />
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">{link.label}</p>
              <p className="mt-2 break-words text-lg font-black text-white">{link.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
