import { ArrowRight } from 'lucide-react';
import { ASSETS, DIVISION_GROUPS } from '../data/siteData';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';
import { ServiceTabs } from '../components/ServiceTabs';

interface EducationPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectTopic: (topic: string) => void;
}

const PROGRAMS = [
  {
    badge: 'Nasional • 900 Jam',
    title: 'Magang & Studi Independen (MSIB)',
    description:
      'Skema Merdeka Belajar Kampus Merdeka bersama Kemdikbudristek sejak 2022 dengan 20 pilihan divisi dan sertifikat resmi yang diakui HRD perusahaan.',
    bullets: [
      'Sistem kerja fleksibel (Remote / WFH)',
      'Pembangunan portofolio proyek nyata',
      'Akses ke jaringan 500+ alumni',
    ],
    ctaLabel: 'Info Pendaftaran Batch 6',
    highlighted: false,
    topic: 'Kemitraan Program MSIB & Edukasi',
  },
  {
    badge: 'Internasional • Riset',
    title: 'Global Internship Program',
    description:
      'Program magang berbasis riset lintas negara hasil kolaborasi strategis bersama Monash University (Australia & Malaysia), University of Warwick (UK), dan UGM.',
    bullets: [
      'Pengalaman riset standar internasional',
      'Peluang publikasi paper di jurnal bereputasi',
      'Pembimbingan mentor akademisi & industri',
    ],
    ctaLabel: 'Konsultasi Program Global',
    highlighted: true,
    topic: 'Global Internship Program',
  },
  {
    badge: 'Intensif • Data & AI',
    title: 'Project-Based Internship',
    description:
      'Program pengembangan keterampilan mendalam di bidang Data Analysis & Data Science melalui studi kasus industri yang berdampak sosial langsung.',
    bullets: [
      'Kurikulum CRISP-DM, EDA & Machine Learning',
      'Sesi mentoring rutin & workshop teknis',
      'Sertifikasi kompetensi profesional',
    ],
    ctaLabel: 'Daftar Pelatihan Korporat',
    highlighted: false,
    topic: 'Pelatihan Korporat & Project-Based Internship',
  },
];

export function EducationPage({ onNavigate, onSelectTopic }: EducationPageProps) {
  const handleProgramClick = (topic: string) => {
    onSelectTopic(topic);
    onNavigate('contact');
  };

  return (
    <div>
      {/* 1. Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1216px] px-5 pt-10 pb-16 sm:px-6 lg:px-8 lg:pb-20 xl:px-0">
          <ServiceTabs active="education" onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#FDC425] px-4 py-1.5 text-[12px] font-bold text-[#001A53]">
                Mitra Resmi MBKM &amp; Global
              </span>
              <h1 className="mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[46px] lg:text-[52px]">
                Edukasi Digital &amp; Akselerasi Talenta Siap Industri
              </h1>
              <p className="mt-5 max-w-[520px] text-[16px] leading-[1.7] text-[#475569] sm:text-[17px]">
                Program pembelajaran berbasis proyek nyata selama 900 jam yang
                membekali mahasiswa dan profesional dengan keahlian digital
                terapan serta bimbingan mentor praktisi berpengalaman 10–15 tahun.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    handleProgramClick('Kemitraan Program MSIB & Edukasi')
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#001A53] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
                >
                  <span>Ajukan Kemitraan Kampus</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:border-[#001A53] hover:bg-[#F8F9FF]"
                >
                  Lihat Karya Peserta
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={ASSETS.edtechMentoring}
                alt="Peserta edukasi digital VINIX7 berkolaborasi bersama mentor praktisi"
                className="aspect-[584/362] w-full rounded-[24px] shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tiga Program Unggulan Edukasi VINIX7 */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
            Tiga Program Unggulan Edukasi VINIX7
          </h2>
          <p className="mt-2.5 max-w-[600px] text-[15px] text-[#475569] sm:text-[16px]">
            Dirancang untuk konversi SKS kampus, riset internasional, hingga
            penguasaan kompetensi analitik data.
          </p>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {PROGRAMS.map((program) => (
              <div
                key={program.title}
                className={`flex flex-col justify-between rounded-[24px] p-8 sm:p-9 ${
                  program.highlighted
                    ? 'bg-[#001A53] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#0F172A]'
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3.5 py-1 text-[12px] font-bold ${
                      program.highlighted
                        ? 'bg-[#FDC425] text-[#001A53]'
                        : 'bg-[#EFF4FF] text-[#001A53]'
                    }`}
                  >
                    {program.badge}
                  </span>

                  <h3
                    className={`mt-5 text-[23px] leading-[1.25] font-extrabold ${
                      program.highlighted ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {program.title}
                  </h3>
                  <p
                    className={`mt-3.5 text-[14px] leading-[1.7] ${
                      program.highlighted ? 'text-[#CBD5E1]' : 'text-[#475569]'
                    }`}
                  >
                    {program.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-[14px]">
                    {program.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className={`flex items-start gap-2 ${
                          program.highlighted ? 'text-[#E2E8F0]' : 'text-[#475569]'
                        }`}
                      >
                        <span className="mt-0.5 font-bold">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-8 border-t pt-5 ${
                    program.highlighted ? 'border-white/15' : 'border-[#EAEEF6]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleProgramClick(program.topic)}
                    className={`inline-flex items-center gap-1.5 text-[14px] font-bold transition-opacity hover:opacity-80 ${
                      program.highlighted ? 'text-[#FDC425]' : 'text-[#001A53]'
                    }`}
                  >
                    <span>{program.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Jalur Kompetensi & Divisi Keahlian */}
      <section className="border-t border-[#E6ECF7] bg-[#EFF4FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
            Jalur Kompetensi &amp; Divisi Keahlian
          </h2>
          <p className="mt-2.5 text-[15px] text-[#475569] sm:text-[16px]">
            Peserta memilih jalur spesialisasi sesuai minat karier di bawah
            bimbingan praktisi senior.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DIVISION_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-[20px] border border-[#E2E8F0] bg-white p-7"
              >
                <h3 className="text-[17px] font-extrabold text-[#001A53]">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-[14px] text-[#475569]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
