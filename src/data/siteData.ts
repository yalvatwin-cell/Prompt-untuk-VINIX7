import { NewsArticle, PageRoute, ProjectItem } from '../types';

export const ASSETS = {
  heroHome: '/assets/vinix7/hero_home.jpg',
  dashboardAnalytics: '/assets/vinix7/dashboard_analytics.jpg',
  dashboardAnalyticsWide: '/assets/vinix7/dashboard_analytics_wide.jpg',
  officeMeeting: '/assets/vinix7/office_meeting.jpg',
  leadershipPortrait: '/assets/vinix7/leadership_portrait.jpg',
  webDevWoman: '/assets/vinix7/web_dev_woman.jpg',
  edtechMentoring: '/assets/vinix7/edtech_mentoring.jpg',
  aiAnalyticsWoman: '/assets/vinix7/ai_analytics_woman.jpg',
  lmsLaptopTablet: '/assets/vinix7/lms_laptop_tablet.jpg',
  newsConference: '/assets/vinix7/news_conference.jpg',
} as const;

export const STRATEGIC_PILLARS: {
  id: string;
  badge: string;
  title: string;
  description: string;
  stack: string;
  ctaLabel: string;
  route: PageRoute;
}[] = [
  {
    id: 'web',
    badge: '01 • Rekayasa Perangkat Lunak',
    title: 'Pengembangan Website & Sistem Korporat',
    description:
      'Perancangan arsitektur web berkecepatan tinggi, portal layanan terintegrasi, sistem manajemen pembelajaran (LMS), hingga aplikasi web kustom dengan standar keamanan enterprise.',
    stack: 'Next.js • React • Cloud Architecture',
    ctaLabel: 'Pelajari Pengembangan Web',
    route: 'web-dev',
  },
  {
    id: 'education',
    badge: '02 • Pengembangan SDM',
    title: 'Edukasi Digital & Program Magang',
    description:
      'Program Magang & Studi Independen Bersertifikat (MSIB) serta Global Internship bersama praktisi industri berpengalaman 10–15 tahun.',
    stack: 'MSIB • Global Internship • 20 Divisi',
    ctaLabel: 'Jelajahi Program Edukasi',
    route: 'education',
  },
  {
    id: 'ai',
    badge: '03 • Riset Terapan',
    title: 'AI & Inovasi Otomasi Bisnis',
    description:
      'Implementasi model Machine Learning, analisis data berskala besar, dan sistem RAG Chatbot untuk efisiensi operasional perusahaan.',
    stack: 'Python • RAG Chatbot • Looker & Power BI',
    ctaLabel: 'Lihat Solusi AI',
    route: 'ai-innovation',
  },
];

