import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faq } from '../data/faq'
import { SectionTitle } from '../lib'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="section bg-[#191919]">
      <div className="container-x max-w-3xl">
        <SectionTitle title="Частые вопросы" />
        <div className="divide-y divide-white/10 rounded-2xl bg-card shadow-card">
          {faq.map((f, i) => (
            <div key={f.q}>
              <h3>
                <button className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-sans text-base font-semibold text-white" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  {f.q}
                  <ChevronDown className={`shrink-0 text-accent transition-transform ${open === i ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-6 pb-6 text-white/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
