# Toko Menteng — Indonesische Toko in Voorburg & Wassenaar

**Live:** [client.arjism.com](https://client.arjism.com)

## Design System

See [DESIGN.md](DESIGN.md).

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (CSS-first config via `@theme`)
- Docker + nginx for production

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Deployment

```bash
docker compose up -d --build
```

## Sections

1. **Header**: logo, section links, phone, TikTok. Collapses to a menu below `lg`
2. **Hero**: greeting, order button (choose Voorburg or Wassenaar), photo
3. **Banner**: catering prices
4. **Menu**: the menu board, all three groups in view
5. **About**: photo and story
6. **Catering**: two menus side by side, quote by e-mail or phone
7. **Reviews**: three quotes
8. **Location**: addresses, opening hours, map
9. **Videos**: YouTube, loaded on click
10. **Shop**: products as shelf price tags
11. **Footer**
