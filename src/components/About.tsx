import SectionTitle from './SectionTitle'

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-12 md:px-8 md:py-16 lg:gap-16"
    >
      <img
        src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80"
        alt="Toko Menteng winkel"
        className="aspect-4/3 w-full rounded-xl bg-surface-alt object-cover md:col-span-5 md:aspect-auto md:h-full"
        loading="lazy"
      />
      <div className="md:col-span-7">
        <SectionTitle label="Ons Verhaal">
          Indonesische smaken,<br />thuis in Nederland
        </SectionTitle>
        <div className="mt-6 max-w-prose space-y-4 text-base text-text-muted">
          <p>
            Toko Menteng is ontstaan uit een passie voor authentieke Indonesische keuken. Al meer dan 10 jaar serveren we in Voorburg en Wassenaar verse, traditionele gerechten — bereid met verse ingrediënten en veel liefde.
          </p>
          <p>
            Van rendang tot nasi goreng, van ayam bakar tot es tjendol — elk gerecht vertelt een verhaal over de rijke culinaire traditie van Indonesië. Wij geloven dat eten meer is dan voeding; het is ervaring, herinnering en verbinding.
          </p>
          <p>
            In 2016 zijn wij uitgeroepen tot de <span className="font-semibold text-text">Beste Toko van Nederland</span> door Indoweb. Een erkenning waar wij enorm trots op zijn, en die ons elke dag motiveert om het beste aan onze gasten te bieden.
          </p>
        </div>
        <p className="mt-6 font-display text-2xl text-primary">Selamat makan!</p>
      </div>
    </section>
  )
}
