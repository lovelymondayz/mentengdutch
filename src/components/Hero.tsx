import { useState, useRef, useEffect } from 'react'
import { Award, ChevronDown, Phone } from 'lucide-react'

const orderClass =
  'flex min-h-12 items-center gap-3 px-4 py-3 font-semibold text-text transition-colors duration-fast hover:bg-primary-subtle active:bg-border'

export default function Hero() {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 md:px-8 md:py-16 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        <p className="text-sm font-semibold text-text-muted">Voorburg & Wassenaar</p>
        <h1 className="mt-3 font-display text-4xl text-primary md:text-display">Selamat Datang</h1>
        <p className="mt-6 max-w-prose text-lg text-text">
          Verse producten, een passie voor koken, en traditionele recepten die overgaan van generatie op generatie. Het zijn de basis ingrediënten voor alle gerechten van Toko Menteng.
        </p>
        <p className="mt-4 max-w-prose text-base text-text-muted">
          Kom het zelf proeven in één van onze eethuisjes in Voorburg of Wassenaar! Laat ons de catering van uw feest verzorgen of neem de gerechten mee naar huis: genieten is gegarandeerd. Wij wensen u een smakelijke maaltijd toe, of zoals wij het in onze toko's zeggen: <span className="font-semibold text-text">Selamat Makan!</span>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <div className="relative" ref={wrapperRef}>
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="bestel-keuze"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex min-h-12 items-center gap-2 rounded-full bg-primary px-8 py-3 font-semibold text-on-board transition-colors duration-fast hover:bg-primary-hover active:bg-primary-active"
            >
              Bestel Nu
              <ChevronDown
                className={`size-5 transition-transform duration-base ${dropdownOpen ? 'rotate-180' : ''}`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
            <div
              id="bestel-keuze"
              hidden={!dropdownOpen}
              className="absolute top-full left-0 z-30 mt-2 w-56 overflow-hidden rounded-lg border border-border bg-surface shadow-md"
            >
              <a href="tel:+31703000503" className={orderClass}>
                <Phone className="size-5" strokeWidth={1.5} aria-hidden="true" />
                Voorburg
              </a>
              <a href="tel:+31704494062" className={`${orderClass} border-t border-border`}>
                <Phone className="size-5" strokeWidth={1.5} aria-hidden="true" />
                Wassenaar
              </a>
            </div>
          </div>
          <a
            href="#catering"
            className="flex min-h-12 items-center rounded-full border border-primary px-8 py-3 font-semibold text-primary transition-colors duration-fast hover:bg-primary-subtle active:bg-border"
          >
            Catering
          </a>
        </div>
      </div>

      <figure className="lg:col-span-6">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80"
          alt="Indonesische gerechten"
          className="aspect-4/3 w-full rounded-xl bg-surface-alt object-cover"
        />
        <figcaption className="mt-3 flex items-center gap-2 font-display text-lg text-primary">
          <Award className="size-5" strokeWidth={1.5} aria-hidden="true" />
          Beste Toko 2016
        </figcaption>
      </figure>
    </section>
  )
}
