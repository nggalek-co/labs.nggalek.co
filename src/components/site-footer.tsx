import { GithubLogo, SquaresFour, Users, WhatsappLogo } from '@phosphor-icons/react'

const linkClass = 'hover:text-neutral-200 transition-colors inline-flex items-center gap-1.5'

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-900 bg-neutral-950 py-12 text-sm text-neutral-400">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-neutral-900">
          <div className="flex items-center gap-3.5">
            <img
              src="/logo.png"
              alt="nggalek.co labs"
              className="w-11 h-11 object-contain drop-shadow-[0_2px_12px_rgba(16,185,129,0.2)]"
            />
            <div>
              <div className="flex items-center gap-1.5 text-white font-bold text-base leading-none">
                <span>nggalek.co</span>
                <span className="text-neutral-500 font-light">/</span>
                <span className="text-emerald-400 font-mono text-sm font-semibold">labs</span>
              </div>
              <p className="mt-1.5 text-xs text-neutral-500 max-w-md">
                Komunitas teknologi dan inovasi dari Trenggalek, Jawa Timur.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-neutral-400">
            <a href="/showcase" className={linkClass}>
              <SquaresFour size={14} />
              <span>Showcase</span>
            </a>
            <a href="/people" className={linkClass}>
              <Users size={14} />
              <span>People</span>
            </a>
            <a
              href="https://github.com/nggalek-co/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} hover:text-white text-neutral-500`}
            >
              <GithubLogo size={14} />
              <span>GitHub</span>
            </a>
            <a
              href="https://wa.me/6281358999660?text=Halo%20nggalek.co%20labs"
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} hover:text-emerald-400 text-neutral-500`}
            >
              <WhatsappLogo size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            &copy; {new Date().getFullYear()} nggalek.co labs. Dibangun bersama komunitas Trenggalek.
          </div>
          <div className="font-mono text-[11px] text-neutral-600">
            Craftsmanship • Impact • Open Web
          </div>
        </div>
      </div>
    </footer>
  )
}
