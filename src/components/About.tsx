import { Clock, Gauge, Wrench } from 'lucide-react'
import { Reveal } from '../lib'

// Большие «цифры» — не статистика компании, а ключевые свойства услуги.
const items = [
  { icon: Clock, big: '24/7', title: 'Круглосуточная помощь', text: 'Заявки принимаются днём и ночью, без выходных.' },
  { icon: Gauge, big: '1 звонок', title: 'Оперативный выезд', text: 'Сообщите адрес — оператор согласует выезд специалиста.' },
  { icon: Wrench, big: 'Pro', title: 'Качественное оборудование', text: 'Пусковые устройства и провода для разных автомобилей.' }
]

export default function About() {
  return (
    <section id="about" className="section bg-[#191919]">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl text-white md:text-4xl">Прикурить автомобиль с севшим аккумулятором в Алматы</h2>
          <p className="mt-5 text-lg text-white/70">Мы помогаем водителям, у которых не заводится машина из-за разряженного аккумулятора. Специалист приезжает на место, запускает двигатель и при необходимости предлагает зарядку или замену АКБ. Работаем по Алматы и области круглосуточно.</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-card p-7 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="font-display text-4xl font-black italic text-accent">{it.big}</p>
                  <it.icon size={30} className="text-white/30" />
                </div>
                <h3 className="mt-5 text-lg text-white">{it.title}</h3>
                <p className="mt-2 text-white/70">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
