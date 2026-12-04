import { Phone } from 'lucide-react'
import { telLink, waLink } from '../config'
import WhatsAppIcon from './WhatsAppIcon'

export default function WhatsAppButton() {
  return (
    <>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Написать в WhatsApp"
        className="fixed bottom-24 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#19D36B] text-[#06210F] shadow-xl transition hover:scale-110 md:bottom-6">
        <WhatsAppIcon size={28} />
      </a>
      <a href={telLink} aria-label="Позвонить" className="fixed bottom-6 right-5 z-30 hidden h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-glow transition hover:scale-110 md:grid md:bottom-24">
        <Phone size={26} />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-white/10 bg-navy p-3 md:hidden">
        <a href={telLink} className="btn btn-accent !py-3"><Phone size={18} />Позвонить</a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa !py-3"><WhatsAppIcon size={18} />WhatsApp</a>
      </div>
    </>
  )
}
