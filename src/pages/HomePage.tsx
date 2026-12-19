import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  Lightbulb,
  Code2,
} from 'lucide-react';
import { ASSETS, HOME_NEWS, PARTNER_NAMES, STRATEGIC_PILLARS } from '../data/siteData';
import { NewsArticle, PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export function HomePage({ onNavigate, onSelectArticle }: HomePageProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const featuredPillar = STRATEGIC_PILLARS[featuredIndex];
  const secondaryPillars = STRATEGIC_PILLARS.filter((_, idx) => idx !== featuredIndex);

  const handlePrev = () => {
    setFeaturedIndex((prev) => (prev - 1 + STRATEGIC_PILLARS.length) % STRATEGIC_PILLARS.length);
  };

  const handleNext = () => {
    setFeaturedIndex((prev) => (prev + 1) % STRATEGIC_PILLARS.length);
  };

  const getPillarIcon = (id: string) => {
    if (id === 'education') return <GraduationCap className="h-5 w-5 text-[#001A53]" />;
    if (id === 'ai') return <Lightbulb className="h-5 w-5 text-[#001A53]" />;
    return <Code2 className="h-5 w-5 text-[#001A53]" />;
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1216px] px-5 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14 lg:pb-20 xl:px-0">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#FDC425] px-4 py-1.5 text-[12px] font-bold text-[#001A53]">
                PT. VINIX SEVEN AURUM
              </span>
              <h1 className="mt-5 text-[38px] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[48px] lg:text-[54px]">
                Membangun Infrastruktur Digital &amp; Talenta Teknologi Indonesia
              </h1>
              <p className="mt-6 max-w-[500px] text-[16px] leading-[1.68] text-[#475569] sm:text-[17px]">
                VINIX7 menjembatani dunia industri dan akademisi melalui rekayasa
                perangkat lunak berstandar korporat, program edukasi digital
                bersertifikat, serta solusi kecerdasan buatan terapan.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#001A53] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
                >
                  <span>Jelajahi Layanan</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:border-[#001A53] hover:bg-[#F8F9FF]"
                >
                  Konsultasi Proyek
                </button>
              </div>

              {/* 3 Metrics Row */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#EAEEF6] pt-7 sm:gap-6">
                <div>
                  <p className="text-[22px] font-extrabold tracking-[-0.02em] text-[#001A53] tabular-nums sm:text-[26px]">
                    1.159+
                  </p>
                  <p className="mt-1 text-[12px] text-[#64748B] sm:text-[13px]">
                    Talenta &amp; Profesional
                  </p>
                </div>
                <div>
                  <p className="text-[22px] font-extrabold tracking-[-0.02em] text-[#001A53] tabular-nums sm:text-[26px]">
                    900 Jam
                  </p>
                  <p className="mt-1 text-[12px] text-[#64748B] sm:text-[13px]">
                    Kurikulum Terstruktur
                  </p>
                </div>
                <div>
                  <p className="text-[22px] font-extrabold tracking-[-0.02em] text-[#001A53] tabular-nums sm:text-[26px]">
                    20 Divisi
                  </p>
                  <p className="mt-1 text-[12px] text-[#64748B] sm:text-[13px]">
                    Keahlian Digital
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6">
              <SafeImage
                src={ASSETS.heroHome}
                alt="Tim teknologi VINIX7 berdiskusi di ruang kerja modern"
                className="aspect-[584/463] w-full rounded-[24px] shadow-sm"
              />
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3.5 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FF] px-4 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4ECFF] text-[#001A53]">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#0F172A]">Mitra Resmi MSIB</p>
                    <p className="text-[12px] text-[#64748B]">Kemdikbudristek 2022–2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FF] px-4 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4ECFF] text-[#001A53]">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#0F172A]">Kolaborasi Global</p>
                    <p className="text-[12px] text-[#64748B]">Monash, Warwick &amp; UGM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Institutional Partners Strip */}
      <section className="border-y border-[#E6ECF7] bg-[#EFF4FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-9 sm:px-6 lg:px-8 xl:px-0">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="shrink-0 text-[12px] font-bold tracking-[0.06em] text-[#64748B] uppercase">
              Dipercaya Institusi &amp; Mitra
            </p>
            <div className="flex flex-wrap items-center gap-x-9 gap-y-4 lg:max-w-[820px] lg:justify-end">
              {PARTNER_NAMES.map((partner) => (
                <span
                  key={partner}
                  className="text-[16px] font-bold whitespace-nowrap text-[#0F172A] sm:text-[17px]"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tiga Pilar Layanan Strategis VINIX7 */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
                Tiga Pilar Layanan Strategis VINIX7
              </h2>
              <p className="mt-3 max-w-[560px] text-[16px] leading-[1.6] text-[#475569]">
                Setiap unit bisnis kami dirancang untuk menjawab kebutuhan
                transformasi digital perusahaan sekaligus mencetak SDM teknologi
                yang siap kerja.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold whitespace-nowrap text-[#001A53] transition-opacity hover:opacity-75"
            >
              <span>Lihat Semua Layanan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Dominant Featured Navy Card */}
            <div className="flex flex-col justify-between rounded-[24px] bg-[#001A53] p-8 text-white sm:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-block rounded-full bg-[#FDC425] px-3.5 py-1.5 text-[12px] font-bold text-[#001A53]">
                    {featuredPillar.badge}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Layanan sebelumnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#FDC425] transition-colors hover:bg-white/10"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Layanan berikutnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#FDC425] transition-colors hover:bg-white/10"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-7 max-w-[480px] text-[28px] leading-[1.18] font-extrabold tracking-[-0.02em] text-white sm:text-[34px]">
                  {featuredPillar.title}
                </h3>
                <p className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-[#CBD5E1] sm:text-[16px]">
                  {featuredPillar.description}
                </p>
              </div>

              <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
                <p className="text-[13px] font-medium text-[#CBD5E1]">
                  {featuredPillar.stack}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(featuredPillar.route)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold whitespace-nowrap text-[#FDC425] transition-opacity hover:opacity-85"
                >
                  <span>{featuredPillar.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Stacked Cards */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondaryPillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-1 flex-col justify-between rounded-[24px] border border-[#E2E8F0] bg-white p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-block rounded-full bg-[#EFF4FF] px-3.5 py-1 text-[12px] font-bold text-[#001A53]">
                        {pillar.badge}
                      </span>
                      {getPillarIcon(pillar.id)}
                    </div>
                    <h3 className="mt-4 text-[21px] leading-[1.25] font-extrabold text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#475569] sm:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(pillar.route)}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-[14px] font-bold text-[#001A53] transition-opacity hover:opacity-75"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Case Study Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SafeImage
                src={ASSETS.dashboardAnalytics}
                alt="Dasbor Vinix7 LMS dan Portal Penilaian Kompetensi pada layar laptop"
                className="aspect-[584/382] w-full rounded-[24px] shadow-sm"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#E4ECFF] px-3.5 py-1.5 text-[12px] font-bold text-[#001A53]">
                Studi Kasus Pilihan
              </span>
              <h2 className="mt-5 text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[38px]">
                Vinix7 LMS &amp; Portal Penilaian Kompetensi Terpadu
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#475569] sm:text-[16px]">
                Kami merancang ulang sistem manajemen pembelajaran internal untuk
                melayani ribuan peserta program MSIB dan mitra universitas secara
                bersamaan, dilengkapi pemantauan logbook otomatis dan evaluasi 11
                kompetensi inti industri.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[28px] font-extrabold tracking-[-0.02em] text-[#0F172A] tabular-nums">
                    99,94%
                  </p>
                  <p className="mt-1 text-[13px] text-[#64748B]">
                    Ketersediaan Sistem (Uptime)
                  </p>
                </div>
                <div>
                  <p className="text-[28px] font-extrabold tracking-[-0.02em] text-[#0F172A] tabular-nums">
                    500+ Alumni
                  </p>
                  <p className="mt-1 text-[13px] text-[#64748B]">
                    Terserap Industri &lt; 3 Bulan
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[#EAEEF6] pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#001A53] transition-opacity hover:opacity-75"
                >
                  <span>Telusuri Portofolio Proyek Kami</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Berita & Wawasan Terbaru + Bottom CTA Banner */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
                Berita &amp; Wawasan Terbaru
              </h2>
              <p className="mt-2.5 text-[15px] text-[#475569] sm:text-[16px]">
                Pembaruan program, riset teknologi, dan kemitraan strategis VINIX7.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold whitespace-nowrap text-[#001A53] transition-opacity hover:opacity-75"
            >
              <span>Semua Artikel</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_NEWS.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-[20px] border border-[#E2E8F0] bg-white p-7 transition-colors hover:border-[#001A53]/30"
              >
                <div>
                  <p className="text-[12px] font-semibold text-[#64748B]">
                    {article.date} • {article.categoryLabel}
                  </p>
                  <h3 className="mt-3.5 text-[19px] leading-[1.32] font-extrabold text-[#0F172A]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#475569]">
                    {article.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="mt-7 inline-flex w-fit items-center gap-1.5 text-[14px] font-bold text-[#001A53] transition-opacity hover:opacity-75"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>

          {/* Navy CTA Card */}
          <div className="mt-16 flex flex-col justify-between gap-8 rounded-[28px] bg-[#001A53] px-8 py-12 text-white sm:px-12 sm:py-14 lg:mt-20 lg:flex-row lg:items-center">
            <div className="max-w-[560px]">
              <h2 className="text-[28px] leading-[1.18] font-extrabold tracking-[-0.02em] sm:text-[36px]">
                Siap Memulai Transformasi Digital Bersama VINIX7?
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#CBD5E1] sm:text-[16px]">
                Diskusikan kebutuhan pengembangan website korporat, implementasi
                AI, atau kemitraan edukasi digital dengan tim ahli kami.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[#FDC425] px-7 py-4 text-[14px] font-bold whitespace-nowrap text-[#001A53] transition-colors hover:bg-[#ffcf48]"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
