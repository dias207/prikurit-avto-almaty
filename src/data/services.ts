import jumpstartImage from '../../images/images-1.jpg'
import batteryImage from '../../images/images-2.jpg'
import evImage from '../../images/images-3.webp'
import fuelImage from '../../images/images-4.webp'
import wheelImage from '../../images/images-6.jpg'

export type ServiceIcon = 'zap' | 'battery' | 'ev' | 'fuel' | 'wheel'
export interface Service {
  icon: ServiceIcon
  title: string
  /** Короткое название для карточки в Hero */
  short: string
  text: string
  /** Путь к фото из public (например '/photos/jump.jpg'). Пусто — иллюстрация. */
  image?: string
  alt: string
}
export const services: Service[] = [
  { icon: 'zap', title: 'Прикурить автомобиль', short: 'Подзарядка АКБ и прикур авто', text: 'Запуск двигателя при разряженном аккумуляторе в любое время суток.', image: jumpstartImage, alt: 'Прикуривание автомобиля пусковыми проводами в Алматы' },
  { icon: 'battery', title: 'Доставка и замена аккумулятора', short: 'Доставка и замена аккумулятора', text: 'Подбор, доставка и установка нового аккумулятора на месте.', image: batteryImage, alt: 'Замена аккумулятора автомобиля' },
  { icon: 'ev', title: 'Подзарядка электромобиля', short: 'Подзарядка электромобиля', text: 'Выездная помощь, если у электромобиля закончился заряд.', image: evImage, alt: 'Подзарядка электромобиля' },
  { icon: 'fuel', title: 'Доставка топлива', short: 'Доставка топлива', text: 'Привезём топливо, если оно закончилось в дороге.', image: fuelImage, alt: 'Доставка топлива автомобилю' },
  { icon: 'wheel', title: 'Замена колеса', short: 'Замена колеса', text: 'Поможем заменить пробитое колесо на запасное прямо на месте.', image: wheelImage, alt: 'Специалист меняет колесо автомобиля на дороге' }
]
