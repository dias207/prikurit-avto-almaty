import { useState } from 'react'
import { Zap, X } from 'lucide-react'
import { CONFIG, nav, telLink, waLink } from '../config'

export default function Footer() {
  const [policy, setPolicy] = useState(false)
  return (
    <footer className="bg-navy pb-24 pt-14 text-white/75 md:pb-10">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 text-white"><span className="grid h-10 w-10 place-items-center rounded-xl bg-accent"><Zap size={20} fill="currentColor" /></span><span className="font-display text-sm font-semibold">{CONFIG.brand}</span></div>
          <p className="mt-4 max-w-xs text-sm">Выездная помощь при разряженном аккумуляторе в Алматы и области. Работаем круглосуточно.</p>
        </div>
        <nav aria-label="Навигация в подвале" className="grid gap-2 text-sm">
          {nav.map(n => <a key={n.id} href={`#${n.id}`} className="hover:text-white">{n.label}</a>)}
        </nav>
        <div className="grid gap-2 text-sm">
          <a href={telLink} className="hover:text-white">{CONFIG.phoneDisplay}</a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
          <span>{CONFIG.region} · работаем 24/7</span>
          <button onClick={() => setPolicy(true)} className="text-left underline hover:text-white">Политика конфиденциальности</button>
        </div>
      </div>
      <p className="container-x mt-10 border-t border-white/10 pt-6 text-xs">© {CONFIG.year} {CONFIG.brand}. Все права защищены.</p>
      {policy && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-5" role="dialog" aria-modal="true" aria-label="Политика конфиденциальности" onClick={() => setPolicy(false)}>
          <div className="relative max-h-[80vh] max-w-lg overflow-auto rounded-2xl bg-white p-7 text-graphite" onClick={e => e.stopPropagation()}>
            <button className="absolute right-4 top-4" onClick={() => setPolicy(false)} aria-label="Закрыть"><X /></button>
            <h3 className="font-display text-lg font-semibold text-navy">Политика конфиденциальности</h3>
            <p className="mt-4 text-sm">Сайт не хранит ваши данные. Данные из формы (имя, телефон, автомобиль, адрес, описание) используются только для формирования сообщения в WhatsApp, которое вы отправляете сами.</p>
            <p className="mt-3 text-sm">Мы используем эти данные только для связи с вами и выполнения заявки. {/* TODO: заменить на юридический текст владельца сайта */}</p>
          </div>
        </div>
      )}
    </footer>
  )
}