export const HOME_NEWS: NewsArticle[] = [
  {
    id: 'beasiswa-msib-batch-6',
    featured: true,
    badge: 'Sorotan Utama',
    date: '9 Desember 2026',
    readTime: '4 Menit Baca',
    categoryLabel: 'Program MSIB',
    filterCategory: 'Edukasi',
    title: 'Pembukaan Beasiswa MSIB Batch 6 VINIX7 untuk Mahasiswa Indonesia',
    summary:
      'Sebelas bidang posisi strategis mulai dari AI Engineer hingga Cybersecurity Penetration Tester dibuka untuk periode 2027.',
    image: ASSETS.newsConference,
    imageAlt: 'Konferensi Tech Innovate Forum Jakarta bersama pembicara utama',
    body: [
      'PT. VINIX SEVEN AURUM (VINIX7) secara resmi membuka pendaftaran program Magang & Studi Independen Bersertifikat (MSIB) Batch 6 untuk periode 2027 bagi mahasiswa aktif di seluruh Indonesia.',
      'Pada angkatan ini, sebelas posisi strategis dibuka dengan kurikulum 900 jam berbasis proyek nyata industri—mencakup AI Engineer, Data Scientist, Full-Stack Web Developer, Cybersecurity Penetration Tester, hingga Financial Market Analyst.',
      'Seluruh peserta dibimbing langsung oleh mentor praktisi senior berpengalaman 10–15 tahun dengan sistem kerja fleksibel serta peluang konversi hingga 20 SKS dari perguruan tinggi mitra.',
    ],
  },
  {
    id: 'kolaborasi-monash-warwick',
    date: '24 November 2026',
    readTime: '3 Menit Baca',
    categoryLabel: 'Kemitraan Global',
    filterCategory: 'Kemitraan',
    title: 'Kolaborasi Riset Global Internship bersama Monash University & Warwick',
    summary:
      'Mendorong publikasi ilmiah bereputasi internasional melalui proyek riset lintas negara bagi talenta muda Indonesia.',
    body: [
      'VINIX7 memperluas jejaring riset internasional melalui program Global Internship yang menghubungkan mahasiswa berprestasi Indonesia dengan tim pembimbing dari Monash University, University of Warwick, dan Universitas Gadjah Mada.',
      'Peserta terlibat langsung dalam perumusan metodologi riset terapan, pengolahan data lintas sektor, dan penyusunan manuskrip ilmiah yang ditargetkan terbit pada jurnal bereputasi internasional.',
    ],
  },
  {
    id: 'penerapan-rag-korporasi',
    date: '10 November 2026',
    readTime: '5 Menit Baca',
    categoryLabel: 'Teknologi & AI',
    filterCategory: 'Teknologi',
    title: 'Penerapan Arsitektur RAG untuk Efisiensi Layanan Informasi Korporasi',
    summary:
      'Studi implementasi asisten pengetahuan internal yang memangkas waktu pencarian dokumen hingga 68% di lingkungan perusahaan.',
    body: [
      'Tim AI & Inovasi VINIX7 menerapkan arsitektur Retrieval-Augmented Generation (RAG) pada repositori SOP, kontrak, dan dokumentasi layanan internal mitra korporasi.',
      'Dengan mekanisme sitasi sumber yang terverifikasi dan kontrol hak akses dokumen berbasis peran, waktu pencarian informasi internal berhasil dipangkas hingga 68% sembari menjaga akurasi jawaban.',
    ],
  },
];

