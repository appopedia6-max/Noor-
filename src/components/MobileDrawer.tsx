import React from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarHeart,
  Clapperboard,
  Clock,
  Compass,
  FileText,
  GraduationCap,
  Heart,
  Layers,
  Moon,
  Repeat,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import type { Route } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface DrawerSection {
  title: string;
  items: {
    label: string;
    meta: string;
    route: Route;
    icon: React.FC<{ className?: string; strokeWidth?: number }>;
  }[];
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ open, onClose }) => {
  const { navigate, theme, toggleTheme, offlineSurahIds } = useApp();
  const { bookmarks } = useBookmarks();

  if (!open) return null;

  const sections: DrawerSection[] = [
    {
      title: 'AI & Tools',
      items: [
        { label: 'Noor AI Chat', meta: 'Islam & Science', route: { page: 'home' }, icon: Sparkles },
        { label: '3D Ayat Studio', meta: 'PicsArt & Anim', route: { page: 'studio' }, icon: Layers },
        { label: 'Surah Video Mode', meta: '16:9 & Shorts', route: { page: 'cinema', surahId: 1 }, icon: Clapperboard },
      ],
    },
    {
      title: 'Scripture & Worship',
      items: [
        { label: 'The Quran', meta: '114 Surahs', route: { page: 'quran' }, icon: BookOpen },
        { label: 'Hadith Collections', meta: '9 Books', route: { page: 'hadith' }, icon: Compass },
        { label: 'Namaz Guide', meta: 'Method & Rakats', route: { page: 'namaz' }, icon: Layers },
        { label: 'Masnoon Duas', meta: 'Daily Prayers', route: { page: 'duas' }, icon: Heart },
        { label: 'Durood Shareef', meta: '24 Salawat', route: { page: 'durood' }, icon: Sparkles },
        { label: '6 Kalmas', meta: 'Arabic, EN & UR', route: { page: 'kalmas' }, icon: ShieldCheck },
        { label: 'Digital Tasbeeh', meta: 'Zikr Counter', route: { page: 'tasbeeh' }, icon: Repeat },
      ],
    },
    {
      title: 'Knowledge & Heritage',
      items: [
        { label: 'Daily Articles', meta: 'English & اردو', route: { page: 'articles' }, icon: FileText },
        { label: 'History & Prophets', meta: '35 Figures', route: { page: 'history' }, icon: Clock },
        { label: 'Learn Quran (A–Z)', meta: 'Audio Qaida', route: { page: 'learn-quran' }, icon: GraduationCap },
        { label: 'Muslim Names', meta: '563 Meanings', route: { page: 'names' }, icon: Users },
        { label: 'Eids & Blessed Days', meta: 'Sunnah Guide', route: { page: 'eids' }, icon: CalendarHeart },
      ],
    },
    {
      title: 'Personal',
      items: [
        { label: 'Bookmarks & Notes', meta: `${bookmarks.length} saved`, route: { page: 'bookmarks' }, icon: Bookmark },
        { label: 'Offline Library', meta: `${offlineSurahIds.length + 6} Surahs`, route: { page: 'offline' }, icon: WifiOff },
      ],
    },
  ];

  const handleGo = (route: Route) => {
    navigate(route);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
      />
      <div className="absolute inset-x-0 bottom-0 max-h-[86vh] overflow-y-auto rounded-t-3xl border-t border-[#DFE5E0] bg-[#FAF9F6] px-5 pt-3 pb-safe shadow-2xl dark:border-[#22302B] dark:bg-[#111916]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#C8D1CC] dark:bg-[#35443E]" />
        <div className="flex items-center justify-between pb-3 border-b border-[#E3E9E5] dark:border-[#1E2A26]">
          <span className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Explore Noor
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#52625B] hover:bg-[#E9EEEB] cursor-pointer dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 py-4">
          {sections.map((section) => (
            <div key={section.title}>
              <p className="mb-1.5 text-xs font-semibold text-[#64746D] dark:text-[#8A9C95]">
                {section.title}
              </p>
              <div className="divide-y divide-[#E7ECE8] dark:divide-[#1D2824]">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleGo(item.route)}
                      className="flex min-h-[48px] w-full items-center justify-between gap-3 text-left text-sm font-medium text-[#17211D] cursor-pointer dark:text-[#EAF0EC]"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className="h-4.5 w-4.5 shrink-0 text-[#1D6A5F] dark:text-[#6CC0B1]" strokeWidth={1.8} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="shrink-0 text-xs text-[#64746D] tabular-nums dark:text-[#8E9F98]">
                        {item.meta}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E9E5] pt-4 pb-3 dark:border-[#1E2A26]">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE4DE] bg-[#FFFFFF] px-4 text-sm font-medium text-[#17211D] cursor-pointer dark:border-[#24322D] dark:bg-[#17221E] dark:text-[#EAF0EC]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" strokeWidth={1.8} />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" strokeWidth={1.8} />
                <span>Dark Mode</span>
              </>
            )}
          </button>
          <PWAInstallButton />
        </div>
      </div>
    </div>
  );
};
