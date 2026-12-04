import { pricing } from '../data/pricing'
import { waLink } from '../config'
import { Reveal, SectionTitle, TiltCard } from '../lib'

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container-x">
        <SectionTitle title="Стоимость услуг" sub="Называем цену до выезда — после уточнения задачи." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <TiltCard className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-graphite/10 bg-white p-6 shadow-card">
                  <h3 className="text-base font-semibold text-navy">{p.title}</h3>
                  <p className="mt-6 font-display text-xl font-semibold text-accent">{p.price}</p>
                  <p className="mt-2 flex-1 text-sm text-graphite/70">{p.note}</p>
                  <a href={waLink(`Здравствуйте! Хочу узнать стоимость: ${p.title} (Алматы).`)} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-6 !py-2.5">Узнать стоимость</a>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
