import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { TechBadge } from './TechBadge'

export function Skills() {
  return (
    <section className="relative bg-slate-50 px-4 py-20 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-6 sm:py-24 lg:px-8" id="stack">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(34,211,238,0.1),transparent_28%),radial-gradient(circle_at_85%_30%,rgba(16,185,129,0.08),transparent_24%)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Stack tecnológico"
          title="Tecnologías listas para frontend, backend, cloud, DevOps e IA."
          description="El stack está organizado por capacidades reales de entrega: construir, integrar, desplegar, observar y automatizar."
          align="center"
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <motion.article
              className="group rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-xl shadow-slate-900/10 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-white sm:p-6 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/10 dark:hover:border-cyan-300/40 dark:hover:bg-white/[0.08]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.04, duration: 0.5 }}
              key={group.title}
            >
              <group.icon className="mb-5 size-7 text-cyan-700 transition group-hover:text-slate-950 dark:text-cyan-300 dark:group-hover:text-white" />
              <h3 className="mb-5 text-xl font-bold text-slate-950 dark:text-white">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechBadge key={item}>{item}</TechBadge>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
