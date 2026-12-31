import SectionTitle from './SectionTitle'

const phoneClass =
  'inline-flex min-h-11 items-center font-semibold text-text underline decoration-border-strong underline-offset-4 transition-colors duration-fast hover:decoration-primary'

export default function Location() {
  return (
    <section id="location" className="bg-surface-alt">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
        <SectionTitle label="Bezoek Ons">Locatie & Openingstijden</SectionTitle>
        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-2xl text-primary">Voorburg</h3>
                <p className="mt-2 text-base text-text">
                  Herenstraat 32<br />
                  2271 VZ Voorburg
                </p>
                <a href="tel:+31703000503" className={phoneClass}>+31 70 300 05 03</a>
              </div>
              <div>
                <h3 className="font-display text-2xl text-primary">Wassenaar</h3>
                <p className="mt-2 text-base text-text">
                  Franse Kerkstraat 8<br />
                  2242 BV Wassenaar
                </p>
                <a href="tel:+31704494062" className={phoneClass}>+31 70 449 40 62</a>
              </div>
            </div>
            <div className="mt-auto rounded-lg bg-board p-6 text-on-board">
              <h3 className="font-display text-xl">Openingstijden</h3>
              <p className="mt-2 text-base tabular-nums">
                Maandag — Vrijdag: 11:00 – 20:00<br />
                Zaterdag – Zondag: 12:00 – 20:00
              </p>
            </div>
          </div>
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=4.36%2C52.09%2C4.40%2C52.11&layer=mapnik"
            className="aspect-4/3 w-full rounded-xl border border-border bg-surface"
            loading="lazy"
            title="Toko Menteng locatie"
          />
        </div>
      </div>
    </section>
  )
}
