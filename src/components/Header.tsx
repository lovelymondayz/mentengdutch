import { useState } from 'react'
import { Menu as MenuIcon, Phone, X } from 'lucide-react'
import SocialIcon from './SocialIcon'

const navLinks = [
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'Over Ons' },
  { href: '#catering', label: 'Catering' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#location', label: 'Locatie' },
  { href: '#merch', label: 'Shop' },
]

const linkClass =
  'flex min-h-11 min-w-11 items-center text-sm font-semibold text-text underline-offset-8 transition-colors duration-fast hover:text-primary hover:underline'

function PhoneLink() {
  return (
    <a href="tel:+31703000503" className={`${linkClass} gap-2`}>
      <Phone className="size-5" strokeWidth={1.5} aria-hidden="true" />
      070 - 300 05 03
    </a>
  )
}

function TikTokLink() {
  return (
    <a
      href="https://www.tiktok.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="TikTok"
      className={`${linkClass} justify-center`}
    >
      <SocialIcon name="tiktok" />
    </a>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-border bg-surface"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMobileOpen(false)
      }}
    >
      <nav
        aria-label="Hoofdmenu"
        className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 md:px-8"
      >
        <a href="/" className="shrink-0">
          <img
            src="/toko-menteng-logo.png"
            alt="Toko Menteng"
            width={320}
            height={158}
            className="h-16 w-auto object-contain"
          />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`${linkClass} justify-center`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 border-l border-border pl-6">
            <PhoneLink />
            <TikTokLink />
          </div>
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-md text-text transition-colors duration-fast hover:bg-primary-subtle active:bg-border lg:hidden"
          aria-label={mobileOpen ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <MenuIcon className="size-6" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-y border-border bg-surface px-4 py-4 shadow-md md:px-8 lg:hidden"
      >
        <ul className="grid grid-cols-2 gap-x-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMobileOpen(false)} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <PhoneLink />
          <TikTokLink />
        </div>
      </div>
    </header>
  )
}