export const ALL_NEWS: NewsArticle[] = [
  {
    ...HOME_NEWS[0],
    title: 'Peluang Beasiswa MSIB 2027 VINIX7 Batch 6 Resmi Dibuka untuk Mahasiswa Indonesia',
    summary:
      'Membuka 11 bidang posisi strategis dari AI Engineer hingga Cybersecurity Penetration Tester dengan sistem kerja fleksibel dan peluang karier berbayar.',
  },
  {
    ...HOME_NEWS[1],
    summary:
      'Program magang riset internasional yang membuka akses publikasi jurnal bereputasi bagi mahasiswa Indonesia.',
  },
  {
    id: 'transformasi-talenta-data',
    date: '12 November 2026',
    readTime: '4 Menit Baca',
    categoryLabel: 'Data Science',
    filterCategory: 'Edukasi',
    title: 'Transformasi Talenta Data melalui Studi Independen Berbasis Proyek',
    summary:
      'Bagaimana mahasiswa Universitas Sebelas Maret mengolah ribuan data riil menjadi portofolio profesional siap kerja.',
    body: [
      'Melalui pendekatan CRISP-DM dan studi kasus riil, peserta Studi Independen VINIX7 mempelajari siklus pengolahan data secara menyeluruh—mulai dari pembersihan data, eksplorasi statistik, hingga penyajian dasbor eksekutif.',
      'Portofolio berbasis proyek terukur menjadi pembeda utama lulusan saat memasuki proses rekrutmen industri teknologi dan keuangan.',
    ],
  },
  {
    id: 'efisiensi-chatbot-rag-ritel',
    date: '2 November 2026',
    readTime: '4 Menit Baca',
    categoryLabel: 'AI & Inovasi',
    filterCategory: 'Teknologi',
    title: 'Mengukur Efisiensi Chatbot RAG pada Operasional Ritel Modern',
    summary:
      'Studi kasus implementasi asisten pengetahuan berbasis dokumen internal untuk mempercepat respons layanan.',
    body: [
      'Integrasi katalog inventaris dan FAQ resmi ke dalam pipeline RAG memungkinkan tim layanan pelanggan ritel merespons pertanyaan ketersediaan produk secara akurat dalam hitungan detik.',
      'Pendekatan ini menurunkan beban tiket berulang secara signifikan dan menjaga konsistensi informasi di seluruh kanal layanan.',
    ],
  },
  {
    id: 'pengujian-penetrasi-berkala',
    date: '18 Oktober 2026',
    readTime: '5 Menit Baca',
    categoryLabel: 'Keamanan Siber',
    filterCategory: 'Teknologi',
    title: 'Pentingnya Pengujian Penetrasi Berkala untuk Portal Layanan Publik',
    summary:
      'Langkah preventif tim Red Team VINIX7 dalam mengidentifikasi celah keamanan sebelum aplikasi dirilis ke publik.',
    body: [
      'Pengujian penetrasi berbasis standar OWASP Top 10 dan ISO 27001 membantu organisasi menemukan kerentanan autentikasi, API, dan konfigurasi server lebih awal.',
      'Setiap audit ditutup dengan laporan prioritas risiko serta panduan remediasi teknis yang langsung dapat dieksekusi oleh tim engineer.',
    ],
  },
  {
    id: 'pertumbuhan-talenta-asia-tenggara',
    date: '5 Oktober 2026',
    readTime: '3 Menit Baca',
    categoryLabel: 'Korporasi',
    filterCategory: 'Kemitraan',
    title: 'VINIX7 Perkuat Ekosistem Edutech & Pertumbuhan Talenta Asia Tenggara',
    summary:
      'Ekspansi tim rekayasa dan operasional mencapai lebih dari 1.150 talenta dengan fokus kualitas pendidikan berkelanjutan.',
    body: [
      'Didukung oleh 20 divisi keahlian digital dan jaringan 500+ alumni yang terserap di industri, VINIX7 terus memperkuat kolaborasi lintas universitas dan korporasi di kawasan Asia Tenggara.',
      'Investasi difokuskan pada kurikulum aplikatif, infrastruktur LMS, serta riset AI terapan yang berdampak sosial nyata.',
    ],
  },
  {
    id: 'arsitektur-sistem-desain',
    date: '21 September 2026',
    readTime: '4 Menit Baca',
    categoryLabel: 'Rekayasa Web',
    filterCategory: 'Teknologi',
    title: 'Arsitektur Sistem Desain untuk Konsistensi Produk Digital Korporat',
    summary:
      'Bagaimana token desain dan komponen terstandar mempercepat peluncuran situs web perusahaan multi-halaman.',
    body: [
      'Penerapan token warna, tipografi, dan komponen modular memastikan seluruh halaman perusahaan tampil konsisten pada desktop, tablet, maupun smartphone.',
      'Sistem desain terstandar juga memangkas waktu pengembangan fitur baru sekaligus mempermudah pemeliharaan jangka panjang oleh tim internal.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'analitik-properti-jabodetabek',
    featured: true,
    badge: 'Studi Kasus Utama',
    categoryLabel: 'AI & Analitik Data',
    filterCategory: 'AI & Data',
    title: 'Platform Analitik Pasar Properti Jabodetabek',
    summary:
      'Pengembangan dasbor intelijen bisnis dan model prediktif untuk menganalisis 11.338 daftar properti di wilayah Jabodetabek guna membantu keputusan investasi berbasis data.',
    meta: '11.338 Data Listing • Looker + Python',
    metrics: [
      { value: '11.338', label: 'Data Listing Terproses' },
      { value: 'Looker + Python', label: 'Arsitektur Analitik' },
    ],
    image: ASSETS.dashboardAnalyticsWide,
    imageAlt: 'Dasbor analitik performa pada layar laptop di meja kerja modern',
    details: {
      client: 'Riset Terapan & Mitra Sektor Properti',
      year: '2026',
      highlights: [
        'Pengumpulan, pembersihan, dan normalisasi 11.338 data listing properti Jabodetabek',
        'Pemodelan regresi dan evaluasi faktor penentu harga menggunakan Python & CRISP-DM',
        'Visualisasi dasbor eksekutif interaktif menggunakan Looker Studio',
      ],
      outcome:
        'Memberikan pemetaan harga pasar yang objektif serta mempermudah analisis perbandingan kawasan bagi pengambil keputusan investasi.',
    },
  },
  {
    id: 'vinix7-lms',
    categoryLabel: 'EDUKASI DIGITAL & WEB',
    filterCategory: 'Edukasi',
    title: 'Vinix7 LMS — Portal Pembelajaran 900 Jam',
    summary:
      'Sistem manajemen pembelajaran terintegrasi untuk program MSIB nasional dengan fitur logbook otomatis, verifikasi internasional, dan evaluasi 20 divisi keahlian.',
    meta: 'lms.vinix7.id • 1.000+ Pengguna Aktif',
    image: ASSETS.lmsLaptopTablet,
    imageAlt: 'Portal Vinix7 LMS ditampilkan pada laptop dan tablet',
    details: {
      client: 'PT. VINIX SEVEN AURUM (Internal & Mitra Kampus)',
      year: '2026',
      highlights: [
        'Pengelolaan logbook otomatis dan evaluasi 11 kompetensi inti industri',
        'Akses materi terstruktur lintas 20 divisi keahlian untuk ribuan peserta aktif',
        'Ketersediaan sistem (uptime) 99,94% sepanjang periode pelaksanaan program',
      ],
      outcome:
        'Mempermudah pemantauan perkembangan peserta oleh mentor dan dosen pembimbing kampus serta mempercepat proses pelaporan akhir MSIB.',
    },
  },
  {
    id: 'portal-korporat-properti',
    categoryLabel: 'PENGEMBANGAN WEBSITE',
    filterCategory: 'Website',
    title: 'Portal Korporat & CMS Mandiri Sektor Properti',
    summary:
      'Perancangan website perusahaan dengan CMS kustom yang memungkinkan tim pemasaran memperbarui katalog unit secara mandiri dan meningkatkan konversi prospek.',
    meta: '+265% Pertumbuhan Trafik Organik',
    image: ASSETS.webDevWoman,
    imageAlt: 'Pengembang web membangun portal korporat di laptop',
    details: {
      client: 'Mitra Pengembang Properti Nasional',
      year: '2026',
      highlights: [
        'Arsitektur front-end berkecepatan tinggi dengan optimasi SEO semantik',
        'Panel CMS mandiri untuk pengelolaan katalog unit, artikel, dan galeri',
        'Formulir penangkapan prospek terintegrasi dengan notifikasi tim penjualan',
      ],
      outcome:
        'Trafik pencarian organik meningkat hingga 265% dan waktu pembaruan konten internal berkurang secara drastis.',
    },
  },
  {
    id: 'sistem-pemesanan-ritel-rag',
    categoryLabel: 'AI & OTOMASI',
    filterCategory: 'AI & Data',
    title: 'Sistem Pemesanan Ritel, QRIS & Chatbot RAG',
    summary:
      'Aplikasi web komersial dengan integrasi pembayaran QRIS instan dan asisten pelanggan berbasis RAG yang menjawab ketersediaan stok secara akurat.',
    meta: 'Otomasi Layanan 24/7',
    image: ASSETS.aiAnalyticsWoman,
    imageAlt: 'Analis memantau sistem otomasi dan dasbor AI di monitor ganda',
    details: {
      client: 'Mitra Jaringan Ritel Modern',
      year: '2025–2026',
      highlights: [
        'Checkout web responsif dengan verifikasi pembayaran QRIS secara instan',
        'Chatbot pelanggan berbasis RAG yang terhubung langsung ke basis data stok & FAQ',
        'Dasbor pemantauan transaksi harian dan tren produk terlaris',
      ],
      outcome:
        'Layanan informasi ketersediaan produk beroperasi otomatis 24/7 dengan akurasi jawaban yang konsisten.',
    },
  },
  {
    id: 'audit-keamanan-red-team',
    categoryLabel: 'RISET & KEAMANAN SIBER',
    filterCategory: 'Edukasi',
    title: 'Audit Keamanan & Simulasi Red Team Korporat',
    summary:
      'Pengujian penetrasi dan asesmen kerentanan aplikasi web serta API untuk memastikan kepatuhan keamanan infrastruktur digital mitra.',
    meta: 'Standar OWASP & ISO 27001',
    image: ASSETS.edtechMentoring,
    imageAlt: 'Tim keamanan siber dan mentor berdiskusi di ruang kolaborasi',
    details: {
      client: 'Mitra Teknologi & Institusi Pendidikan',
      year: '2025–2026',
      highlights: [
        'Simulasi serangan terkendali pada portal web dan endpoint API produksi',
        'Pemetaan risiko kerentanan mengacu pada OWASP Top 10 dan kontrol ISO 27001',
        'Pendampingan remediasi teknis bersama tim pengembang internal mitra',
      ],
      outcome:
        'Seluruh celah kritikal dan tinggi berhasil ditutup sebelum rilis skala penuh kepada pengguna publik.',
    },
  },
];

export const DIVISION_GROUPS = [
  {
    title: 'Rekayasa & Data',
    items: [
      'Web & UI/UX Developer',
      'Python Data Science & AI',
      'Python Machine Learning',
      'Data Analyst & Power BI',
      'Education Technology',
    ],
  },
  {
    title: 'Keamanan Siber',
    items: [
      'Cybersecurity Red Team',
      'Penetration Tester',
      'Digital Forensic Investigator',
      'Ethical Hacker',
      'Tech Law & Legal Auditor',
    ],
  },
  {
    title: 'Bisnis & Keuangan',
    items: [
      'Company Valuation & Banking',
      'Asset & Liabilities Management',
      'Financial Market Analyst',
      'Supply Chain & Project Mgmt',
      'Human Resources Analyst',
    ],
  },
  {
    title: 'Pemasaran & PR',
    items: [
      'Brand Design & Marketing',
      'Digital Marketing Strategist',
      'Digital Public Diplomacy',
      'Public Relations & Event',
      'Digital Business & CRM',
    ],
  },
];

export const FAQS = [
  {
    question: 'Berapa lama proses konsultasi awal?',
    answer:
      'Sesi penemuan kebutuhan berlangsung 30–45 menit secara daring maupun tatap muka di Yogyakarta, diikuti proposal teknis dalam 3 hari kerja.',
  },
  {
    question: 'Bagaimana kampus bermitra untuk MSIB?',
    answer:
      'Perguruan tinggi dapat mengajukan MoU atau sosialisasi MBKM bersama Kepala Program kami untuk konversi hingga 20 SKS.',
  },
  {
    question: 'Apakah tersedia dukungan pasca-rilis?',
    answer:
      'Ya, seluruh proyek pengembangan website dan AI dilengkapi SLA pemeliharaan, pemantauan keamanan, dan pelatihan tim internal.',
  },
];

export const PARTNER_NAMES = [
  'Kemdikbudristek RI',
  'Universitas Gadjah Mada',
  'Monash University',
  'University of Warwick',
  'Universitas Sumatera Utara',
];

export const TECH_STACK_NAMES = [
  'Next.js & React',
  'TypeScript',
  'Tailwind CSS',
  'REST & GraphQL API',
  'PostgreSQL',
  'Cloud Security',
];
