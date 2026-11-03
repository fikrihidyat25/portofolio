import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FolderGit2,
  ExternalLink,
  Code2,
  Layers,
  CheckCircle,
  X,
  Filter,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
} from 'lucide-react'

// Sub-komponen Slider Gambar di dalam Box Proyek
function ProjectImageSlider({ images, title, onOpenModal, inModal = false }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [touchStartX, setTouchStartX] = useState(null)
  const [touchStartY, setTouchStartY] = useState(null)

  const hasImages = Array.isArray(images) && images.length > 0

  const handlePrev = (e) => {
    e.stopPropagation()
    e.preventDefault()
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNext = (e) => {
    e.stopPropagation()
    e.preventDefault()
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX)
    setTouchStartY(e.touches[0].clientY)
  }

  const handleTouchEnd = (e) => {
    if (touchStartX === null || touchStartY === null) return
    const touchEndX = e.changedTouches[0].clientX
    const touchEndY = e.changedTouches[0].clientY
    const deltaX = touchStartX - touchEndX
    const deltaY = touchStartY - touchEndY

    // Pastikan swipe horizontal lebih dominan daripada scroll vertikal
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 35) {
      if (hasImages && images.length > 1) {
        if (deltaX > 0) {
          // Geser ke kiri -> gambar berikutnya
          setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
        } else {
          // Geser ke kanan -> gambar sebelumnya
          setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
        }
      }
    }
    setTouchStartX(null)
    setTouchStartY(null)
  }

  // Jika belum ada gambar, tampilkan mockup placeholder yang proporsional dan rapi
  if (!hasImages) {
    return (
      <div
        onClick={onOpenModal}
        className={`w-full ${
          inModal ? 'aspect-video' : 'aspect-[16/10]'
        } rounded-xl overflow-hidden relative bg-zinc-100/80 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-800 flex flex-col justify-between p-3.5 select-none transition-all duration-200 group/placeholder ${
          onOpenModal ? 'cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-700' : ''
        }`}
      >
        {/* Mock window bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
            preview.png
          </span>
        </div>

        {/* Center icon & message */}
        <div className="flex flex-col items-center justify-center my-auto py-2">
          <div className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-400 dark:text-zinc-500 shadow-xs group-hover/placeholder:scale-105 group-hover/placeholder:text-brand dark:group-hover/placeholder:text-blue-400 transition-all">
            <ImageIcon className="w-4 h-4" />
          </div>
          <p className="mt-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Dokumentasi & Screenshot
          </p>
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
            {onOpenModal ? 'Klik untuk melihat rincian' : 'Belum ada gambar'}
          </span>
        </div>

        <div className="h-2" />
      </div>
    )
  }

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`w-full ${
        inModal ? 'aspect-video' : 'aspect-[16/10]'
      } rounded-xl overflow-hidden relative bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 group/slider select-none`}
    >
      {/* Gambar Aktif */}
      <img
        key={currentIndex}
        src={images[currentIndex]}
        alt={`${title} - tangkapan layar ${currentIndex + 1}`}
        className={`w-full h-full ${
          inModal ? 'object-contain object-center' : 'object-cover object-top'
        } transition-transform duration-300 group-hover/slider:scale-[1.01] cursor-pointer`}
        onClick={onOpenModal || (() => window.open(images[currentIndex], '_blank'))}
        loading="lazy"
      />

      {/* Badge Penghitung (contoh: 1 / 3) */}
      {images.length > 1 && (
        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-zinc-950/70 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider pointer-events-none border border-white/10 shadow-xs">
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {/* Tombol Navigasi Kiri & Kanan (Hanya jika gambar > 1) */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto dokumentasi sebelumnya"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950/70 hover:bg-zinc-900 active:scale-95 text-white backdrop-blur-md flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover/slider:opacity-100 transition-all border border-white/10 shadow-md focus:opacity-100 z-10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto dokumentasi selanjutnya"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950/70 hover:bg-zinc-900 active:scale-95 text-white backdrop-blur-md flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover/slider:opacity-100 transition-all border border-white/10 shadow-md focus:opacity-100 z-10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Titik Indikator (Dots) */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-1 rounded-full bg-zinc-950/60 backdrop-blur-md border border-white/10 z-10">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setCurrentIndex(idx)
                }}
                aria-label={`Buka gambar ke-${idx + 1}`}
                className={`transition-all duration-200 rounded-full h-1.5 ${
                  currentIndex === idx
                    ? 'w-4 bg-brand dark:bg-blue-400'
                    : 'w-1.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      )}

      {/* Tombol Perbesar / Buka Gambar Baru (Khusus di dalam Modal) */}
      {inModal && (
        <a
          href={images[currentIndex]}
          target="_blank"
          rel="noreferrer"
          className="absolute top-2.5 left-2.5 p-1.5 rounded-lg bg-zinc-950/70 hover:bg-zinc-900 text-white backdrop-blur-md border border-white/10 transition text-xs flex items-center gap-1"
          title="Buka gambar resolusi penuh di tab baru"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="text-[10px] hidden sm:inline">Perbesar</span>
        </a>
      )}
    </div>
  )
}

const projectsData = [
  {
    id: 'kontraktor',
    title: 'DIGITAPRODA (Sistem Manajemen Kontraktor)',
    subtitle: 'Manajemen Proyek Lapangan & Laporan Kontraktor',
    category: 'Full-Stack Web',
    year: '2025',
    images: [
      '/projects/digitaproda-1.jpg',
      '/projects/digitaproda-2.jpg',
      '/projects/digitaproda-3.jpg',
      '/projects/digitaproda-4.png',
      '/projects/digitaproda-5.png',
    ],
    overview:
      'Aplikasi web manajemen proyek yang dirancang untuk membantu pencatatan progres pekerjaan, aktivitas tim kontraktor, dan rekapitulasi data di lapangan. Dibangun secara kolaboratif bersama tim menggunakan framework Laravel.',
    role: 'Kolaborasi Tim (Web & Backend Logic)',
    achievements: [
      'Pembangunan modul pengelolaan data proyek dan pelaporan progres lapangan.',
      'Perancangan struktur tabel database relasional menggunakan MySQL.',
      'Penerapan validasi input form untuk meminimalkan anomali pencatatan berkas proyek.',
    ],
    stack: ['Laravel', 'PHP', 'Blade', 'MySQL', 'Tailwind CSS'],
    repoLink: 'https://github.com/fikrihidyat25/kontraktor',
  },
  {
    id: 'findly',
    title: 'Findly (Lost & Found Web Platform)',
    subtitle: 'Platform Pencarian & Pelaporan Barang Hilang',
    category: 'Full-Stack Web',
    year: '2024',
    images: [
      '/projects/findly-1.jpg',
      '/projects/findly-2.jpg',
      '/projects/findly-3.jpg',
    ],
    overview:
      'Platform berbasis web yang memfasilitasi pengguna untuk memposting laporan kehilangan maupun penemuan barang di area sekitar. Proyek ini dikerjakan saat mengikuti program pelatihan web programmer dengan fokus pada arsitektur Next.js dan Supabase.',
    role: 'Full-Stack Developer (Program Pelatihan)',
    achievements: [
      'Pembuatan fitur publikasi dan penelusuran barang berdasarkan kategori serta lokasi.',
      'Integrasi backend Supabase untuk autentikasi pengguna dan penyimpanan data terpusat.',
      'Penyusunan antarmuka yang responsif untuk kenyamanan akses melalui perangkat mobile dan desktop.',
    ],
    stack: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    repoLink: 'https://github.com/fikrihidyat25/findly',
  },
  {
    id: 'toko-bangunan',
    title: 'Katalog & Web Toko Bangunan',
    subtitle: 'Katalog Produk Material Bangunan Berbasis Web',
    category: 'Full-Stack Web',
    year: '2024',
    images: [],
    overview:
      'Website yang dikembangkan atas permintaan pemilik usaha toko bangunan untuk menampilkan katalog material, informasi spesifikasi produk, dan mempermudah pelanggan memeriksa ketersediaan barang secara online.',
    role: 'Solo Developer (Freelance / Permintaan Klien)',
    achievements: [
      'Penyusunan modul katalog produk material bangunan beserta kategorisasi barang.',
      'Penghubungan antarmuka Next.js ke database Supabase untuk pembaruan data produk.',
      'Desain tampilan yang rapi dan mudah dinavigasi oleh pelanggan umum.',
    ],
    stack: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    repoLink: 'https://github.com/fikrihidyat25/nextjstokobangunan',
  },
  {
    id: 'sim-pkl',
    title: 'SIM-PKL (Sistem Informasi Magang / PKL)',
    subtitle: 'Sistem Administrasi Magang & Log Harian Mahasiswa',
    category: 'Full-Stack Web',
    year: '2024',
    images: [],
    overview:
      'Aplikasi web pengelolaan praktik kerja lapangan yang dikembangkan untuk mendukung kebutuhan sistem skripsi klien. Mencakup alur registrasi peserta, pencatatan logbook harian, dan evaluasi kegiatan magang.',
    role: 'Backend & Full-Stack Developer (Proyek Klien Skripsi)',
    achievements: [
      'Pembangunan alur pendaftaran, pencatatan jurnal harian, dan verifikasi berkas magang.',
      'Penerapan autentikasi dan pemisahan hak akses antara admin, pembimbing, dan mahasiswa.',
      'Struktur kode modular berbasis framework Laravel dengan database MySQL.',
    ],
    stack: ['Laravel', 'PHP', 'Blade', 'MySQL', 'Bootstrap'],
    repoLink: 'https://github.com/fikrihidyat25/sim-pkl',
  },
  {
    id: 'flutter-laravel',
    title: 'Aplikasi Mobile & RESTful API Kominfo',
    subtitle: 'Aplikasi Mobile Flutter Terhubung Backend Laravel',
    category: 'Mobile & API',
    year: '2025',
    images: [],
    overview:
      'Proyek yang dikerjakan selama masa magang di Dinas Komunikasi dan Informatika (Kominfo). Mengembangkan antarmuka aplikasi mobile menggunakan Flutter yang terhubung dengan backend RESTful API berbasis Laravel.',
    role: 'Software Engineering Intern (Dinas Kominfo)',
    achievements: [
      'Pembangunan komponen antarmuka aplikasi mobile Flutter yang responsif dan konsisten.',
      'Integrasi endpoint RESTful API Laravel untuk pertukaran data secara terstruktur.',
      'Pengujian pengiriman parameter request dan parsing respons JSON menggunakan Postman.',
    ],
    stack: ['Flutter', 'Dart', 'Laravel API', 'RESTful API', 'Postman', 'MySQL'],
    repoLink: 'https://github.com/fikrihidyat25/flutter-laravel',
  },
  {
    id: 'trenblur',
    title: 'Tren Blur Foto (Image Processing Script)',
    subtitle: 'Tool Python untuk Efek Blur Foto Otomatis',
    category: 'Python & Script',
    year: '2024',
    images: [],
    overview:
      'Program Python sederhana untuk menerapkan efek blur otomatis pada foto dan gambar, terinspirasi dari tren efek visual di media sosial. Menggunakan teknik manipulasi citra digital dasar untuk menghasilkan gambar dengan gaya tertentu.',
    role: 'Creator & Developer',
    achievements: [
      'Automasi pemrosesan file gambar lokal dengan pustaka manipulasi citra Python.',
      'Pengaturan parameter tingkat keburaman (blur intensity) secara fleksibel.',
      'Eksplorasi script automasi ringan untuk kebutuhan pengolahan konten visual.',
    ],
    stack: ['Python', 'OpenCV / PIL', 'Image Processing', 'Automation Script'],
    repoLink: 'https://github.com/fikrihidyat25/trenblur',
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeCategory, setActiveCategory] = useState('Semua')

  const categories = ['Semua', 'Full-Stack Web', 'Mobile & API', 'Python & Script']

  const filteredProjects =
    activeCategory === 'Semua'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedProject])

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 lg:py-20 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 transition-colors"
      data-aos="fade-up"
    >
      <div className="container-max">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight">
              Portofolio Proyek
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Kumpulan proyek berbasis web, aplikasi mobile, dan script automasi nyata yang pernah saya kerjakan, baik proyek tim, magang di instansi, maupun pesanan klien.
            </p>
          </div>

          <a
            href="https://github.com/fikrihidyat25"
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-brand dark:hover:text-blue-400 transition py-2 px-1 self-start md:self-auto focus-visible:ring-2 focus-visible:ring-brand rounded-md"
          >
            <FolderGit2 className="w-4 h-4" />
            <span>Lihat Profil GitHub</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
          </a>
        </div>

        {/* Filter Pills with min 44px tap targets */}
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

        {/* Projects Grid: 1 col on mobile, 2 col on tablet, 3 col on desktop */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-900/60 hover:bg-white dark:hover:bg-zinc-900 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between min-w-0 w-full"
            >
              <div>
                {/* Media Container: Slider Screenshot Proyek */}
                <div className="mb-4">
                  <ProjectImageSlider
                    images={project.images}
                    title={project.title}
                    onOpenModal={() => setSelectedProject(project)}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{project.year}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-100 tracking-tight leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-brand dark:text-blue-400 mt-1">{project.subtitle}</p>

                <p className="mt-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                  {project.overview}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white dark:bg-zinc-800/90 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-zinc-200/70 dark:border-zinc-800 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100 hover:text-brand dark:hover:text-blue-400 transition py-2 px-1 focus-visible:ring-2 focus-visible:ring-brand rounded-md"
                >
                  <Layers className="w-4 h-4 text-brand dark:text-blue-400" />
                  <span>Rincian Fitur</span>
                </button>

                <a
                  href={project.repoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition py-2 px-2"
                  aria-label={`Buka repositori GitHub ${project.title}`}
                >
                  <span>Repositori</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Modal Detail Proyek (Portaled to document.body for flawless mobile stacking & full-screen view) */}
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {selectedProject && (
                <div
                  className="fixed inset-0 z-[100] bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
                  onClick={() => setSelectedProject(null)}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="modal-title"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white dark:bg-zinc-900 rounded-2xl max-w-xl w-full p-5 sm:p-7 shadow-2xl max-h-[90dvh] overflow-y-auto border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                      <div>
                        <span className="text-xs font-semibold px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                          {selectedProject.category}
                        </span>
                        <h3 id="modal-title" className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 mt-2">
                          {selectedProject.title}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Peran: {selectedProject.role}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="w-11 h-11 rounded-xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition focus-visible:ring-2 focus-visible:ring-brand shrink-0"
                        aria-label="Tutup jendela rincian proyek"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Galeri Slider di dalam Modal */}
                    {selectedProject.images && selectedProject.images.length > 0 && (
                      <div className="mt-4">
                        <ProjectImageSlider
                          images={selectedProject.images}
                          title={selectedProject.title}
                          inModal={true}
                        />
                      </div>
                    )}

                    <div className="mt-5 space-y-4">
                      <div>
                        <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-200 uppercase tracking-wider">
                          Deskripsi Proyek
                        </h4>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                          {selectedProject.overview}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-200 uppercase tracking-wider">
                          Cakupan Pekerjaan & Fitur
                        </h4>
                        <div className="mt-2 space-y-2">
                          {selectedProject.achievements.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                              <CheckCircle className="w-4 h-4 text-brand dark:text-blue-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-200 uppercase tracking-wider">
                          Teknologi yang Digunakan
                        </h4>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {selectedProject.stack.map((s) => (
                            <span
                              key={s}
                              className="text-xs font-medium px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="min-h-[44px] w-full sm:w-auto px-4 py-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition flex items-center justify-center"
                      >
                        Tutup
                      </button>
                      <a
                        href={selectedProject.repoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-brand dark:hover:bg-blue-600 text-white text-sm font-medium transition"
                      >
                        <span>Buka Repositori GitHub</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </div>
    </section>
  )
}
