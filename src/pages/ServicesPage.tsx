import {
  ArrowRight,
  CheckCircle2,
  PenTool,
  Rocket,
  SearchCheck,
  Users,
} from 'lucide-react';
import { ASSETS } from '../data/siteData';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';
import { ServiceTabs } from '../components/ServiceTabs';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
}

const SERVICE_BLOCKS: {
  kicker: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  route: PageRoute;
  image: string;
  imageAlt: string;
  reversed?: boolean;
}[] = [
  {
    kicker: '01 / PENGEMBANGAN WEBSITE',
    title: 'Website Korporat, Portal Bisnis & Aplikasi Web Kustom',
    description:
      'Kami merancang dan membangun infrastruktur web yang cepat, responsif, serta mudah dikelola oleh tim internal Anda—lengkap dengan sistem manajemen konten (CMS), integrasi API, dan standar keamanan siber.',
    bullets: [
      'Company Profile & Portal Enterprise',
      'Learning Management System (LMS) & Portal Akademik',
      'Pengujian Keamanan (Penetration Testing)',
    ],
    ctaLabel: 'Detail Pengembangan Website',
    route: 'web-dev',
    image: ASSETS.webDevWoman,
    imageAlt: 'Pengembang web sedang menulis kode aplikasi korporat di laptop',
  },
  {
    kicker: '02 / EDUKASI DIGITAL',
    title: 'Magang Bersertifikat, Studi Independen & Pelatihan Korporat',
    description:
      'Program pengembangan talenta digital berbasis proyek nyata selama 900 jam yang dirancang bersama praktisi industri senior untuk menjembatani kampus dan dunia kerja.',
    bullets: [
      'Program MSIB Mitra Resmi Kemdikbudristek',
      'Global Internship Program (Monash & Warwick)',
      'Sertifikasi Kompetensi & 20 Pilihan Divisi',
    ],
    ctaLabel: 'Detail Edukasi Digital',
    route: 'education',
    image: ASSETS.edtechMentoring,
    imageAlt: 'Sesi mentoring dan diskusi peserta program edukasi digital',
    reversed: true,
  },
  {
    kicker: '03 / AI & INOVASI',
    title: 'Kecerdasan Buatan Terapan, Otomasi & Analitik Data',
    description:
      'Membantu perusahaan mengolah data mentah menjadi keputusan strategis melalui model Machine Learning, dasbor Business Intelligence, dan asisten pengetahuan berbasis RAG.',
    bullets: [
      'Asisten Dokumen & Chatbot RAG Korporat',
      'Pemodelan Prediktif & Data Science',
      'Dasbor Intelijen Bisnis (Power BI & Looker)',
    ],
    ctaLabel: 'Detail AI & Inovasi',
    route: 'ai-innovation',
    image: ASSETS.aiAnalyticsWoman,
    imageAlt: 'Analis AI meninjau grafik analitik data di monitor ganda',
  },
];

const METHODOLOGY = [
  {
    icon: SearchCheck,
    title: '1. Audit & Riset',
    description:
      'Pemetaan kebutuhan bisnis, profil pengguna, serta kesiapan infrastruktur data yang sudah ada.',
  },
  {
    icon: PenTool,
    title: '2. Arsitektur & Desain',
    description:
      'Penyusunan cetak biru sistem, purwarupa antarmuka, dan kurikulum kompetensi yang terukur.',
  },
  {
    icon: Users,
    title: '3. Eksekusi & Pengujian',
    description:
      'Pengembangan iteratif disertai pengujian fungsional, keamanan siber, dan validasi pengguna.',
  },
  {
    icon: Rocket,
    title: '4. Peluncuran & Dukungan',
    description:
      'Implementasi ke produksi, pelatihan tim internal, serta pemeliharaan berkelanjutan.',
  },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* 1. Header + Tabs */}
      <section className="border-b border-[#EAEEF6] bg-white">
        <div className="mx-auto max-w-[1216px] px-5 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16 xl:px-0">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#E4ECFF] px-3.5 py-1.5 text-[12px] font-bold text-[#001A53]">
                Portofolio Layanan
              </span>
              <h1 className="mt-5 max-w-[680px] text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[46px] lg:text-[52px]">
                Solusi Terpadu untuk Akselerasi Bisnis &amp; Pengembangan SDM
              </h1>
              <p className="mt-5 max-w-[620px] text-[16px] leading-[1.68] text-[#475569] sm:text-[17px]">
                Kami menggabungkan kapabilitas rekayasa perangkat lunak, edukasi
                digital terakreditasi, dan inovasi kecerdasan buatan dalam satu
                ekosistem profesional.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[#FDC425] px-6 py-3.5 text-[14px] font-bold whitespace-nowrap text-[#001A53] transition-colors hover:bg-[#ffcf48]"
            >
              <span>Minta Proposal Layanan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-9">
            <ServiceTabs active="services" onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* 2. Alternating Service Blocks */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] space-y-16 px-5 py-16 sm:px-6 lg:space-y-24 lg:px-8 lg:py-24 xl:px-0">
          {SERVICE_BLOCKS.map((block) => (
            <div
              key={block.kicker}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={`lg:col-span-6 ${block.reversed ? 'lg:order-2' : ''}`}
              >
                <SafeImage
                  src={block.image}
                  alt={block.imageAlt}
                  className="aspect-[584/362] w-full rounded-[24px] shadow-sm"
                />
              </div>

              <div
                className={`lg:col-span-6 ${block.reversed ? 'lg:order-1' : ''}`}
              >
                <p className="text-[12px] font-bold tracking-[0.06em] text-[#001A53]">
                  {block.kicker}
                </p>
                <h2 className="mt-3 text-[28px] leading-[1.18] font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-[34px]">
                  {block.title}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#475569] sm:text-[16px]">
                  {block.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {block.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2.5 text-[14px] font-medium text-[#334155]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#001A53]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate(block.route)}
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#001A53] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
                >
                  <span>{block.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Metodologi Kerja Terstruktur */}
      <section className="border-t border-[#E6ECF7] bg-[#EFF4FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
            Metodologi Kerja Terstruktur
          </h2>
          <p className="mt-2.5 text-[15px] text-[#475569] sm:text-[16px]">
            Setiap proyek maupun program kemitraan dijalankan melalui empat tahap
            yang transparan.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-[20px] border border-[#E2E8F0] bg-white p-7"
                >
                  <Icon className="h-6 w-6 text-[#001A53]" />
                  <h3 className="mt-4 text-[18px] font-extrabold text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#475569]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
