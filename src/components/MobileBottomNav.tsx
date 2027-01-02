import React from 'react';
import { BookOpen, CheckSquare, Home, Menu, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import type { Route } from '../types';

interface MobileBottomNavProps {
  onOpenMore: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onOpenMore }) => {
  const { route, navigate } = useApp();
  const { t } = useLanguage();

  const TABS: {
    label: string;
    route: Route;
    match: string[];
    icon: React.FC<{ className?: string; strokeWidth?: number }>;
  }[] = [
    { label: t.navHome, route: { page: 'home' }, match: ['home'], icon: Home },
    {
      label: t.navQuran,
      route: { page: 'quran' },
      match: ['quran', 'surah', 'ayah', 'tafseer'],
      icon: BookOpen,
    },
    {
      label: t.navTracker,
      route: { page: 'tracker' },
      match: ['tracker'],
      icon: CheckSquare,
    },
    {
      label: t.navAskAI,
      route: { page: 'youtube-ai' },
      match: ['youtube-ai'],
      icon: Sparkles,
    },
  ];

  const moreActive = [
    'prayer-times',
    'zakat',
    'ramadan',
    'asma',
    'masjid-finder',
    'hajj-umrah',
    'hadith',
    'hadith-collection',
    'hadith-section',
    'hadith-number',
    'hadith-detail',
    'articles',
    'article-detail',
    'history',
    'history-detail',
    'prophet-detail',
    'history-key',
    'history-search',
    'duas',
    'dua-hisn',
    'dua-detail',
    'durood',
    'durood-detail',
    'kalmas',
    'kalma-detail',
    'namaz',
    'namaz-method',
    'namaz-recitations',
    'namaz-detail',
    'names',
    'name-detail',
    'eids',
    'eid-detail',
    'tasbeeh',
    'cinema',
    'bookmarks',
    'offline',
  ].includes(route.page);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E7E3] bg-[#FAF9F6]/95 backdrop-blur-md md:hidden pb-safe dark:border-[#1E2A26] dark:bg-[#0D1311]/95"
    >
      <div className="grid h-14 grid-cols-5 items-center px-1">
        {TABS.map((tab) => {
          const active = tab.match.includes(route.page);
          const Icon = tab.icon;
          return (
            <button
              key={tab.route.page}
              type="button"
              onClick={() => navigate(tab.route)}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'text-[#0F766E] dark:text-[#5EEAD4]'
                  : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.1 : 1.7} />
              <span className="leading-none whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={onOpenMore}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
            moreActive
              ? 'text-[#0F766E] dark:text-[#5EEAD4]'
              : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
          }`}
        >
          <Menu className="h-[18px] w-[18px]" strokeWidth={moreActive ? 2.1 : 1.7} />
          <span className="leading-none whitespace-nowrap">{t.navMore}</span>
        </button>
      </div>
    </nav>
  );
};
