import { useState } from 'react'
import { MapPin, Phone, Clock } from 'lucide-react'
import { CONFIG, telLink, waLink } from '../config'
import WhatsAppIcon from './WhatsAppIcon'
import { Reveal } from '../lib'

interface Form { name: string; phone: string; car: string; address: string; problem: string }
const empty: Form = { name: '', phone: '', car: '', address: '', problem: '' }

function validate(f: Form) {
  const e: Partial<Record<keyof Form, string>> = {}
  if (f.name.trim().length < 2) e.name = 'Введите имя'
  if (f.phone.replace(/\D/g, '').length < 10) e.phone = 'Введите номер телефона полностью'
  if (!f.car.trim()) e.car = 'Укажите марку автомобиля'
  if (f.address.trim().length < 3) e.address = 'Укажите адрес'
  return e
}

export default function Contact() {
  const [f, setF] = useState<Form>(empty)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) return
    const text = `Здравствуйте! Заявка с сайта.\nИмя: ${f.name}\nТелефон: ${f.phone}\nАвтомобиль: ${f.car}\nАдрес: ${f.address}\nПроблема: ${f.problem || 'не указана'}`
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
  }

  const input = (k: keyof Form, label: string, type = 'text', ph = '') => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      <input id={k} type={type} value={f[k]} onChange={set(k)} placeholder={ph} aria-invalid={!!errors[k]}
        className={`w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:border-accent ${errors[k] ? 'border-red-500' : 'border-graphite/20'}`} />
      {errors[k] && <p className="mt-1 text-sm text-red-600">{errors[k]}</p>}
    </div>
  )

  return (
    <section id="contacts" className="section bg-dark text-white">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-semibold md:text-4xl">Оставьте заявку</h2>
          <ul className="mt-8 space-y-5 text-lg">
            <li className="flex items-center gap-4"><Phone className="text-accent" /><a href={telLink} className="hover:underline">{CONFIG.phoneDisplay}</a></li>
            <li className="flex items-center gap-4"><WhatsAppIcon size={24} /><a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:underline">Написать в WhatsApp</a></li>
            <li className="flex items-center gap-4"><MapPin className="text-accent" />{CONFIG.region}, Казахстан</li>
            <li className="flex items-center gap-4"><Clock className="text-accent" />Круглосуточно, 24/7</li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="space-y-4 rounded-3xl bg-white p-7 text-graphite shadow-2xl">
            {input('name', 'Имя')}
            {input('phone', 'Номер телефона', 'tel', '+7 ...')}
            {input('car', 'Марка автомобиля', 'text', 'Например, Toyota Camry')}
            {input('address', 'Адрес')}
            <div>
              <label htmlFor="problem" className="mb-1.5 block text-sm font-semibold text-navy">Описание проблемы</label>
              <textarea id="problem" rows={3} value={f.problem} onChange={set('problem')} className="w-full rounded-xl border border-graphite/20 px-4 py-3 outline-none focus:border-accent" />
            </div>
            <button type="submit" className="btn btn-accent w-full"><WhatsAppIcon size={18} />Отправить в WhatsApp</button>
            <p className="text-center text-xs text-graphite/60">После нажатия откроется WhatsApp с готовым сообщением — отправьте его, чтобы заявка дошла.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
