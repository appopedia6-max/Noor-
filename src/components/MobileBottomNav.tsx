import React from 'react';
import { BookOpen, Compass, Layers, Menu, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Route } from '../types';

interface MobileBottomNavProps {
  onOpenMore: () => void;
}

const TABS: {
  label: string;
  route: Route;
  match: string[];
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}[] = [
  { label: 'Ask AI', route: { page: 'home' }, match: ['home', 'youtube-ai'], icon: Sparkles },
  {
    label: 'Quran',
    route: { page: 'quran' },
    match: ['quran', 'surah', 'ayah', 'tafseer', 'learn-quran', 'learn-lesson'],
    icon: BookOpen,
  },
  {
    label: 'Hadith',
    route: { page: 'hadith' },
    match: ['hadith', 'hadith-collection', 'hadith-section', 'hadith-number', 'hadith-detail'],
    icon: Compass,
  },
  {
    label: 'Studio',
    route: { page: 'studio' },
    match: ['studio'],
    icon: Layers,
  },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onOpenMore }) => {
  const { route, navigate } = useApp();
  const moreActive = [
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
              key={tab.label}
              type="button"
              onClick={() => navigate(tab.route)}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'text-[#1D6A5F] dark:text-[#6CC0B1]'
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
              ? 'text-[#1D6A5F] dark:text-[#6CC0B1]'
              : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
          }`}
        >
          <Menu className="h-[18px] w-[18px]" strokeWidth={moreActive ? 2.1 : 1.7} />
          <span className="leading-none whitespace-nowrap">More</span>
        </button>
      </div>
    </nav>
  );
};
