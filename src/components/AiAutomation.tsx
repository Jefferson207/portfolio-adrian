import { motion } from 'framer-motion'
import { aiCapabilities } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function AiAutomation() {
  return (
    <section className="bg-[#07111f] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8" id="ia">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Inteligencia Artificial y automatización"
          title="Integración de IA para acelerar desarrollo, documentación y procesos."
          description="La IA no aparece como tendencia decorativa: se aplica para construir asistentes, automatizar flujos, consumir APIs inteligentes y mejorar productividad técnica."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {aiCapabilities.map((capability, index) => (
            <motion.article
              className="rounded-[1.5rem] border border-cyan-300/15 bg-gradient-to-b from-cyan-300/10 to-white/[0.04] p-5 shadow-xl shadow-cyan-950/10 backdrop-blur-xl sm:rounded-[2rem] sm:p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              key={capability.title}
            >
              <capability.icon className="mb-6 size-8 text-cyan-200" />
              <h3 className="text-xl font-black text-white">{capability.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{capability.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
