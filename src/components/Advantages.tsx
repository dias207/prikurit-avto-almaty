import { Clock, MapPin, MessageSquare, ShieldCheck, Tag, Wrench } from 'lucide-react'
import { advantages } from '../data/advantages'
import { Reveal, SectionTitle } from '../lib'

const icons = { clock: Clock, map: MapPin, tool: Wrench, shield: ShieldCheck, tag: Tag, msg: MessageSquare }

export default function Advantages() {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <SectionTitle title="Почему выбирают нас?" />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((a, i) => {
            const Icon = icons[a.icon]
            return (
              <Reveal key={a.title} delay={i * 0.05}>
                <div className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-accent"><Icon size={22} /></span>
                  <div><h3 className="text-base font-semibold text-navy">{a.title}</h3><p className="mt-1.5 text-graphite/75">{a.text}</p></div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
