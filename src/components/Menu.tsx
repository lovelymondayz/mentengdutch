interface MenuItem {
  name: string
  description: string
  price: string
  image: string
}

const groups = [
  { id: 'bowls', label: 'Bami & Rijst' },
  { id: 'signature', label: 'Specialiteiten' },
  { id: 'desserts', label: 'Drinks & Desserts' },
] as const

const menuData: Record<string, MenuItem[]> = {
  bowls: [
    {
      name: 'Rendang',
      description: 'Langzaam gestoofd rundvlees in kokos en traditionele Indonesische kruiden — een recept doorgegeven van generatie op generatie.',
      price: '€18,50',
      image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80',
    },
    {
      name: 'Ayam Bakar',
      description: 'Gemarineerde gegrilde kip met zoet sojasaus, knoflook en Indonesische kruiden.',
      price: '€16,00',
      image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80',
    },
    {
      name: 'Nasi Goreng',
      description: 'Krokant gebakken rijst met groenten, ei en uw keuze van vlees of garnalen, met onze eigen bumbu.',
      price: '€14,50',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
    },
    {
      name: 'Bami Goreng',
      description: 'Krokante gebakken mie met groenten, ei en uw keuze van vlees of garnalen, met onze eigen saus.',
      price: '€14,50',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80',
    },
  ],
  signature: [
    {
      name: 'Nasi Kampung',
      description: 'Een kleurenbuffet van rijst met verschillende bijgerechten: vlees, groenten, sambal en kroepoek.',
      price: '€15,00',
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80',
    },
    {
      name: 'Saté Ayam / Babi',
      description: 'Pittige kip- of varkenssaté, gegrild met traditionele kruiden, geserveerd met pindasaus.',
      price: '€5,50',
      image: 'https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=400&q=80',
    },
    {
      name: 'Sambal Goreng Telor',
      description: 'Pittige gestoofde eieren in sambal, met knoflook, sjalot en limoenblad.',
      price: '€8,50',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80',
    },
    {
      name: 'Sayur Lodeh',
      description: 'Romige stoofschotel met kool, boontjes, papaja en young jackfruit in kokosmelk.',
      price: '€12,00',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
    },
  ],
  desserts: [
    {
      name: 'Es Tjendol',
      description: 'Traditionele Indonesische drank met groene pandanrijstepjes, kokossuiker en ijsblokjes.',
      price: '€5,50',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80',
    },
    {
      name: 'Kokoswater',
      description: 'Vers kokoswater uit de schelp, direct uit Indonesië.',
      price: '€4,00',
      image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400&q=80',
    },
    {
      name: 'Spekkoek',
      description: 'Traditioneel Indonesisch laagkoekje — gewürzig, boterig, en perfect met een kop thee.',
      price: '€3,50',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80',
    },
  ],
}

export default function Menu() {
  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
      <div className="on-board rounded-xl bg-board px-4 py-8 text-on-board md:px-10 md:py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-board-line pb-6">
          <h2 className="font-display text-4xl md:text-display">Het Menu</h2>
          <p className="text-base text-on-board-muted">Onze Gerechten</p>
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-3 lg:gap-10">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="font-display text-2xl">{group.label}</h3>
              <div className="mt-4 flex h-24 gap-1 overflow-hidden rounded-lg md:h-40 lg:h-24">
                {menuData[group.id].map((item) => (
                  <img
                    key={item.name}
                    src={item.image}
                    alt={item.name}
                    className="h-full min-w-0 flex-1 bg-board-line object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-1">
                {menuData[group.id].map((item) => (
                  <li key={item.name}>
                    <div className="flex items-baseline gap-2">
                      <h4 className="text-lg font-semibold">{item.name}</h4>
                      <span className="leader" aria-hidden="true" />
                      <span className="font-display text-xl tabular-nums">{item.price}</span>
                    </div>
                    <p className="mt-1 text-sm text-on-board-muted">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
