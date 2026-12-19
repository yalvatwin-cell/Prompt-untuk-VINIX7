import { PageRoute } from '../types';

interface ServiceTabsProps {
  active: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const TABS: { label: string; route: PageRoute }[] = [
  { label: 'Semua Layanan', route: 'services' },
  { label: 'Pengembangan Website', route: 'web-dev' },
  { label: 'Edukasi Digital', route: 'education' },
  { label: 'AI & Inovasi', route: 'ai-innovation' },
];

export function ServiceTabs({ active, onNavigate }: ServiceTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {TABS.map((tab) => {
        const isActive = active === tab.route;
        return (
          <button
            key={tab.route}
            type="button"
            onClick={() => onNavigate(tab.route)}
            className={`rounded-full px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001A53] ${
              isActive
                ? 'bg-[#001A53] text-white'
                : 'border border-[#DDE3F0] bg-[#EFF4FF] text-[#001A53] hover:bg-[#E4ECFF]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
