import { BatteryCharging, Fuel, PlugZap, Wrench, Zap } from 'lucide-react'
import { services, type ServiceIcon } from '../data/services'
import { telLink } from '../config'
import { Phone } from 'lucide-react'
import { Reveal, SectionTitle, TiltCard } from '../lib'
import { Scene } from './Scenes'

const icons: Record<ServiceIcon, typeof Zap> = { zap: Zap, battery: BatteryCharging, ev: PlugZap, fuel: Fuel, wheel: Wrench }
const variants = ['jump', 'device', 'ev', 'fuel', 'wheel'] as const

export default function Services() {
  return (
    <section id="services" className="section bg-ink">
      <div className="container-x">
        <SectionTitle title="Наши услуги" />
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <Reveal key={s.title} delay={i * 0.06} className="h-full">
                <TiltCard className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-white/5">
                    <div className="relative aspect-[16/8] overflow-hidden bg-navy">
                      {s.image ? <img src={s.image} alt={s.alt} loading="lazy" className="h-full w-full object-cover" /> : <Scene variant={variants[i % variants.length]} className="h-full w-full" />}
                      <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-xl bg-accent text-white"><Icon size={22} /></span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl text-white">{s.title}</h3>
                      <p className="mt-2 flex-1 text-white/70">{s.text}</p>
                      <a href={telLink} className="btn btn-accent mt-6"><Phone size={16} />Позвонить сейчас</a>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
