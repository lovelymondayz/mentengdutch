import SocialIcon from './SocialIcon'

const socialClass =
  'flex size-11 items-center justify-center rounded-full border border-board-line text-on-board transition-colors duration-fast hover:border-on-board'
const legalClass =
  'flex min-h-11 items-center text-xs text-on-board-muted underline-offset-4 transition-colors duration-fast hover:text-on-board hover:underline'

export default function Footer() {
  return (
    <footer className="on-board bg-board text-on-board">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="font-display text-xl">TOKO MENTENG</span>
            <p className="mt-1 text-sm text-on-board-muted">Indonesische toko in Voorburg & Wassenaar</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/tokomenteng/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={socialClass}
            >
              <SocialIcon name="instagram" />
            </a>
            <a
              href="https://www.tiktok.com/@tokomenteng"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className={socialClass}
            >
              <SocialIcon name="tiktok" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-board-line pt-4">
          <p className="text-xs text-on-board-muted">© 2026 Toko Menteng. Alle rechten voorbehouden.</p>
          <div className="flex gap-6">
            <a href="#" className={legalClass}>Privacybeleid</a>
            <a href="#" className={legalClass}>Algemene voorwaarden</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
