import { motion } from 'framer-motion'
import { SectionTitle } from '../lib'

const steps = ['Оператор принимает заявку.', 'Специалист выезжает к вам.', 'Решаем проблему на месте.']

export default function HowItWorks() {
  return (
    <section id="how" className="section bg-ink">
      <div className="container-x">
        <SectionTitle title="Как мы работаем" />
        <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          <div className="absolute left-6 top-6 hidden h-0.5 w-[calc(100%-3rem)] bg-white/10 md:block" />
          <motion.div className="absolute left-6 top-6 hidden h-0.5 w-[calc(100%-3rem)] origin-left bg-accent md:block"
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, ease: 'easeOut' }} />
          <div className="absolute bottom-6 left-6 top-6 w-0.5 bg-accent/40 md:hidden" />
          {steps.map((s, i) => (
            <motion.div key={s} className="relative flex gap-5 md:block" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.25 * i, duration: 0.5 }}>
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent font-display text-base font-black italic text-white shadow-glow">0{i + 1}</span>
              <p className="pt-2.5 text-lg font-semibold text-white md:mt-6 md:pt-0">{s}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
