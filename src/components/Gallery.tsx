import { Reveal, SectionTitle } from '../lib'
import { Scene } from './Scenes'

// Чтобы подставить реальные фото: положите файлы в public/photos и укажите image.
const items = [
  { variant: 'hood', title: 'Автомобиль с открытым капотом', alt: 'Автомобиль с открытым капотом перед запуском', image: '' },
  { variant: 'jump', title: 'Процесс прикуривания', alt: 'Процесс прикуривания автомобиля проводами', image: '' },
  { variant: 'device', title: 'Пусковое оборудование', alt: 'Пусковое устройство для автомобиля', image: '' },
  { variant: 'master', title: 'Работа специалиста возле автомобиля', alt: 'Специалист работает возле автомобиля', image: '' }
] as const

export default function Gallery() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionTitle title="Галерея" />
        <div className="grid gap-5 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05}>
              <figure className="group relative overflow-hidden rounded-2xl bg-navy shadow-card">
                <div className="aspect-[16/10] overflow-hidden transition duration-500 group-hover:scale-105">
                  {it.image ? <img src={it.image} alt={it.alt} loading="lazy" className="h-full w-full object-cover" /> : <Scene variant={it.variant} className="h-full w-full" />}
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-5 text-sm font-semibold text-white">{it.title}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
