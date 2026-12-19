import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { NewsArticle, ProjectItem } from '../types';
import { SafeImage } from './SafeImage';

interface DetailModalProps {
  article: NewsArticle | null;
  project: ProjectItem | null;
  legal: 'privacy' | 'terms' | null;
  onClose: () => void;
  onConsult: (topic: string) => void;
}

export function DetailModal({
  article,
  project,
  legal,
  onClose,
  onConsult,
}: DetailModalProps) {
  const isOpen = Boolean(article || project || legal);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#001A53]/55 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-[700px] overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#DDE3F0] bg-white text-[#001A53] transition-colors hover:bg-[#EFF4FF]"
        >
          <X className="h-4 w-4" />
        </button>

        {article && (
          <div>
            <p className="pr-10 text-[12px] font-bold text-[#64748B]">
              {article.date} • {article.categoryLabel}
              {article.readTime ? ` • ${article.readTime}` : ''}
            </p>
            <h2 className="mt-3 pr-8 text-[24px] leading-[1.22] font-extrabold text-[#0F172A] sm:text-[28px]">
              {article.title}
            </h2>
            {article.image && (
              <SafeImage
                src={article.image}
                alt={article.imageAlt || article.title}
                className="mt-6 aspect-[16/9] w-full rounded-[16px]"
              />
            )}
            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#334155]">
              {article.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex justify-end border-t border-[#EAEEF6] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#001A53] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
              >
                Tutup Artikel
              </button>
            </div>
          </div>
        )}

        {project && (
          <div>
            <p className="pr-10 text-[12px] font-bold tracking-[0.05em] text-[#001A53] uppercase">
              {project.categoryLabel}
            </p>
            <h2 className="mt-2.5 pr-8 text-[24px] leading-[1.22] font-extrabold text-[#0F172A] sm:text-[28px]">
              {project.title}
            </h2>
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              className="mt-5 aspect-[16/9] w-full rounded-[16px]"
            />
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#EAEEF6] pb-4 text-[13px] text-[#64748B]">
              <span>
                <strong className="text-[#0F172A]">Mitra:</strong>{' '}
                {project.details.client}
              </span>
              <span>
                <strong className="text-[#0F172A]">Tahun:</strong>{' '}
                {project.details.year}
              </span>
            </div>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#334155]">
              {project.summary}
            </p>
            <h3 className="mt-6 text-[15px] font-bold text-[#0F172A]">
              Ruang Lingkup Utama
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.details.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#334155]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#001A53]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-[#EFF4FF] p-4 text-[14px] leading-[1.65] text-[#001A53]">
              <strong>Dampak:</strong> {project.details.outcome}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#EAEEF6] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0F172A] hover:bg-[#F8F9FF]"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  const topic =
                    project.filterCategory === 'Website'
                      ? 'Pengembangan Website Korporat'
                      : project.filterCategory === 'Edukasi'
                        ? 'Kemitraan Program MSIB & Edukasi'
                        : 'Implementasi AI & Otomasi Data';
                  onClose();
                  onConsult(topic);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#001A53] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
              >
                <span>Konsultasikan Proyek Serupa</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {legal && (
          <div>
            <h2 className="pr-8 text-[24px] font-extrabold text-[#0F172A]">
              {legal === 'privacy' ? 'Kebijakan Privasi' : 'Syarat & Ketentuan'}
            </h2>
            <div className="mt-5 space-y-4 text-[14px] leading-[1.75] text-[#475569]">
              {legal === 'privacy' ? (
                <>
                  <p>
                    PT. VINIX SEVEN AURUM (VINIX7) berkomitmen melindungi data
                    pribadi maupun informasi institusi yang dikirimkan melalui
                    formulir konsultasi dan buletin resmi kami.
                  </p>
                  <p>
                    Informasi seperti nama, email, nama perusahaan/universitas,
                    dan ringkasan kebutuhan hanya digunakan untuk menindaklanjuti
                    komunikasi proyek, program edukasi, atau kemitraan resmi.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Seluruh informasi mengenai layanan rekayasa perangkat lunak,
                    program edukasi digital (MSIB &amp; Global Internship), serta
                    publikasi riset pada situs ini disajikan sebagai informasi
                    resmi PT. VINIX SEVEN AURUM.
                  </p>
                  <p>
                    Pelaksanaan kerja sama komersial, SLA pemeliharaan sistem,
                    maupun konversi SKS perguruan tinggi diatur lebih lanjut
                    dalam dokumen perjanjian (MoU / kontrak) masing-masing pihak.
                  </p>
                </>
              )}
            </div>
            <div className="mt-8 flex justify-end border-t border-[#EAEEF6] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#001A53] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
