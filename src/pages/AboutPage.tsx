import { ArrowRight, Compass, Handshake, ShieldCheck, TrendingUp } from 'lucide-react';
import { ASSETS } from '../data/siteData';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const VALUE_CARDS = [
  {
    icon: Compass,
    title: 'Standar Rekayasa Tinggi',
    description:
      'Setiap sistem web dan AI dibangun melalui proses audit kode, pengujian keamanan, serta dokumentasi arsitektur yang rapi.',
  },
  {
    icon: Handshake,
    title: 'Kemitraan Akademis Global',
    description:
      'Berkolaborasi dengan Universitas Gadjah Mada, Monash University, dan University of Warwick untuk riset terapan.',
  },
  {
    icon: ShieldCheck,
    title: 'Keamanan & Kepatuhan',
    description:
      'Divisi Cybersecurity & Red Team kami menjaga integritas sistem digital dari kerentanan modern.',
  },
  {
    icon: TrendingUp,
    title: 'Berorientasi Hasil',
    description:
      'Baik produk digital maupun lulusan program kami diukur melalui metrik performa industri yang nyata.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* 1. Profile Hero + Wide Office Photo */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1216px] px-5 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20 xl:px-0">
          <span className="inline-block rounded-full bg-[#E4ECFF] px-3.5 py-1.5 text-[12px] font-bold text-[#001A53]">
            Profil Perusahaan
          </span>
          <h1 className="mt-5 max-w-[780px] text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[48px] lg:text-[54px]">
            Menjembatani Dunia Akademis, Industri, dan Inovasi Teknologi Indonesia
          </h1>
          <p className="mt-5 max-w-[700px] text-[16px] leading-[1.7] text-[#475569] sm:text-[18px]">
            Berbasis di Sleman, Daerah Istimewa Yogyakarta, PT. VINIX SEVEN AURUM
            (VINIX7) tumbuh sebagai perusahaan teknologi dan pengembangan talenta
            digital dengan standar tata kelola korporat modern.
          </p>

          <div className="mt-10">
            <SafeImage
              src={ASSETS.officeMeeting}
              alt="Ruang kolaborasi dan rapat tim PT. VINIX SEVEN AURUM"
              className="aspect-[1216/422] w-full rounded-[24px] shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* 2. Dark Navy Metrics Strip */}
      <section className="bg-[#001A53] text-white">
        <div className="mx-auto max-w-[1216px] px-5 py-12 sm:px-6 lg:px-8 lg:py-14 xl:px-0">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
            <div className="lg:pr-8">
              <p className="text-[32px] font-extrabold tracking-[-0.02em] text-[#FDC425] tabular-nums sm:text-[40px]">
                1.159+
              </p>
              <p className="mt-1.5 text-[13px] text-[#CBD5E1] sm:text-[14px]">
                Tenaga Ahli &amp; Talenta Aktif (2026)
              </p>
            </div>
            <div className="lg:px-8">
              <p className="text-[32px] font-extrabold tracking-[-0.02em] text-[#FDC425] tabular-nums sm:text-[40px]">
                4.9 / 5
              </p>
              <p className="mt-1.5 text-[13px] text-[#CBD5E1] sm:text-[14px]">
                Penilaian Kepuasan (1.774+ Ulasan)
              </p>
            </div>
            <div className="lg:px-8">
              <p className="text-[32px] font-extrabold tracking-[-0.02em] text-[#FDC425] tabular-nums sm:text-[40px]">
                20 Divisi
              </p>
              <p className="mt-1.5 text-[13px] text-[#CBD5E1] sm:text-[14px]">
                Spesialisasi Teknologi &amp; Bisnis
              </p>
            </div>
            <div className="lg:pl-8">
              <p className="text-[32px] font-extrabold tracking-[-0.02em] text-[#FDC425] tabular-nums sm:text-[40px]">
                500+
              </p>
              <p className="mt-1.5 text-[13px] text-[#CBD5E1] sm:text-[14px]">
                Jaringan Alumni di Berbagai Industri
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Growth Story + 2x2 Pillar Cards */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
                Perjalanan Pertumbuhan Berbasis Dampak Nyata
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#475569]">
                Sejak menjadi mitra resmi program Merdeka Belajar Kampus Merdeka
                (MBKM) Kemdikbudristek pada tahun 2022, VINIX7 terus memperluas
                cakupan dari inkubasi talenta menjadi penyedia solusi perangkat
                lunak korporat dan kecerdasan buatan.
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#475569]">
                Didukung oleh struktur organisasi yang kuat—mulai dari jajaran
                Komisaris, Chairman, Kepala Program, hingga mentor praktisi
                berpengalaman 10–15 tahun—kami memastikan setiap proyek klien dan
                kurikulum pembelajaran berjalan terukur.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {VALUE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-[20px] border border-[#E2E8F0] bg-white p-7"
                  >
                    <Icon className="h-5 w-5 text-[#001A53]" />
                    <h3 className="mt-4 text-[18px] font-extrabold text-[#0F172A]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#475569]">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Leadership Quote Band */}
      <section className="border-t border-[#DDE3F0] bg-[#EFF4FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SafeImage
                src={ASSETS.leadershipPortrait}
                alt="Jajaran Direksi dan Chairman PT. VINIX SEVEN AURUM"
                className="aspect-[373/422] w-full max-w-[380px] rounded-[24px] shadow-sm"
                imgClassName="object-top"
              />
            </div>

            <div className="lg:col-span-8">
              <span className="inline-block rounded-full bg-[#FDC425] px-4 py-1.5 text-[12px] font-bold text-[#001A53]">
                Pesan Kepemimpinan
              </span>
              <blockquote className="mt-6 text-[26px] leading-[1.28] font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-[32px] lg:text-[34px]">
                &ldquo;Transformasi digital tidak cukup hanya dengan membangun
                perangkat lunak yang canggih. Keberlanjutan teknologi membutuhkan
                manusia yang terlatih, kurikulum yang relevan dengan industri, dan
                tata kelola inovasi yang beretika.&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#CBD5E1]/70 pt-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[16px] font-extrabold text-[#0F172A]">
                    Jajaran Direksi &amp; Chairman
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#475569]">
                    PT. VINIX SEVEN AURUM (VINIX7)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('vision')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold whitespace-nowrap text-[#001A53] transition-opacity hover:opacity-75"
                >
                  <span>Pelajari Visi &amp; Misi Kami</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
