import { motion } from 'framer-motion'
import { BatteryCharging, Fuel, PackageCheck, Phone, PlugZap, Wrench } from 'lucide-react'
import { CONFIG, telLink, waLink } from '../config'
import { services, type ServiceIcon } from '../data/services'
import { Scene } from './Scenes'
import { TiltCard } from '../lib'
import WhatsAppIcon from './WhatsAppIcon'

const icons: Record<ServiceIcon, typeof Fuel> = { zap: BatteryCharging, battery: PackageCheck, ev: PlugZap, fuel: Fuel, wheel: Wrench }
const ticker = ['Работаем круглосуточно', 'Алматы и область', 'Выезд специалиста по заявке']

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {CONFIG.heroImage
          ? <img src={CONFIG.heroImage} alt="" className="h-full w-full object-cover opacity-70" />
          : <Scene variant="hood" className="h-full w-full opacity-70" preserveAspectRatio="xMidYMid meet" />}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink/80" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-[130px]" />
      <div className="container-x relative z-10 pb-16 pt-32 sm:pt-36 lg:pb-20">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1 className="hero-title text-[clamp(1.9rem,7.2vw,3.9rem)]">
            Прикурить авто <span className="text-accent">24/7</span><br />
            в Алматы<br />
            <span className="inline-block text-[0.65em] leading-tight text-accent">Прибытие — 10 мин.</span>
          </h1>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" style={{ perspective: 1200 }}>
            {services.map((s, i) => {
              const Icon = icons[s.icon]
              return (
                <motion.li key={s.title} initial={{ opacity: 0, rotateX: -70, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease: 'easeOut' }} style={{ transformOrigin: 'top' }}>
                  <TiltCard>
                    <a href="#services" className="animate-floaty block h-full rounded-2xl border border-white/15 bg-card/90 p-4 text-center shadow-card backdrop-blur-md transition hover:border-accent/60 sm:p-5"
                      style={{ animationDelay: `${i * 0.7}s` }}>
                      <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent" style={{ transform: 'translateZ(30px)' }}><Icon size={26} /></span>
                      <span className="mt-3 block text-sm font-bold leading-snug sm:text-base">{s.short}</span>
                    </a>
                  </TiltCard>
                </motion.li>
              )
            })}
          </ul>

          <p className="mt-8 max-w-xl text-base text-white/75 sm:text-lg">
            Оперативная помощь при разряженном аккумуляторе. Выезд специалиста по Алматы круглосуточно.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={telLink} className="btn btn-accent !px-8 !py-4 text-base"><Phone size={20} />Позвонить сейчас</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-8 !py-4 text-base"><WhatsAppIcon size={20} />Написать в WhatsApp</a>
          </div>
          <p className="mt-3 text-sm text-white/50">{CONFIG.phoneDisplay}</p>
        </motion.div>
      </div>

      <div className="overflow-hidden border-y border-white/10 bg-[#101010] py-4" aria-hidden="true">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-sm font-extrabold uppercase tracking-wide text-emerald-400">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => <span key={i} className="flex gap-10">{t}<span className="text-white/30">•</span></span>)}
        </div>
      </div>
    </section>
  )
}
