# DESIGN.md: Toko Menteng (mentengdutch)

Inherits the fleet design system (`/root/hermes/meta/DESIGN.md`). This file records the shop's identity and the overrides. It applies to the root Vite app (`src/`). `frontend/` is an unused scaffold.

## Identity (2026-12-31)

- **Subject:** an Indonesian toko with two counters, Voorburg and Wassenaar.
- **Logo:** `public/toko-menteng-logo.png`, unchanged. It is a black wordmark on white (dark pixels average `#050505`, no saturated pixels), so the site is ink on white and the food photos carry the colour. `public/logo.png` (navy and orange) is not used by the site and was not used as a source.
- **Signature:** the menu board (`src/components/Menu.tsx`). One ink panel with all three groups in view: a photo strip per group, dish names, dotted leaders, prices. The opening hours reuse the same ink panel, and products are shelf price tags.
- **Type:** Young Serif for headings and prices, Inter for the rest. Both are self-hosted.
- **Voice:** the shop's own Dutch text, word for word. Do not edit facts, prices, addresses, hours or reviews without the owner.

## Token overrides (`src/index.css`)

| Token | Value |
|---|---|
| `primary` | `#050505` |
| `primary-hover` / `-active` / `-subtle` | `#333331` / `#4A4A47` / `#EDEDEA` |
| `bg`, `surface` / `surface-alt` | `#FFFFFF` / `#F4F4F2` |
| `border` / `border-strong` | `#DEDEDA` / `#8A8A85` |
| `text` / `text-muted` | `#1C1C1A` / `#5A5A56` |
| `board` / `board-line` | `#050505` / `#454542` |
| `on-board` / `on-board-muted` | `#FFFFFF` / `#C6C6C1` |
| `text-display` | 3.5rem / 1.05, for the hero and board titles from `md` up |

## Contrast (computed)

| Pair | Ratio |
|---|---|
| white on primary / board | 20.38:1 |
| white on primary-hover | 12.66:1 |
| white on primary-active | 8.89:1 |
| on-board-muted on board | 11.89:1 |
| text on bg | 17.07:1 |
| text-muted on bg | 6.93:1 |
| text-muted on surface-alt | 6.29:1 |
| primary on primary-subtle | 17.38:1 |
| border-strong on surface-alt (link underline) | 3.15:1 |

## Motion

Hover and press colours (120ms) and the order button chevron (200ms). No entrance animation. Reduced motion turns transitions and smooth scrolling off.
