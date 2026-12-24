import { createFileRoute } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Flask,
  Sparkle,
  CheckCircle,
  MagnifyingGlass,
  WhatsappLogo,
  EnvelopeSimple,
  GithubLogo,
  Brain,
  Globe,
  Database,
  List,
  X,
} from '@phosphor-icons/react'
import { TiltCard } from '../components/spell/tilt-card'
import { creatorList } from '../lib/creators'

export const Route = createFileRoute('/people')({
  component: PeoplePage,
})

const tinkeringAreas = [
  {
    icon: Brain,
    title: 'Ngulik AI & otomasi',
    description:
      'Penasaran AI bisa membantu kerja harianmu? Kita coba bareng — dari speech-to-text sampai workflow otomatis.',
    examples: ['Speech-to-text & Whisper', 'LLM & RAG', 'Otomasi kerja harian'],
  },
  {
    icon: Globe,
    title: 'Bikin web & perkakas',
    description:
      'Punya ide alat digital untuk warga atau usahamu? Kita bangun bareng — dari halaman sederhana sampai PWA.',
    examples: ['Web app & PWA', 'Perkakas untuk UMKM', 'Belajar coding dari nol'],
  },
  {
    icon: Database,
    title: 'Main data & civic tech',
    description:
      'Peduli isu warga atau suka baca data? Ngulik data publik jadi dashboard atau peta yang berguna.',
    examples: ['Open data & dashboard', 'Peta digital', 'Riset isu warga'],
  },
]

function PeoplePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPeople = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()
    if (!query) return creatorList
    return creatorList.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.alias.toLowerCase().includes(query) ||
        p.headline.toLowerCase().includes(query) ||
        p.skills.some((s) => s.toLowerCase().includes(query))
    )
  }, [searchQuery])

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col selection:bg-neutral-800 selection:text-white">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="/"
              className="flex items-center gap-2.5 group text-neutral-100 font-semibold tracking-tight text-lg"
            >
              <img
                src="/logo.png"
                alt="nggalek.co labs logo"
                className="w-9 h-9 object-contain drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)] group-hover:scale-105 transition-transform duration-200"
              />
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-white font-bold tracking-tight">nggalek.co</span>
                <span className="text-neutral-500 font-light">/</span>
                <span className="text-emerald-400 font-mono text-sm font-semibold">labs</span>
              </div>
            </a>

            <div className="hidden lg:block h-4 w-px bg-neutral-800" />

            <a
              href="/"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft size={14} />
              <span>Kembali ke Beranda</span>
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-5 lg:gap-6 xl:gap-8 text-sm text-neutral-400 whitespace-nowrap">
            <a href="/showcase" className="hover:text-neutral-100 transition-colors">
              Showcase
            </a>
            <a href="/people" className="text-emerald-400 font-semibold transition-colors">
              People
            </a>
            <a href="/#layanan" className="hover:text-neutral-100 transition-colors">
              Capabilities
            </a>
            <a href="/#kontak" className="hover:text-neutral-100 transition-colors">
              Kontak
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/6281358999660?text=Halo%20nggalek.co%20labs%2C%20saya%20ingin%20gabung%20komunitas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500 hover:text-neutral-950 transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsappLogo size={16} weight="fill" />
              <span>Gabung Komunitas</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <List size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-b border-neutral-900 bg-neutral-950 px-6 py-5 space-y-4 text-base">
            <a
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 text-neutral-300 hover:text-white"
            >
              <ArrowLeft size={16} />
              <span>Kembali ke Beranda</span>
            </a>
            <a
              href="/showcase"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-neutral-300 hover:text-white"
            >
              Showcase (Semua Karya)
            </a>
            <a
              href="/people"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-emerald-400 font-semibold"
            >
              People
            </a>
            <a
              href="/#layanan"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-neutral-300 hover:text-white"
            >
              Capabilities
            </a>
            <a
              href="/#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-neutral-300 hover:text-white"
            >
              Kontak
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Directory Hero */}
        <section className="relative pt-16 pb-20 border-b border-neutral-900 overflow-hidden bg-radial-[circle_at_top_center,rgba(16,185,129,0.06),transparent_70%]">
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Community Directory
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono text-neutral-400 bg-neutral-900 border border-neutral-800">
                {creatorList.length} Anggota
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono text-neutral-400 bg-neutral-900 border border-neutral-800">
                Komunitas Terbuka
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight max-w-3xl">
              Direktori orang di balik nggalek.co labs.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
              Kami komunitas terbuka — engineer, pembuat media, penggerak warga,
              dan siapa pun yang penasaran pada teknologi. Tidak harus jago
              coding atau tinggal di kota yang sama; yang penting tertarik.
              Semua produk di showcase lahir dari tangan-tangan ini.
            </p>
          </div>
        </section>

        {/* Search Bar */}
        <section className="sticky top-16 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-900 py-4">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4">
            <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider hidden sm:block">
              {filteredPeople.length} anggota terdaftar
            </div>
            <div className="relative w-full sm:w-auto sm:min-w-[260px]">
              <MagnifyingGlass
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Cari nama, keahlian, alias..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-emerald-500/60 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Member Directory Grid */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            {filteredPeople.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-neutral-800 rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-neutral-900 text-neutral-500 flex items-center justify-center mx-auto mb-4">
                  <MagnifyingGlass size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white">Tidak ada anggota yang cocok</h3>
                <p className="mt-1 text-sm text-neutral-400">
                  Coba kata kunci lain, atau kosongkan pencarian untuk melihat semua anggota.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-4 px-4 py-2 rounded-lg bg-neutral-800 text-neutral-200 text-xs hover:bg-neutral-700 transition-colors cursor-pointer"
                >
                  Reset Pencarian
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredPeople.map((person) => (
                  <TiltCard
                    key={person.id}
                    tiltLimit={4}
                    scale={1.01}
                    spotlight={true}
                    className="rounded-2xl overflow-hidden h-full"
                  >
                    <div
                      className={`h-full rounded-2xl border border-neutral-800 bg-gradient-to-br ${person.color.cardBg} p-6 sm:p-8 ${person.color.borderHover} transition-all duration-300 ${person.color.glow} flex flex-col`}
                    >
                      {/* Profile Header */}
                      <div className="flex items-start gap-4">
                        <img
                          src={person.avatar}
                          alt={`Foto profil ${person.name}`}
                          className="w-16 h-16 rounded-2xl ring-2 ring-neutral-800 object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="text-lg font-bold text-white tracking-tight">
                              {person.name}
                            </h2>
                          </div>
                          <div className="text-xs text-neutral-400 font-mono mt-0.5">
                            {person.headline}
                          </div>
                          <div className="text-[11px] text-neutral-500 font-mono mt-0.5">
                            @{person.alias}
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="mt-5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                        {person.bio}
                      </p>

                      {/* Positions */}
                      <div className="mt-5 space-y-1.5">
                        {person.positions.map((pos, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-xs text-neutral-400"
                          >
                            <Briefcase
                              size={14}
                              className="text-neutral-600 shrink-0 mt-0.5"
                            />
                            <span>{pos}</span>
                          </div>
                        ))}
                      </div>

                      {/* Skills */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {person.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`px-2.5 py-1 text-[11px] rounded-md ${person.color.tag}`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="mt-auto pt-5 mt-6 border-t border-neutral-800/60 flex items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {person.links.map((link) => {
                            const LinkIcon = link.icon
                            return (
                              <a
                                key={link.label}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={link.label}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-900/80 border border-neutral-800 text-[11px] font-medium text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors"
                              >
                                <LinkIcon size={13} />
                                <span className="hidden sm:inline">{link.label}</span>
                              </a>
                            )
                          })}
                        </div>
                        <a
                          href="/showcase"
                          className="shrink-0 inline-flex items-center gap-1 text-[11px] font-mono text-neutral-500 hover:text-emerald-400 transition-colors"
                        >
                          <span>Karya</span>
                          <ArrowUpRight size={12} />
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Invitation for Local Tinkerers */}
        <section className="py-16 border-t border-neutral-900">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Flask size={22} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Buat kamu yang penasaran dengan teknologi
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-3xl mb-4">
              Kamu tidak perlu jago coding untuk ikut. Yang kami cari adalah rasa
              penasaran — guru yang ingin tahu cara AI membantu kelasnya, pedagang
              yang penasaran bikin toko online, penulis yang mau belajar bikin web.
              Kita ngulik dan belajar bareng; skill teknisnya menyusul di jalan.
            </p>
            <p className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-8">
              Beberapa hal yang bisa kamu jajal di sini:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tinkeringAreas.map((track) => {
                const TrackIcon = track.icon
                return (
                  <div
                    key={track.title}
                    className="p-6 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-colors flex flex-col"
                  >
                    <div className="w-10 h-10 rounded-lg bg-neutral-800 border border-neutral-700 text-emerald-400 flex items-center justify-center mb-4">
                      <TrackIcon size={20} />
                    </div>
                    <h3 className="text-base font-semibold text-white">{track.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {track.description}
                    </p>
                    <div className="mt-4 space-y-1.5">
                      {track.examples.map((ex) => (
                        <div
                          key={ex}
                          className="flex items-center gap-2 text-xs text-neutral-400"
                        >
                          <CheckCircle size={14} className="text-emerald-500/70" weight="fill" />
                          <span>{ex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 border-t border-neutral-900 bg-neutral-950">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-6">
              <Sparkle size={28} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Penasaran ngulik bareng?
            </h2>
            <p className="mt-4 text-base text-neutral-400 leading-relaxed max-w-2xl mx-auto">
              Ceritakan siapa kamu dan apa yang ingin kamu pelajari atau bangun —
              tidak perlu CV formal, cukup rasa penasaran.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/6281358999660?text=Halo%20nggalek.co%20labs%2C%20saya%20ingin%20gabung%20komunitas%20dan%20berkontribusi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-emerald-500 text-neutral-950 font-semibold text-sm hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/10"
              >
                <WhatsappLogo size={20} weight="fill" />
                <span>Kenalkan Diri via WhatsApp</span>
              </a>
              <a
                href="mailto:labs@nggalek.co"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 font-medium text-sm hover:bg-neutral-800 hover:text-white transition-colors"
              >
                <EnvelopeSimple size={20} />
                <span>Kirim Email ke labs@nggalek.co</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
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
                  AI-native community software agency — terbuka untuk semua yang penasaran.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-neutral-400">
              <a href="/" className="hover:text-neutral-200 transition-colors">
                Beranda
              </a>
              <a href="/#karya" className="hover:text-neutral-200 transition-colors">
                Featured Works
              </a>
              <a href="/showcase" className="hover:text-neutral-200 transition-colors">
                Showcase
              </a>
              <a href="/people" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                People
              </a>
              <a href="/#layanan" className="hover:text-neutral-200 transition-colors">
                Capabilities
              </a>
              <a href="/#prinsip" className="hover:text-neutral-200 transition-colors">
                Prinsip
              </a>
              <a href="/#kontak" className="hover:text-neutral-200 transition-colors">
                Kontak
              </a>
              <a
                href="https://github.com/nggalek-co/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1.5 text-neutral-500"
              >
                <GithubLogo size={14} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <div>
              &copy; {new Date().getFullYear()} nggalek.co labs. Dibangun bersama komunitas.
            </div>
            <div className="font-mono text-[11px] text-neutral-600">
              Craftsmanship • Impact • Open Web
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
