import { ArrowRight, BookOpen, Briefcase } from 'lucide-react';
import { PageRoute } from '../types';

interface VisionPageProps {
  onNavigate: (page: PageRoute) => void;
}

const MISSIONS = [
  {
    number: '01',
    title: 'Rekayasa Solusi Digital Berkelanjutan',
    description:
      'Mengembangkan platform website, sistem enterprise, dan aplikasi berbasis kecerdasan buatan yang andal, aman, serta disesuaikan dengan proses bisnis nyata setiap klien.',
  },
  {
    number: '02',
    title: 'Menjembatani Kampus & Industri',
    description:
      'Menyelenggarakan program Magang dan Studi Independen (900 jam pembelajaran berbasis proyek nyata) yang dapat dikonversi menjadi SKS serta diakui langsung oleh mitra industri nasional maupun global.',
  },
  {
    number: '03',
    title: 'Transfer Pengetahuan Praktisi Senior',
    description:
      'Menghadirkan mentor praktisi dengan pengalaman industri minimal 10–15 tahun untuk membimbing peserta dalam 20 divisi keahlian mulai dari Data Science, Keamanan Siber, hingga Pengembangan Web.',
  },
  {
    number: '04',
    title: 'Riset Terapan & Kolaborasi Global',
    description:
      'Memperluas kemitraan riset bersama institusi pendidikan terkemuka dunia untuk menghasilkan publikasi ilmiah bereputasi serta inovasi AI yang berdampak sosial positif.',
  },
];

const ROADMAP = [
  {
    year: '2022',
    title: 'Fondasi Mitra MBKM',
    description:
      'Resmi menjadi mitra Kemdikbudristek untuk penyelenggaraan program pemagangan dan studi independen digital.',
    highlighted: false,
  },
  {
    year: '2024',
    title: 'Ekspansi 20 Divisi',
    description:
      'Memperluas cakupan keahlian hingga Cybersecurity Red Team, Company Valuation, dan Python Machine Learning.',
    highlighted: false,
  },
  {
    year: '2025–2026',
    title: 'Skala Asia Tenggara',
    description:
      'Pertumbuhan menjadi 1.159+ talenta dengan kolaborasi riset bersama Monash University dan University of Warwick.',
    highlighted: false,
  },
  {
    year: '2027+',
    title: 'Akselerasi AI Korporat',
    description:
      'Peluncuran Batch 6 MSIB serta perluasan unit konsultasi AI & Rekayasa Web untuk sektor korporasi.',
    highlighted: true,
  },
];

export function VisionPage({ onNavigate }: VisionPageProps) {
  return (
    <div>
      {/* 1. Navy Vision Hero + SDGs Box */}
      <section className="bg-[#001A53] text-white">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full bg-[#FDC425] px-4 py-1.5 text-[12px] font-bold text-[#001A53]">
                Visi Perusahaan
              </span>
              <h1 className="mt-6 text-[34px] leading-[1.12] font-extrabold tracking-[-0.025em] text-white sm:text-[44px] lg:text-[50px]">
                Menjadi Katalisator Ekosistem Talenta Digital dan Inovasi
                Teknologi Terdepan Menuju Indonesia Emas 2045.
              </h1>
              <p className="mt-6 max-w-[650px] text-[16px] leading-[1.7] text-[#CBD5E1] sm:text-[18px]">
                Kami memandang teknologi bukan sekadar alat otomatisasi, melainkan
                fondasi utama untuk meningkatkan daya saing sumber daya manusia
                dan efisiensi bisnis di Asia Tenggara.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-[24px] border border-white/10 bg-[#0A2E7A] p-7 sm:p-8">
                <p className="text-[12px] font-bold tracking-[0.06em] text-[#FDC425] uppercase">
                  Komitmen SDGs
                </p>

                <div className="mt-6 flex items-start gap-3.5">
                  <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#FDC425]" />
                  <div>
                    <h2 className="text-[16px] font-bold text-white">
                      SDG 4 — Pendidikan Berkualitas
                    </h2>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#CBD5E1]">
                      Akses pembelajaran digital sepanjang hayat yang relevan
                      dengan industri.
                    </p>
                  </div>
                </div>

                <div className="my-5 h-px bg-white/15" />

                <div className="flex items-start gap-3.5">
                  <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#FDC425]" />
                  <div>
                    <h2 className="text-[16px] font-bold text-white">
                      SDG 8 — Pekerjaan Layak
                    </h2>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#CBD5E1]">
                      Meningkatkan kesiapan kerja generasi muda dan pertumbuhan
                      ekonomi digital.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Empat Misi Strategis VINIX7 */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
            Empat Misi Strategis VINIX7
          </h2>
          <p className="mt-3 max-w-[560px] text-[16px] leading-[1.6] text-[#475569]">
            Langkah konkret yang kami jalankan setiap hari bersama mitra
            korporasi, perguruan tinggi, dan komunitas praktisi.
          </p>

          <div className="mt-10 divide-y divide-[#EAEEF6] rounded-[24px] border border-[#E2E8F0] bg-white">
            {MISSIONS.map((mission) => (
              <div
                key={mission.number}
                className="grid grid-cols-1 items-start gap-4 px-7 py-8 sm:px-10 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-8"
              >
                <div className="lg:col-span-2">
                  <span className="text-[36px] font-extrabold tracking-[-0.03em] text-[#001A53] tabular-nums sm:text-[42px]">
                    {mission.number}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-[20px] leading-[1.28] font-extrabold text-[#0F172A] sm:text-[22px]">
                    {mission.title}
                  </h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-[15px] leading-[1.7] text-[#475569]">
                    {mission.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Peta Jalan Strategis */}
      <section className="border-t border-[#E6ECF7] bg-[#EFF4FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
                Peta Jalan Strategis
              </h2>
              <p className="mt-2.5 text-[15px] text-[#475569] sm:text-[16px]">
                Tonggak pencapaian PT. VINIX SEVEN AURUM dari tahun ke tahun.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold whitespace-nowrap text-[#001A53] transition-opacity hover:opacity-75"
            >
              <span>Lihat Implementasi Layanan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((item) => (
              <div
                key={item.year}
                className={`rounded-[20px] p-7 ${
                  item.highlighted
                    ? 'bg-[#001A53] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#0F172A]'
                }`}
              >
                <p
                  className={`text-[13px] font-bold tabular-nums ${
                    item.highlighted ? 'text-[#FDC425]' : 'text-[#001A53]'
                  }`}
                >
                  {item.year}
                </p>
                <h3
                  className={`mt-2.5 text-[19px] font-extrabold ${
                    item.highlighted ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-3 text-[14px] leading-[1.65] ${
                    item.highlighted ? 'text-[#CBD5E1]' : 'text-[#475569]'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
