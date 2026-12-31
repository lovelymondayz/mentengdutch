import { Mail, Phone } from 'lucide-react'
import SectionTitle from './SectionTitle'

const menus = [
  {
    name: 'Menu 1',
    price: 'vanaf €21,50 p.p.',
    minimum: 'minimaal 10 personen',
    items: [
      'Witte rijst (of nasi goreng, bami goreng, mihoen, lontong, nasi kuning +€1)',
      '2 soorten vlees-/kipgerechten',
      '2 soorten groentegerechten',
      '2 stokjes kip-/varkenssaté',
      '1 sambal goreng telor',
      'Atjar komkommer',
      'Kroepoek',
    ],
  },
  {
    name: 'Menu 2',
    price: 'vanaf €15,50 p.p.',
    minimum: 'minimaal 15 personen',
    items: [
      'Witte rijst (of nasi goreng, bami goreng, mihoen, lontong, nasi kuning +€1)',
      '1 vlees-/kipgerecht',
      '1 groentegerecht',
      '1 stokje kip-/varkenssaté',
      '1 sambal goreng telor',
      'Atjar komkommer',
      'Kroepoek',
    ],
  },
]

export default function Catering() {
  return (
    <section id="catering" className="bg-surface-alt">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionTitle label="Indonesische specialiteiten bij u thuis of op locatie">Catering</SectionTitle>
          </div>
          <p className="max-w-prose text-base text-text-muted lg:col-span-7">
            Bij Toko Menteng geven wij u en uw gezelschap de mogelijkheid om te genieten van authentieke Indonesische keuken bij u thuis of op uw (feest)locatie. U stelt uw gerechten zelf samen en wij zorgen ervoor dat het eten tafelklaar en warm bij u wordt afgeleverd.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {menus.map((menu) => (
            <article
              key={menu.name}
              className="grid grid-rows-[auto_1fr] rounded-xl border border-border bg-surface p-6 md:row-span-2 md:grid-rows-subgrid md:gap-0 md:p-8"
            >
              <div className="border-b border-primary pb-4">
                <h3 className="text-lg font-semibold text-text">{menu.name}</h3>
                <p className="mt-1 font-display text-2xl text-primary md:text-3xl">{menu.price}</p>
                <p className="mt-1 text-sm text-text-muted">{menu.minimum}</p>
              </div>
              <ul className="divide-y divide-border">
                {menu.items.map((item) => (
                  <li key={item} className="py-3 text-sm text-text">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-2xl text-primary">Selamat makan!</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:info@tokomenteng.nl?subject=Catering%20Aanvraag&body=Hallo%20Toko%20Menteng%20team%2C%0A%0AIk%20zou%20graag%20een%20catering%20offerte%20aanvragen%20voor%20mijn%20evenement.%0A%0ANaam%3A%20%0AEvenementdatum%3A%20%0AAantal%20gasten%3A%20%0ALocatie%3A%20%0ABudget%3A%20%0A%0ABedankt!"
              className="flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-on-board transition-colors duration-fast hover:bg-primary-hover active:bg-primary-active"
            >
              <Mail className="size-5" strokeWidth={1.5} aria-hidden="true" />
              Offerte Aanvragen
            </a>
            <a
              href="tel:+31703000503"
              className="flex min-h-12 items-center gap-2 rounded-full border border-primary px-6 py-3 font-semibold text-primary transition-colors duration-fast hover:bg-primary-subtle active:bg-border"
            >
              <Phone className="size-5" strokeWidth={1.5} aria-hidden="true" />
              Bel 070 - 300 05 03
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
