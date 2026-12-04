import { Star } from 'lucide-react'
import { reviews } from '../data/reviews'
import { waLink } from '../config'
import { Reveal, SectionTitle } from '../lib'

export default function Reviews() {
  return (
    <section id="reviews" className="section bg-mist">
      <div className="container-x">
        <SectionTitle title="Отзывы клиентов" titleClassName="text-black" />
        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-graphite/25 bg-white p-8 text-center shadow-card">
            <p className="text-lg font-semibold text-navy">Здесь появятся отзывы клиентов</p>
            <p className="mx-auto mt-2 max-w-md text-graphite/70">Мы публикуем только настоящие отзывы. Воспользовались услугой — расскажите, как всё прошло.</p>
            <a href={waLink('Здравствуйте! Хочу оставить отзыв о вашей работе.')} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6">Оставить отзыв</a>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review, index) => (
              <Reveal key={review.name + index} delay={index * 0.05}>
                <article className="h-full rounded-2xl bg-white p-6 shadow-card">
                  <div className="flex gap-0.5 text-accent" aria-label={`Оценка ${review.rating} из 5`}>
                    {Array.from({ length: review.rating }).map((_, star) => <Star key={star} size={18} fill="currentColor" />)}
                  </div>
                  <p className="mt-4 text-black">{review.text}</p>
                  <p className="mt-5 font-semibold text-black">{review.name}</p>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
