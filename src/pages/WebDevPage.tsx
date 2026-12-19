import { ArrowRight, Check, Database, Newspaper, ShieldCheck } from 'lucide-react';
import { ASSETS, TECH_STACK_NAMES } from '../data/siteData';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';
import { ServiceTabs } from '../components/ServiceTabs';

interface WebDevPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectTopic: (topic: string) => void;
}

const CAPABILITIES = [
  {
    icon: Newspaper,
    title: 'Website Perusahaan & CMS',
    description:
      'Desain editorial korporat dengan panel admin mandiri agar tim pemasaran mudah memperbarui berita dan portofolio.',
  },
  {
    icon: Database,
    title: 'Portal Layanan & LMS',
    description:
      'Sistem manajemen pembelajaran, registrasi peserta, sertifikasi digital, dan integrasi pembayaran QRIS.',
  },
  {
    icon: ShieldCheck,
    title: 'Audit Keamanan & SEO',
    description:
      'Pengujian penetrasi oleh tim Red Team internal serta optimasi struktur semantik untuk visibilitas mesin pencari.',
  },
];

const PACKAGES = [
  {
    tier: 'CORPORATE PRESENCE',
    title: 'Profil Perusahaan Profesional',
    description:
      'Ideal untuk korporasi, institusi pendidikan, dan B2B yang membutuhkan citra digital modern.',
    features: [
      'Hingga 10 Halaman Desain Kustom',
      'CMS Berita & Portofolio',
      'Optimasi Kecepatan & SEO Dasar',
    ],
    cta: 'Diskusikan Kebutuhan',
    highlighted: false,
    topic: 'Pengembangan Website Korporat',
  },
  {
    tier: 'ENTERPRISE PORTAL',
    badge: 'Paling Diminati',
    title: 'Portal Bisnis & Sistem Terintegrasi',
    description:
      'Untuk organisasi dengan alur kerja multi-peran, dasbor analitik, dan integrasi API pihak ketiga.',
    features: [
      'Arsitektur Full-Stack & Database',
      'Autentikasi & Manajemen Hak Akses',
      'Audit Keamanan Penetration Testing',
    ],
    cta: 'Jadwalkan Konsultasi',
    highlighted: true,
    topic: 'Pengembangan Website Korporat',
  },
  {
    tier: 'CUSTOM WEB & AI',
    title: 'Platform Kustom & Otomasi AI',
    description:
      'Pengembangan produk digital skala penuh dengan dukungan tim engineer dedikasi.',
    features: [
      'Integrasi Chatbot RAG / Machine Learning',
      'SLA Pemeliharaan & Pemantauan 24/7',
      'Transfer Pengetahuan Tim Internal',
    ],
    cta: 'Minta Penawaran Kustom',
    highlighted: false,
    topic: 'Implementasi AI & Otomasi Data',
  },
];

export function WebDevPage({ onNavigate, onSelectTopic }: WebDevPageProps) {
  const handlePackageClick = (topic: string) => {
    onSelectTopic(topic);
    onNavigate('contact');
  };

  return (
    <div>
      {/* 1. Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1216px] px-5 pt-10 pb-16 sm:px-6 lg:px-8 lg:pb-20 xl:px-0">
          <ServiceTabs active="web-dev" onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#FDC425] px-4 py-1.5 text-[12px] font-bold text-[#001A53]">
                Rekayasa Web &amp; UI/UX
              </span>
              <h1 className="mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[46px] lg:text-[52px]">
                Pengembangan Website Korporat &amp; Aplikasi Web Skalabel
              </h1>
              <p className="mt-5 max-w-[520px] text-[16px] leading-[1.7] text-[#475569] sm:text-[17px]">
                Kami membangun situs web dan platform digital dengan desain
                antarmuka presisi, kecepatan muat tinggi, serta arsitektur kode
                yang siap berkembang bersama bisnis Anda.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handlePackageClick('Pengembangan Website Korporat')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#001A53] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
                >
                  <span>Konsultasi Proyek Web</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:border-[#001A53] hover:bg-[#F8F9FF]"
                >
                  Lihat Studi Kasus
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={ASSETS.webDevWoman}
                alt="Pengembang web merancang aplikasi korporat"
                className="aspect-[584/362] w-full rounded-[24px] shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tech Stack Strip */}
      <section className="border-y border-[#E6ECF7] bg-[#EFF4FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-7 sm:px-6 lg:px-8 xl:px-0">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="shrink-0 text-[12px] font-bold tracking-[0.06em] text-[#64748B] uppercase">
              Teknologi Utama
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {TECH_STACK_NAMES.map((tech) => (
                <span
                  key={tech}
                  className="text-[15px] font-bold whitespace-nowrap text-[#001A53]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Kapabilitas Rekayasa Menyeluruh */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
            Kapabilitas Rekayasa Menyeluruh
          </h2>
          <p className="mt-2.5 text-[15px] text-[#475569] sm:text-[16px]">
            Dari riset desain antarmuka hingga penerapan server produksi yang aman.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[20px] border border-[#E2E8F0] bg-white p-7 sm:p-8"
                >
                  <Icon className="h-6 w-6 text-[#001A53]" />
                  <h3 className="mt-4 text-[19px] font-extrabold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Paket Kemitraan Pengembangan Web */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="mx-auto max-w-[560px] text-center">
            <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
              Paket Kemitraan Pengembangan Web
            </h2>
            <p className="mt-3 text-[15px] text-[#475569] sm:text-[16px]">
              Pilih skema pengerjaan yang paling sesuai dengan skala organisasi
              Anda.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.tier}
                className={`flex flex-col justify-between rounded-[24px] p-8 sm:p-9 ${
                  pkg.highlighted
                    ? 'bg-[#001A53] text-white shadow-lg'
                    : 'border border-[#E2E8F0] bg-[#F8F9FF] text-[#0F172A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`text-[12px] font-bold tracking-[0.06em] uppercase ${
                        pkg.highlighted ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                      }`}
                    >
                      {pkg.tier}
                    </p>
                    {pkg.badge && (
                      <span className="rounded-full bg-[#FDC425] px-3 py-1 text-[11px] font-bold text-[#001A53]">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-4 text-[24px] leading-[1.2] font-extrabold ${
                      pkg.highlighted ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {pkg.title}
                  </h3>
                  <p
                    className={`mt-3 text-[14px] leading-[1.65] ${
                      pkg.highlighted ? 'text-[#CBD5E1]' : 'text-[#475569]'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-[14px] ${
                          pkg.highlighted ? 'text-white' : 'text-[#334155]'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.highlighted ? 'text-[#FDC425]' : 'text-[#001A53]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handlePackageClick(pkg.topic)}
                  className={`mt-8 w-full rounded-lg px-5 py-3.5 text-[14px] font-bold transition-colors ${
                    pkg.highlighted
                      ? 'bg-[#FDC425] text-[#001A53] hover:bg-[#ffcf48]'
                      : 'border border-[#CBD5E1] bg-white text-[#001A53] hover:border-[#001A53] hover:bg-[#EFF4FF]'
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
