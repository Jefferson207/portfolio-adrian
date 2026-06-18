import { motion } from 'framer-motion'
import { educationItems } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section className="bg-slate-50 px-4 py-20 text-slate-950 dark:bg-[#07111f] dark:text-white sm:px-6 sm:py-24 lg:px-8" id="educacion">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Educación y certificaciones"
          title="Formación técnica, dirección de TI y agilidad profesional."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {educationItems.map((item, index) => (
            <motion.article
              className="rounded-[1.5rem] border border-slate-200 bg-white/85 p-5 shadow-xl shadow-slate-900/10 backdrop-blur-xl sm:rounded-[2rem] sm:p-6 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              key={item.title}
            >
              <item.icon className="mb-6 size-8 text-cyan-700 dark:text-cyan-300" />
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-violet-700 dark:text-violet-200">{item.period}</p>
              <h3 className="text-xl font-black text-slate-950 dark:text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.institution}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
