import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import { VinixLogo } from './VinixLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#001A53] text-white">
      <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-[72px] xl:px-0">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 lg:pr-8">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDC425]"
              aria-label="Beranda VINIX7"
            >
              <VinixLogo variant="footer" />
            </button>
            <p className="mt-6 text-[14px] leading-[1.7] text-[#CBD5E1]">
              PT. VINIX SEVEN AURUM adalah perusahaan teknologi, edukasi digital,
              dan inovasi AI yang menjembatani talenta masa depan dengan kebutuhan
              industri modern.
            </p>
            <p className="mt-5 text-[13px] leading-[1.6] text-[#94A3B8]">
              Jl. Watugede No. 58, Sariharjo, Sleman, Daerah Istimewa Yogyakarta
            </p>
          </div>

          {/* Perusahaan */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[15px] font-bold text-white">Perusahaan</h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#CBD5E1]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  Tentang Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('vision')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  Visi &amp; Misi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  Proyek Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('news')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  Berita &amp; Artikel
                </button>
              </li>
            </ul>
          </div>

          {/* Layanan & Solusi */}
          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-bold text-white">Layanan &amp; Solusi</h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#CBD5E1]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  Semua Layanan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('web-dev')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  Pengembangan Website
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('education')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  Edukasi Digital
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ai-innovation')}
                  className="transition-colors hover:text-[#FDC425]"
                >
                  AI &amp; Inovasi
                </button>
              </li>
            </ul>
          </div>

          {/* Kontak Resmi */}
          <div className="lg:col-span-2">
            <h3 className="text-[15px] font-bold text-white">Kontak Resmi</h3>
            <div className="mt-5 space-y-2.5 text-[14px] text-[#CBD5E1]">
              <p>vinix7.idn@gmail.com</p>
              <p className="tabular-nums">+62 877-5977-9655</p>
              <p>Senin – Jumat, 08.00 – 17.00 WIB</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#FDC425] transition-opacity hover:opacity-85"
            >
              <span>Hubungi Tim Kami</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1216px] flex-col items-start justify-between gap-4 px-5 py-6 text-[13px] text-[#94A3B8] sm:flex-row sm:items-center sm:px-6 lg:px-8 xl:px-0">
          <p>© 2026 PT. VINIX SEVEN AURUM (VINIX7). Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white"
            >
              Kebijakan Privasi
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white"
            >
              Syarat &amp; Ketentuan
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
