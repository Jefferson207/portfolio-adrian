import { motion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, CheckCircle2, Download, MapPin, MessageCircle } from 'lucide-react'
import { coreStack, heroStats, profile } from '../data/portfolio'
import { TechBadge } from './TechBadge'

export function Hero() {
  return (
    <section className="relative min-h-screen bg-slate-950 px-4 pt-40 text-white sm:px-6 sm:pt-36 lg:px-8 lg:pt-32" id="inicio">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.24),transparent_34%),radial-gradient(circle_at_80%_10%,rgba(167,139,250,0.22),transparent_28%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]" />
      <div className="absolute inset-x-0 top-28 -z-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-20">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3.5 py-2 text-xs font-semibold text-emerald-100 sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_24px_rgba(110,231,183,0.9)]" />
            Disponible para posiciones Full Stack
          </div>

          <p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-cyan-200 sm:text-sm sm:tracking-[0.3em]">
            <MapPin className="size-4" />
            {profile.location} · Remoto / Híbrido
          </p>
          <h1 className="max-w-5xl text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-4 bg-gradient-to-r from-cyan-200 via-white to-violet-200 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl lg:text-3xl">
            {profile.role}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:text-xl">
            Desarrollador Full Stack con más de 4 años construyendo plataformas web, APIs,
            microservicios y arquitecturas cloud. Especializado en Java, Spring Boot, React,
            Node.js, AWS e integración de soluciones con Inteligencia Artificial Generativa.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 font-bold text-slate-950 shadow-2xl shadow-cyan-950/40 transition hover:-translate-y-0.5 hover:bg-cyan-100 sm:px-6 sm:py-4"
              href="/cv-adrian-perales.pdf"
              download
            >
              <Download className="size-5" />
              Descargar CV
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15 sm:px-6 sm:py-4"
              href="#proyectos"
            >
              Ver proyectos
              <ArrowRight className="size-5" />
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-cyan-300/30 bg-cyan-300/10 px-5 py-3.5 font-bold text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-300/15 sm:px-6 sm:py-4"
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-5" />
              Contactar
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {coreStack.map((tech) => (
              <TechBadge featured key={tech}>
                {tech}
              </TechBadge>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.7 }}
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-300/20 via-violet-400/10 to-emerald-300/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-3 shadow-2xl shadow-black/30 backdrop-blur-xl sm:rounded-[2rem] sm:p-4">
            <div className="grid gap-4 md:grid-cols-[0.92fr_1.08fr]">
              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900">
                <img className="h-full min-h-[280px] w-full object-cover sm:min-h-[320px] lg:min-h-[360px]" src={profile.avatar} alt={profile.name} />
              </div>
              <div className="grid gap-4">
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="grid size-11 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                      <BriefcaseBusiness className="size-5" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Senior-ready profile</p>
                      <p className="text-sm text-slate-400">Backend · Cloud · IA</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {heroStats.map((stat) => (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4" key={stat.label}>
                        <strong className="block text-xl font-black text-white">{stat.value}</strong>
                        <span className="mt-1 block text-xs font-medium leading-5 text-slate-400">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-5">
                  <p className="mb-3 flex items-center gap-2 font-bold text-emerald-100">
                    <CheckCircle2 className="size-5" />
                    Foco actual
                  </p>
                  <p className="text-sm leading-6 text-emerald-50/85">
                    Java + Spring Boot, React, Node.js, AWS Serverless y automatización con APIs
                    basadas en IA.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
