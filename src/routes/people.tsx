import { createFileRoute } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import {
  ArrowUpRight,
  Flask,
  Sparkle,
  CheckCircle,
  MagnifyingGlass,
  WhatsappLogo,
  EnvelopeSimple,
  Brain,
  Globe,
  Database,
} from '@phosphor-icons/react'
import { TiltCard } from '../components/spell/tilt-card'
import { SiteFooter } from '../components/site-footer'
import { SiteHeader } from '../components/site-header'
import { creatorList } from '../lib/creators'

export const Route = createFileRoute('/people')({
  component: PeoplePage,
})

const tinkeringAreas = [
  {
    icon: Brain,
    title: 'Eksplorasi AI dan otomasi',
    description:
      'Penasaran AI bisa bantu kerjaan harianmu? Kita coba bareng, mulai dari speech-to-text sampai workflow otomatis.',
    examples: ['speech-to-text dan Whisper', 'LLM dan RAG', 'otomasi kerjaan harian'],
  },
  {
    icon: Globe,
    title: 'Bikin web dan tools',
    description:
      'Punya ide alat digital buat warga atau usahamu? Kita bangun bareng, dari halaman sederhana sampai PWA.',
    examples: ['web app dan PWA', 'tools buat UMKM', 'belajar coding dari nol'],
  },
  {
    icon: Database,
    title: 'Main data dan civic tech',
    description:
      'Peduli sama isu warga atau suka main data? Kita olah data publik jadi dashboard atau peta yang berguna.',
    examples: ['open data dan dashboard', 'peta digital', 'riset isu warga'],
  },
]

function PeoplePage() {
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
      <SiteHeader current="people" />

      <main className="flex-1">
        {/* Directory Hero */}
        <section className="relative pt-16 pb-20 border-b border-neutral-900 overflow-hidden bg-radial-[circle_at_top_center,rgba(16,185,129,0.06),transparent_70%]">
          <div className="max-w-6xl mx-auto px-6 relative z-10">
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
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="mt-5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                        {person.bio}
                      </p>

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
                Buat kamu yang penasaran sama teknologi
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-3xl mb-4">
              Kamu nggak perlu jago coding buat ikut. Yang penting penasaran.
              Guru yang mau tahu cara AI bantu kelasnya, pedagang yang mau bikin
              toko online, atau penulis yang mau belajar bikin web, semuanya bisa
              ikut. Kita belajar bareng, skill teknisnya bisa menyusul.
            </p>
            <p className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-8">
              Yang bisa kamu coba di sini:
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
              Mau belajar bareng?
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
                href="mailto:contact@labs.nggalek.co"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 font-medium text-sm hover:bg-neutral-800 hover:text-white transition-colors"
              >
                <EnvelopeSimple size={20} />
                <span>Kirim Email ke contact@labs.nggalek.co</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  )
}
