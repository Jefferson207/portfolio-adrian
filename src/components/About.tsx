import { motion } from 'framer-motion'
import { BrainCircuit, CloudCog, Code2, ServerCog } from 'lucide-react'

const capabilities = [
  {
    title: 'Backend Java',
    description: 'Spring Boot, APIs REST, Microservicios.',
    icon: ServerCog,
    gradient: 'from-cyan-300/20 to-blue-500/10',
  },
  {
    title: 'Frontend Moderno',
    description: 'React, TypeScript, Next.js.',
    icon: Code2,
    gradient: 'from-violet-300/20 to-fuchsia-500/10',
  },
  {
    title: 'Cloud AWS',
    description: 'Lambda, Step Functions, SQS, SNS, DynamoDB.',
    icon: CloudCog,
    gradient: 'from-emerald-300/20 to-cyan-500/10',
  },
  {
    title: 'IA y Automatización',
    description: 'ChatGPT, Copilot, APIs IA y automatización.',
    icon: BrainCircuit,
    gradient: 'from-amber-300/20 to-violet-500/10',
  },
]

export function About() {
  return (
    <section className="relative bg-white px-4 py-20 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-6 sm:py-24 lg:px-8 lg:py-28" id="sobre-mi">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.1),transparent_28%),radial-gradient(circle_at_85%_45%,rgba(139,92,246,0.08),transparent_26%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-700 dark:text-cyan-300 sm:text-sm sm:tracking-[0.28em]">
            Sobre mí
          </p>
          <h2 className="max-w-3xl text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-6xl">
            Construyo soluciones escalables para banca, seguros, retail y cloud.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
            Transformo necesidades de negocio en plataformas web, APIs y arquitecturas cloud con
            foco en rendimiento, mantenibilidad y automatización inteligente.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {capabilities.map((item, index) => (
            <motion.article
              className={`group rounded-[2rem] border border-slate-200 bg-gradient-to-br ${item.gradient} p-[1px] shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:shadow-black/20`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              key={item.title}
            >
              <div className="h-full rounded-[calc(2rem-1px)] bg-white/85 p-5 backdrop-blur-xl transition group-hover:bg-white sm:p-6 dark:bg-slate-950/78 dark:group-hover:bg-slate-900/80">
                <div className="mb-6 grid size-12 place-items-center rounded-2xl border border-slate-200 bg-white text-cyan-700 dark:border-white/10 dark:bg-white/10 dark:text-cyan-200">
                  <item.icon className="size-6" />
                </div>
                <h3 className="text-xl font-black text-slate-950 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
