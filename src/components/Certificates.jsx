import React, { useState } from 'react'

const certificatesData = [
  {
    id: 'bnsp-junior-web-programmer',
    title: 'Sertifikasi Kompetensi: Pemrogram Web Pratama (Junior Web Programmer)',
    issuer: 'BNSP × LSP Teknologi Digital',
    category: 'Web & Backend',
    dateText: 'Berlaku 3 Tahun • 30 Agu 2026',
  },
  {
    id: 'dicoding-python',
    title: 'Memulai Pemrograman dengan Python',
    issuer: 'Dicoding Indonesia',
    category: 'AI & Data',
    dateText: '2026',
  },
  {
    id: 'mediatama-web-design',
    title: 'Pelatihan Kerja Kejuruan: Web Design',
    issuer: 'LPK Mediatama Web Indonesia',
    category: 'Web & Backend',
    dateText: '2026',
  },
  {
    id: 'ms-fabric-ai',
    title: 'Model AI Terpadu di Microsoft Fabric',
    issuer: 'Microsoft Elevate × Dicoding',
    category: 'AI & Data',
    dateText: '2024',
  },
  {
    id: 'aws-cloud-genai',
    title: 'Belajar Dasar Cloud dan Gen AI di AWS',
    issuer: 'Dicoding Indonesia × AWS',
    category: 'AI & Data',
    dateText: '2024',
  },
  {
    id: 'backend-javascript',
    title: 'Belajar Back-End Pemula dengan JavaScript',
    issuer: 'Dicoding Indonesia',
    category: 'Web & Backend',
    dateText: '2024',
  },
  {
    id: 'spec-driven-dev',
    title: 'Spec-Driven Development dengan Kiro',
    issuer: 'Dicoding Indonesia',
    category: 'Web & Backend',
    dateText: '2024',
  },
  {
    id: 'cisco-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    category: 'Cybersecurity & Jaringan',
    dateText: '2024',
  },
  {
    id: 'prakerin-tkj-mtn',
    title: 'Praktik Kerja Industri (PRAKERIN) - TKJ',
    issuer: 'PT Media Tekno Nusantara × SMKN 6 Padang',
    category: 'Cybersecurity & Jaringan',
    dateText: '2021',
  },
  {
    id: 'bnsp-network-admin',
    title: 'Sertifikasi Kompetensi: Network Administrator',
    issuer: 'BNSP × LSP SMKN 6 Padang',
    category: 'Cybersecurity & Jaringan',
    dateText: '2022',
  },
  {
    id: 'data-visualization',
    title: 'Belajar Dasar Visualisasi Data',
    issuer: 'Dicoding Indonesia',
    category: 'AI & Data',
    dateText: '2024',
  },
  {
    id: 'juara-vibecoding',
    title: 'Certificate of Completion: #JuaraVibeCoding',
    issuer: 'JuaraVibeCoding Program',
    category: 'Web & Backend',
    dateText: '2024',
  },
  {
    id: 'dqlab-ai-1',
    title: 'Fundamental Artificial Intelligence',
    issuer: 'DQLab',
    category: 'AI & Data',
    dateText: '2024',
  },
  {
    id: 'dqlab-ai-3',
    title: 'Generative AI & Data Application',
    issuer: 'DQLab',
    category: 'AI & Data',
    dateText: '2024',
  },
  {
    id: 'dqlab-python',
    title: 'Introduction to Programming: Python',
    issuer: 'DQLab',
    category: 'AI & Data',
    dateText: '2024',
  },
  {
    id: 'bolean-itp',
    title: 'Sertifikat Bolean Informatika ITP',
    issuer: 'HIMATIF Institut Teknologi Padang',
    category: 'Kampus & Organisasi',
    dateText: '2024',
  },
  {
    id: 'startup-1000',
    title: 'Roadshow 1000 Startup Digital x ITP',
    issuer: 'Kemenkominfo & ITP',
    category: 'Kampus & Organisasi',
    dateText: '2023',
  },
  {
    id: 'itp-2025',
    title: 'Sertifikat Kegiatan Kemahasiswaan ITP',
    issuer: 'Institut Teknologi Padang',
    category: 'Kampus & Organisasi',
    dateText: '2025',
  },
]

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState('Semua')

  const categories = [
    'Semua',
    'AI & Data',
    'Web & Backend',
    'Cybersecurity & Jaringan',
    'Kampus & Organisasi',
  ]

  const filteredCerts =
    activeCategory === 'Semua'
      ? certificatesData
      : certificatesData.filter((c) => c.category === activeCategory)

  return (
    <section
      id="certificates"
      className="py-12 sm:py-16 lg:py-20 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 transition-colors"
      data-aos="fade-up"
    >
      <div className="container-max">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight">
            Sertifikasi & Kredensial
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Arsip sertifikasi BNSP, kompetensi software engineering, dan kegiatan akademik.
          </p>
        </div>

        <div className="w-full max-w-full overflow-hidden mt-6 sm:mt-8">
          <div className="w-full max-w-full flex items-center gap-2 overflow-x-auto pb-2.5 scrollbar-none touch-pan-x">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition whitespace-nowrap border focus-visible:ring-2 focus-visible:ring-brand ${
                  activeCategory === cat
                    ? 'bg-zinc-900 dark:bg-brand border-zinc-900 dark:border-brand text-white shadow-sm'
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 w-full">
          {filteredCerts.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-center gap-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{cert.issuer}</p>
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100">{cert.title}</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">{cert.dateText}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
