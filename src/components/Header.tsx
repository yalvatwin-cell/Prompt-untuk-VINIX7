import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';
import { VinixLogo } from './VinixLogo';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; matches?: PageRoute[] }[] = [
  { label: 'Beranda', route: 'home' },
  { label: 'Tentang Kami', route: 'about' },
  { label: 'Visi & Misi', route: 'vision' },
  {
    label: 'Layanan',
    route: 'services',
    matches: ['services', 'web-dev', 'education', 'ai-innovation'],
  },
  { label: 'Proyek', route: 'projects' },
  { label: 'Berita', route: 'news' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.matches) {
      return item.matches.includes(currentPage);
    }
    return currentPage === item.route;
  };

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EAEEF6] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1216px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8 xl:px-0">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A53]"
          aria-label="Kembali ke Beranda VINIX7"
        >
          <VinixLogo />
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-2 text-[14px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A53] ${
                  active
                    ? 'font-bold text-[#001A53]'
                    : 'font-medium text-[#334155] hover:text-[#001A53]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute right-0 bottom-0 left-0 h-[3px] rounded-full bg-[#FDC425]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden rounded-lg bg-[#001A53] px-6 py-2.5 text-[14px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0A2E7A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001A53] sm:inline-flex"
          >
            Hubungi Kami
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDE3F0] text-[#001A53] transition-colors hover:bg-[#EFF4FF] lg:hidden"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EAEEF6] bg-white lg:hidden">
          <nav
            aria-label="Navigasi seluler"
            className="mx-auto flex max-w-[1216px] flex-col gap-1 px-5 py-4 sm:px-6"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-left text-[15px] transition-colors ${
                    active
                      ? 'bg-[#EFF4FF] font-bold text-[#001A53]'
                      : 'font-medium text-[#334155] hover:bg-[#F8F9FF] hover:text-[#001A53]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#FDC425]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 rounded-lg bg-[#001A53] px-5 py-3 text-center text-[15px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
            >
              Hubungi Kami
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
