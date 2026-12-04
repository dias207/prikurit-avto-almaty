// Меняйте цены здесь. Пример: price: 'от 5 000 ₸'
export interface PriceItem { title: string; price: string; note: string }
export const pricing: PriceItem[] = [
  { title: 'Прикурить автомобиль', price: 'Цена по запросу', note: 'Назовём стоимость до выезда' },
  { title: 'Зарядка аккумулятора', price: 'Цена по запросу', note: 'Зависит от состояния АКБ' },
  { title: 'Замена аккумулятора', price: 'После согласования', note: 'Подбор по марке автомобиля' },
  { title: 'Выезд автоэлектрика', price: 'Цена по запросу', note: 'Стоимость зависит от задачи' }
]
