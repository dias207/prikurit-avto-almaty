import heroImage from '../images/images-5.jpeg'

// ЕДИНЫЙ КОНФИГ: контакты и общие настройки. Меняйте только здесь.
export const CONFIG = {
  brand: 'ПРИКУРИТЬ АВТО',
  region: 'Алматы и область',
  phoneDisplay: '+7 (707) 785-84-83',
  phoneRaw: '+77077858483',
  whatsapp: '77077858483', // международный формат без «+»
  siteUrl: 'https://example.kz', // TODO: ваш домен (для Schema.org)
  /** Фоновое фото для Hero. */
  heroImage,
  year: new Date().getFullYear()
}

export const telLink = `tel:${CONFIG.phoneRaw}`
export const waLink = (text = 'Здравствуйте! Нужна помощь с запуском автомобиля в Алматы.') =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`

export const nav = [
  { id: 'top', label: 'Главная' },
  { id: 'services', label: 'Услуги' },
  { id: 'about', label: 'О нас' },
  { id: 'how', label: 'Как работаем' },
  { id: 'reviews', label: 'Отзывы' },
  { id: 'contacts', label: 'Контакты' }
]
