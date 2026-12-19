import {
  ArrowRight,
  BarChart3,
  LayoutGrid,
  MessageSquareText,
  Workflow,
} from 'lucide-react';
import { ASSETS } from '../data/siteData';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';
import { ServiceTabs } from '../components/ServiceTabs';

interface AiInnovationPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectTopic: (topic: string) => void;
}

const AI_SOLUTIONS = [
  {
    icon: MessageSquareText,
    title: 'Retrieval-Augmented Generation (RAG)',
    description:
      'Asisten pengetahuan internal yang menjawab pertanyaan karyawan atau pelanggan langsung dari dokumen SOP, katalog, dan arsip resmi perusahaan dengan sitasi sumber.',
  },
  {
    icon: BarChart3,
    title: 'Machine Learning & Pemodelan Prediktif',
    description:
      'Analisis regresi, klasifikasi risiko, dan peramalan permintaan pasar menggunakan Python dan kerangka kerja CRISP-DM yang teruji.',
  },
  {
    icon: LayoutGrid,
    title: 'Business Intelligence & Visualisasi',
    description:
      'Integrasi gudang data dan dasbor eksekutif interaktif berbasis Power BI maupun Looker Studio untuk pemantauan KPI secara langsung.',
  },
  {
    icon: Workflow,
    title: 'Otomasi Alur Kerja & Integrasi API',
    description:
      'Otomasi ekstraksi faktur, klasifikasi tiket layanan, serta sinkronisasi data antar-sistem ERP dan CRM tanpa intervensi manual.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: 'TAHAP 01',
    title: 'Ingesti Data',
    description: 'Pembersihan & anonimisasi data internal.',
  },
  {
    step: 'TAHAP 02',
    title: 'Pelatihan Model',
    description: 'Validasi akurasi & mitigasi bias.',
  },
  {
    step: 'TAHAP 03',
    title: 'Integrasi API',
    description: 'Koneksi aman ke portal & aplikasi web.',
  },
  {
    step: 'TAHAP 04',
    title: 'Audit Berkala',
    description: 'Pemantauan performa & tata kelola AI.',
  },
];

export function AiInnovationPage({
  onNavigate,
  onSelectTopic,
}: AiInnovationPageProps) {
  const handleDiscussAi = () => {
    onSelectTopic('Implementasi AI & Otomasi Data');
    onNavigate('contact');
  };

  return (
    <div>
      {/* 1. Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1216px] px-5 pt-10 pb-16 sm:px-6 lg:px-8 lg:pb-20 xl:px-0">
          <ServiceTabs active="ai-innovation" onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#FDC425] px-4 py-1.5 text-[12px] font-bold text-[#001A53]">
                Riset Terapan &amp; Otomasi
              </span>
              <h1 className="mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[46px] lg:text-[52px]">
                AI &amp; Inovasi untuk Pengambilan Keputusan Berbasis Data
              </h1>
              <p className="mt-5 max-w-[520px] text-[16px] leading-[1.7] text-[#475569] sm:text-[17px]">
                Kami merancang sistem kecerdasan buatan yang praktis, teraudit,
                dan terintegrasi langsung dengan alur kerja perusahaan—mulai dari
                model prediktif hingga asisten dokumen RAG.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleDiscussAi}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#001A53] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
                >
                  <span>Diskusi Implementasi AI</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={ASSETS.aiAnalyticsWoman}
                alt="Spesialis AI dan analitik data memantau performa model"
                className="aspect-[584/362] w-full rounded-[24px] shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Fokus Solusi Kecerdasan Buatan */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
            Fokus Solusi Kecerdasan Buatan
          </h2>
          <p className="mt-2.5 max-w-[560px] text-[15px] text-[#475569] sm:text-[16px]">
            Pendekatan teknis yang mengutamakan akurasi data, transparansi model,
            dan efisiensi biaya operasional.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {AI_SOLUTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-5 rounded-[20px] border border-[#E2E8F0] bg-white p-7 sm:p-8"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FF] text-[#001A53]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[19px] font-extrabold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.68] text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Navy Studi Terapan + Workflow Card */}
      <section className="bg-[#001A53] text-white">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-0">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#FDC425] px-4 py-1.5 text-[12px] font-bold text-[#001A53]">
                Studi Terapan
              </span>
              <h2 className="mt-5 text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[38px]">
                Analisis Harga Properti Jabodetabek &amp; Sistem RAG
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#CBD5E1] sm:text-[16px]">
                Tim Data Science VINIX7 mengolah 11.338 data properti menggunakan
                metodologi CRISP-DM, uji statistik, dan dasbor Looker Studio untuk
                memetakan faktor penentu harga pasar secara akurat.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/15 pt-7">
                <div>
                  <p className="text-[28px] font-extrabold text-[#FDC425] tabular-nums">
                    11.338
                  </p>
                  <p className="mt-1 text-[13px] text-[#CBD5E1]">
                    Titik Data Teranalisis
                  </p>
                </div>
                <div>
                  <p className="text-[28px] font-extrabold text-[#FDC425] tabular-nums">
                    93,3%
                  </p>
                  <p className="mt-1 text-[13px] text-[#CBD5E1]">
                    Skor Evaluasi Kompetensi
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[24px] border border-white/10 bg-[#0A2E7A] p-7 sm:p-9">
                <h3 className="text-[18px] font-bold text-white">
                  Alur Penerapan AI di Lingkungan Korporasi
                </h3>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {WORKFLOW_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-2xl bg-white p-5 text-[#0F172A]"
                    >
                      <p className="text-[11px] font-bold tracking-[0.04em] text-[#001A53] uppercase">
                        {item.step}
                      </p>
                      <h4 className="mt-2 text-[16px] leading-[1.25] font-extrabold text-[#0F172A]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-[12px] leading-[1.55] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
