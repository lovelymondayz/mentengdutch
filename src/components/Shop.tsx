import SectionTitle from './SectionTitle'

const products = [
  {
    name: 'Kecap Manis Bango (660ml)',
    price: '€4,50',
  },
  {
    name: 'Sambal Oelek (250ml)',
    price: '€3,50',
  },
  {
    name: 'Pandan Extract (50ml)',
    price: '€4,00',
  },
  {
    name: 'Kokosblokjes (500g)',
    price: '€5,00',
  },
  {
    name: 'Serehpoeder (100g)',
    price: '€3,25',
  },
  {
    name: 'Kemiri (Macadamia) (250g)',
    price: '€6,50',
  },
  {
    name: 'Laos (Galangal) (100g)',
    price: '€3,75',
  },
  {
    name: 'Kurkuma (150g)',
    price: '€3,50',
  },
]

export default function Shop() {
  return (
    <section id="merch" className="bg-surface-alt">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle label="Online Winkel">Onze Producten</SectionTitle>
          <a
            href="#"
            className="flex min-h-12 items-center rounded-full border border-primary px-6 py-3 font-semibold text-primary transition-colors duration-fast hover:bg-primary-subtle active:bg-border"
          >
            Bekijk Alles
          </a>
        </div>

        {/* Price tags on a shelf edge */}
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-4">
          {products.map((product) => (
            <li
              key={product.name}
              className="flex flex-col justify-between gap-4 rounded-b-lg border border-t-4 border-border border-t-primary bg-surface p-4"
            >
              <h3 className="text-sm font-semibold text-text">{product.name}</h3>
              <p className="font-display text-2xl text-primary tabular-nums md:text-3xl">{product.price}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
