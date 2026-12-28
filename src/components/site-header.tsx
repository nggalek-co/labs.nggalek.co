import { useState } from 'react'
import { List, SquaresFour, Users, X, type Icon } from '@phosphor-icons/react'

type NavKey = 'showcase' | 'people'

const navLinks: { key: NavKey; href: string; label: string; icon: Icon }[] = [
  { key: 'showcase', href: '/showcase', label: 'Showcase', icon: SquaresFour },
  { key: 'people', href: '/people', label: 'People', icon: Users },
]

export function SiteHeader({ current }: { current?: NavKey }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center">
        <a
          href="/"
          className="flex items-center gap-2.5 group text-neutral-100 font-semibold tracking-tight text-lg shrink-0"
        >
          <img
            src="/logo.png"
            alt="nggalek.co labs logo"
            className="w-9 h-9 object-contain drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)] group-hover:scale-105 transition-transform duration-200"
          />
          <div className="flex items-center gap-1.5 leading-none">
            <span className="text-white font-bold tracking-tight">nggalek.co</span>
            <span className="text-neutral-500 font-light">/</span>
            <span className="text-emerald-400 font-mono text-sm leading-none font-semibold inline-flex items-center translate-y-px">labs</span>
          </div>
        </a>

        <div className="flex-1 flex items-center justify-end min-w-0">
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8 text-sm text-neutral-400 whitespace-nowrap">
            {navLinks.map(({ key, href, label, icon: NavIcon }) => (
              <a
                key={key}
                href={href}
                className={`inline-flex items-center gap-1.5 transition-colors ${
                  current === key ? 'text-emerald-400 font-semibold' : 'hover:text-neutral-100'
                }`}
              >
                <NavIcon size={16} />
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <List size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-neutral-900 bg-neutral-950 px-6 py-5 space-y-4 text-base">
          {navLinks.map(({ key, href, label, icon: NavIcon }) => (
            <a
              key={key}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 ${
                current === key ? 'text-emerald-400 font-semibold' : 'text-neutral-300 hover:text-white'
              }`}
            >
              <NavIcon size={18} />
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
