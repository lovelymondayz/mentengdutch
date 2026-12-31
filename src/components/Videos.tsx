import { useState } from 'react'
import { Play } from 'lucide-react'
import SectionTitle from './SectionTitle'

const videos = [
  {
    id: '83owJ0fp3lc',
    title: 'Beste Toko staat in Voorburg',
    desc: 'Omroep West maakte een reportage over Toko Menteng — de beste toko van Nederland! Bekijk onze verhaal en passie voor Indonesische keuken.',
  },
  {
    id: 'TCzJ45mYnBc',
    title: 'Basis Kruidenmengsels voor Indonesische Gerechten',
    desc: 'Onze chef deelt zijn geheime kruidenmengsels — de basis van elk gerecht bij Toko Menteng.',
  },
]

// Stable reference, so focus moves only when a player mounts
const focusOnMount = (el: HTMLIFrameElement | null) => el?.focus()

export default function Videos() {
  const [playing, setPlaying] = useState<string[]>([])

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
      <SectionTitle label="Video">Bekijk Ons</SectionTitle>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {videos.map((video) => (
          <article key={video.id}>
            <div className="relative aspect-video overflow-hidden rounded-xl bg-surface-alt">
              {playing.includes(video.id) ? (
                <iframe
                  ref={focusOnMount}
                  src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                  title={video.title}
                  className="absolute inset-0 size-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  aria-label={`Video afspelen: ${video.title}`}
                  onClick={() => setPlaying((ids) => [...ids, video.id])}
                  className="group absolute inset-0 size-full cursor-pointer rounded-xl -outline-offset-4"
                >
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt=""
                    className="size-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute bottom-4 left-4 flex size-14 items-center justify-center rounded-full border-2 border-on-board bg-primary text-on-board transition-colors duration-fast group-hover:bg-primary-hover group-active:bg-primary-active">
                    <Play className="size-6 fill-current" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-text">{video.title}</h3>
            <p className="mt-1 max-w-prose text-sm text-text-muted">{video.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
