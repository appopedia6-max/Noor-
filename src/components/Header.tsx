import React from 'react';
import { Menu, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Route } from '../types';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

const NAV_ITEMS: { label: string; route: Route; match: string[] }[] = [
  { label: 'Quran', route: { page: 'quran' }, match: ['quran', 'surah', 'ayah', 'tafseer', 'learn-quran', 'learn-lesson'] },
  {
    label: 'Hadith',
    route: { page: 'hadith' },
    match: ['hadith', 'hadith-collection', 'hadith-section', 'hadith-number', 'hadith-detail'],
  },
  {
    label: 'History',
    route: { page: 'history' },
    match: ['history', 'history-detail', 'prophet-detail', 'history-key', 'history-search'],
  },
  { label: 'Duas', route: { page: 'duas' }, match: ['duas', 'dua-hisn', 'dua-detail'] },
  { label: 'Durood', route: { page: 'durood' }, match: ['durood', 'durood-detail'] },
];

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { route, navigate, setSearchOpen } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E0E6E2] bg-[#F8F9F7]/92 backdrop-blur-md dark:border-[#273430] dark:bg-[#0F1513]/92">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate({ page: 'home' });
          }}
          className="font-wordmark text-[1.85rem] font-semibold text-[#17211D] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0 dark:text-[#EAF0EC]"
        >
          Noor
        </a>

        {/* Zone 2: 5 clean single-line text nav links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52625B] dark:text-[#9AA9A2]"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.match.includes(route.page);
            return (
              <a
                key={item.label}
                href={
                  item.route.page === 'quran'
                    ? '/quran'
                    : item.route.page === 'hadith'
                    ? '/hadith'
                    : item.route.page === 'history'
                    ? '/history'
                    : item.route.page === 'duas'
                    ? '/duas'
                    : '/durood'
                }
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.route);
                }}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#1D6A5F] dark:text-[#55A99B]'
                    : 'hover:text-[#17211D] dark:hover:text-[#EAF0EC]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[#1D6A5F] dark:bg-[#55A99B]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Desktop) / Compact icons (Mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search Noor"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#155249] whitespace-nowrap shrink-0 dark:bg-[#2A7F72] dark:hover:bg-[#349284] cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Search</span>
          </button>
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0E6E2] text-[#17211D] transition-colors hover:bg-[#F0F3F0] md:hidden dark:border-[#273430] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </header>
  );
};
