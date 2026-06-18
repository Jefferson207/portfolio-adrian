import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { experiences } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { TechBadge } from './TechBadge'

export function Experience() {
  return (
    <section className="relative bg-[#07111f] px-4 py-20 text-white sm:px-6 lg:px-8" id="experiencia">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(34,211,238,0.1),transparent_28%),radial-gradient(circle_at_80%_45%,rgba(139,92,246,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Experiencia profesional"
          title="Una trayectoria construyendo software para entornos empresariales reales."
          description="Línea temporal vertical con foco en impacto, stack y responsabilidades técnicas clave."
        />

        <div className="relative mt-10">
          <div className="absolute bottom-8 left-3 top-3 w-px bg-gradient-to-b from-cyan-300 via-violet-300/70 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.5)] md:left-6" />

          <div className="space-y-6">
            {experiences.map((experience, index) => (
              <motion.article
                className="relative pl-10 md:pl-16"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.05, duration: 0.55, ease: 'easeOut' }}
                key={`${experience.company}-${experience.period}`}
              >
                <span className="absolute left-[7px] top-6 size-3.5 rounded-full border-[3px] border-[#07111f] bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.85)] md:left-[19px]" />

                <div className="rounded-3xl border border-white/10 bg-white/[0.065] p-5 shadow-xl shadow-black/20 backdrop-blur-xl transition hover:border-cyan-300/35 hover:bg-white/[0.085] sm:p-6">
                  <p className="mb-4 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-cyan-300 sm:text-xs">
                    {experience.period}
                  </p>

                  <div className="grid gap-3 border-b border-white/10 pb-4 md:grid-cols-[1fr_auto] md:items-start">
                    <div>
                      <h3 className="text-2xl font-black tracking-tight text-white">{experience.company}</h3>
                      <p className="mt-1 text-base font-semibold text-slate-300">{experience.role}</p>
                    </div>
                    <div className="rounded-xl border border-violet-300/25 bg-violet-300/10 px-3 py-2 text-left md:text-right">
                      <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-violet-200">
                        Proyecto
                      </span>
                      <strong className="mt-1 block text-xs text-white sm:text-sm">{experience.project}</strong>
                    </div>
                  </div>

                  <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">{experience.summary}</p>

                  <ul className="mt-4 grid gap-2">
                    {experience.achievements.slice(0, 3).map((achievement) => (
                      <li className="flex gap-2.5 text-sm leading-5 text-slate-300" key={achievement}>
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {experience.technologies.map((tech) => (
                      <TechBadge size="sm" key={tech}>
                        {tech}
                      </TechBadge>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
