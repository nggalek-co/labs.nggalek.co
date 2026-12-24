import {
  GithubLogo,
  LinkedinLogo,
  TwitterLogo,
  Globe,
  EnvelopeSimple,
  GraduationCap,
} from '@phosphor-icons/react'

export type CreatorId = 'abid' | 'trigus'

export interface CreatorLink {
  label: string
  url: string
  icon: typeof GithubLogo
}

export interface Creator {
  id: CreatorId
  name: string
  alias: string
  headline: string
  bio: string
  avatar: string
  positions: string[]
  skills: string[]
  links: CreatorLink[]
  color: {
    badge: string
    borderHover: string
    iconBox: string
    tag: string
    cardBg: string
    glow: string
  }
}

export const creators: Record<CreatorId, Creator> = {
  abid: {
    id: 'abid',
    name: 'Abid Famasya',
    alias: 'famasya',
    headline: 'CTO di Trustmedis, peneliti NLP, dan indie builder',
    bio: 'Memimpin tim teknologi di Trustmedis — sistem informasi kesehatan yang melayani jutaan pasien di Indonesia. Di luar itu, merakit alat otomasi di Automagic Systems. Riset NLP biomedisnya (BioNER, biomedical QA) terbit di jurnal internasional.',
    avatar: 'https://github.com/famasya.png',
    positions: [
      'Chief Technology Officer — Trustmedis (2019–kini)',
      'Builder — Automagic Systems',
      'Peneliti NLP — BioNER & Biomedical QA',
    ],
    skills: [
      'AI & Speech Systems',
      'NLP Biomedis',
      'Health Informatics',
      'SaaS Architecture',
      'Full-Stack TypeScript',
    ],
    links: [
      { label: 'abidf.com', url: 'https://www.abidf.com/', icon: Globe },
      { label: 'GitHub', url: 'https://github.com/famasya', icon: GithubLogo },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/abid-famasya', icon: LinkedinLogo },
      { label: 'Twitter', url: 'https://twitter.com/famasya', icon: TwitterLogo },
      {
        label: 'Scholar',
        url: 'https://scholar.google.com/citations?user=JGNxsqcAAAAJ&hl=en',
        icon: GraduationCap,
      },
      { label: 'Email', url: 'mailto:contact@abidf.com', icon: EnvelopeSimple },
    ],
    color: {
      badge: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      borderHover: 'hover:border-sky-500/50',
      iconBox: 'bg-sky-500/15 border-sky-500/30 text-sky-400',
      tag: 'bg-sky-950/40 text-sky-300 border-sky-900/50',
      cardBg: 'from-sky-950/20 via-neutral-900/60 to-neutral-950',
      glow: 'shadow-[0_0_35px_rgba(14,165,233,0.12)]',
    },
  },
  trigus: {
    id: 'trigus',
    name: 'Trigus Dodik Susilo',
    alias: 'Mas Trigus',
    headline: 'Pekerja media, aktivis literasi digital, dan pendamping pemberdayaan warga',
    bio: 'Pendiri dan pemimpin redaksi Kabar Trenggalek — media lokal yang mengangkat isu warga, lingkungan, dan akuntabilitas daerah. Wartawan bersertifikasi Dewan Pers, Ketua RTIK Kabupaten Trenggalek, dan penggerak komunitas literasi digital Nggalek.co.',
    avatar: 'https://github.com/mastrigus.png',
    positions: [
      'Founder & Pemimpin Redaksi — Kabar Trenggalek (2021–kini)',
      'Ketua RTIK — Kabupaten Trenggalek',
      'Project Development Coordinator — LPPM PAMA (2013–kini)',
      'Inisiator — Festival Gagasan Rakyat Trenggalek',
    ],
    skills: [
      'Citizen Journalism',
      'Community Organizing',
      'Pendampingan UMKM',
      'Web & Content Strategy',
      'Literasi Digital',
    ],
    links: [
      { label: 'mastrigus.com', url: 'https://mastrigus.com/', icon: Globe },
      { label: 'GitHub', url: 'https://github.com/mastrigus', icon: GithubLogo },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/mastrigus', icon: LinkedinLogo },
    ],
    color: {
      badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      borderHover: 'hover:border-emerald-500/50',
      iconBox: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
      tag: 'bg-emerald-950/40 text-emerald-300 border-emerald-900/50',
      cardBg: 'from-emerald-950/20 via-neutral-900/60 to-neutral-950',
      glow: 'shadow-[0_0_35px_rgba(16,185,129,0.12)]',
    },
  },
}

export const creatorList: Creator[] = [creators.abid, creators.trigus]
