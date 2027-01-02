import React from 'react';
import { Menu, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import type { Route } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { route, navigate, setSearchOpen } = useApp();
  const { t } = useLanguage();

  const NAV_ITEMS: { label: string; href: string; route: Route; match: string[] }[] = [
    { label: t.navHome, href: '/', route: { page: 'home' }, match: ['home'] },
    {
      label: t.navQuran,
      href: '/quran',
      route: { page: 'quran' },
      match: ['quran', 'surah', 'ayah', 'tafseer'],
    },
    {
      label: t.navHadith,
      href: '/hadith',
      route: { page: 'hadith' },
      match: ['hadith', 'hadith-collection', 'hadith-section', 'hadith-number', 'hadith-detail'],
    },
    {
      label: t.navTracker,
      href: '/tracker',
      route: { page: 'tracker' },
      match: ['tracker'],
    },
    {
      label: t.navAskAI,
      href: '/ask-ai',
      route: { page: 'youtube-ai' },
      match: ['youtube-ai'],
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E7E3]/90 bg-[#FAF9F6]/92 backdrop-blur-md dark:border-[#1E2A26] dark:bg-[#0D1311]/92">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 md:h-16">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate({ page: 'home' });
          }}
          className="font-wordmark text-[1.85rem] font-semibold bg-gradient-to-r from-[#0F766E] to-[#1D4ED8] bg-clip-text text-transparent transition-opacity hover:opacity-80 whitespace-nowrap shrink-0 dark:from-[#5EEAD4] dark:to-[#93C5FD]"
        >
          Noor
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52625B] dark:text-[#9AA9A2]"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.match.includes(route.page);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.route);
                }}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#0F766E] font-semibold dark:text-[#5EEAD4]'
                    : 'hover:text-[#17211D] dark:hover:text-[#EAF0EC]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-[#0F766E] to-[#1D4ED8] dark:from-[#5EEAD4] dark:to-[#93C5FD]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search Noor"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-teal-700/20 transition-all hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer sm:px-3.5"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span className="hidden sm:inline">{t.search}</span>
          </button>
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE3DE] text-[#17211D] transition-colors hover:bg-[#EEF2EF] md:hidden cursor-pointer dark:border-[#24322D] dark:text-[#EAF0EC] dark:hover:bg-[#192320]"
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </header>
  );
};
