import { motion } from 'framer-motion'
import { Code2, ExternalLink, Layers3 } from 'lucide-react'
import { profile, projects } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { TechBadge } from './TechBadge'

export function Projects() {
  return (
    <section className="relative bg-white px-4 py-20 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-6 sm:py-24 lg:px-8" id="proyectos">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,250,252,0)_0%,rgba(34,211,238,0.08)_50%,rgba(248,250,252,0)_100%)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0)_0%,rgba(34,211,238,0.07)_50%,rgba(15,23,42,0)_100%)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Proyectos destacados"
          title="Soluciones Full Stack, APIs e integraciones con criterio de arquitectura."
          description="Cada proyecto muestra el tipo de problema resuelto, el stack utilizado y la forma de arquitectura aplicada."
          align="center"
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              className="flex flex-col justify-between rounded-[1.5rem] border border-slate-200 bg-white/85 p-5 shadow-xl shadow-slate-900/10 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-500/40 sm:rounded-[2rem] sm:p-6 xl:min-h-[380px] dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20 dark:hover:border-cyan-300/40"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.04, duration: 0.5 }}
              key={project.name}
            >
              <div>
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-700 dark:bg-cyan-300/10 dark:text-cyan-200">
                  <Layers3 className="size-6" />
                </div>
                <h3 className="text-xl font-black text-slate-950 dark:text-white sm:text-2xl">{project.name}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
                <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/60">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-violet-700 dark:text-violet-200">Arquitectura</p>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{project.architecture}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <TechBadge key={tech}>{tech}</TechBadge>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Code2 className="size-4" />
                  GitHub
                </a>
                <a
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-cyan-700 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
                  href="#contacto"
                >
                  <ExternalLink className="size-4" />
                  Demo
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
