import { Star } from 'lucide-react'
import SectionTitle from './SectionTitle'

const reviews = [
  {
    name: 'Marieke van der Berg',
    text: 'De rendang is ongelooflijk smakelijk! Je proeft echt de authentieke Indonesische smaken. De porties zijn groot en de service is vriendelijk.',
    rating: 5,
  },
  {
    name: 'Thomas Jansen',
    text: 'Een verborgen parel in Voorburg. De nasi gorgeng is precies zoals ik die uit Kenia herinner. Absoluut een aanrader!',
    rating: 5,
  },
  {
    name: 'Sandra de Vries',
    text: 'We hebben laten cateren voor ons bedrijfsfeest en het was een enorme hit! Iedereen was onder de indruk van de smaken en presentatie.',
    rating: 5,
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
      <SectionTitle label="Gastenreviews">Onze Gasten Zeggen</SectionTitle>
      <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-3">
        {reviews.map((review) => (
          <figure key={review.name} className="flex flex-col border-t-2 border-primary pt-5">
            <div className="flex gap-1 text-primary" role="img" aria-label={`${review.rating} van 5 sterren`}>
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" strokeWidth={1.5} aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-4 max-w-prose font-display text-xl text-text">
              "{review.text}"
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-text-muted">— {review.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
