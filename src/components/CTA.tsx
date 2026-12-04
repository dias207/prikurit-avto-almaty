import { Phone } from 'lucide-react'
import { telLink, waLink } from '../config'
import { Reveal } from '../lib'
import WhatsAppIcon from './WhatsAppIcon'

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-accent/25 blur-[110px]" />
      <Reveal className="container-x relative text-center">
        <h2 className="hero-title mx-auto max-w-3xl text-[clamp(1.6rem,5.5vw,3rem)]">Звоните — поможем запустить ваш автомобиль!</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">Сообщите адрес и марку автомобиля. Наш специалист уточнит проблему и согласует выезд.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={telLink} className="btn btn-accent"><Phone size={18} />Позвонить</a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><WhatsAppIcon size={18} />WhatsApp</a>
        </div>
      </Reveal>
    </section>
  )
}
