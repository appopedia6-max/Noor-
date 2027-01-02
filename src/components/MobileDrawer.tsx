import React from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  CalendarHeart,
  CheckSquare,
  Clapperboard,
  Clock,
  Coins,
  Compass,
  FileText,
  Heart,
  Landmark,
  Layers,
  MapPin,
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
    iconBg: string;
  }[];
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ open, onClose }) => {
  const { navigate, theme, toggleTheme, offlineSurahIds } = useApp();
  const { bookmarks } = useBookmarks();

  if (!open) return null;

  const sections: DrawerSection[] = [
    {
      title: 'World Essentials',
      items: [
        { label: 'Prayer Times', meta: 'Exact Location', route: { page: 'prayer-times' }, icon: Clock, iconBg: 'bg-gradient-to-br from-teal-500 to-blue-700 text-white' },
        { label: 'Zakat & Fitra', meta: '11 Currencies', route: { page: 'zakat' }, icon: Coins, iconBg: 'bg-gradient-to-br from-amber-500 to-orange-700 text-white' },
        { label: 'Ramadan & Hijri', meta: '30-Juz Plan', route: { page: 'ramadan' }, icon: CalendarDays, iconBg: 'bg-gradient-to-br from-violet-500 to-indigo-700 text-white' },
        { label: '99 Names of Allah', meta: 'Asma-ul-Husna', route: { page: 'asma' }, icon: Sparkles, iconBg: 'bg-gradient-to-br from-emerald-600 to-amber-600 text-white' },
        { label: 'Masjid & Halal', meta: 'Nearby Maps', route: { page: 'masjid-finder' }, icon: MapPin, iconBg: 'bg-gradient-to-br from-sky-500 to-blue-700 text-white' },
        { label: 'Hajj & Umrah', meta: 'Tawaf Counter', route: { page: 'hajj-umrah' }, icon: Landmark, iconBg: 'bg-gradient-to-br from-stone-600 to-amber-800 text-white' },
      ],
    },
    {
      title: 'AI & Tools',
      items: [
        { label: 'Noor AI Chat', meta: 'Islam & Science', route: { page: 'youtube-ai' }, icon: Sparkles, iconBg: 'bg-gradient-to-br from-[#0F766E] to-[#B45309] text-white' },
        { label: 'Ibadat Tracker', meta: 'Namaz & Habits', route: { page: 'tracker' }, icon: CheckSquare, iconBg: 'bg-gradient-to-br from-teal-500 to-cyan-700 text-white' },
        { label: 'Surah Video Mode', meta: '16:9 & Shorts', route: { page: 'cinema', surahId: 1 }, icon: Clapperboard, iconBg: 'bg-gradient-to-br from-red-500 to-rose-700 text-white' },
      ],
    },
    {
      title: 'Scripture & Worship',
      items: [
        { label: 'The Quran', meta: '114 Surahs', route: { page: 'quran' }, icon: BookOpen, iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-700 text-white' },
        { label: 'Hadith Collections', meta: '9 Books', route: { page: 'hadith' }, icon: Compass, iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-700 text-white' },
        { label: 'Namaz Guide', meta: 'Method & Rakats', route: { page: 'namaz' }, icon: Layers, iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white' },
        { label: 'Masnoon Duas', meta: 'Daily Prayers', route: { page: 'duas' }, icon: Heart, iconBg: 'bg-gradient-to-br from-rose-500 to-pink-700 text-white' },
        { label: 'Durood Shareef', meta: '24 Salawat', route: { page: 'durood' }, icon: Sparkles, iconBg: 'bg-gradient-to-br from-violet-500 to-purple-700 text-white' },
        { label: '6 Kalmas', meta: 'Arabic, EN & UR', route: { page: 'kalmas' }, icon: ShieldCheck, iconBg: 'bg-gradient-to-br from-sky-500 to-blue-700 text-white' },
        { label: 'Digital Tasbeeh', meta: 'Zikr Counter', route: { page: 'tasbeeh' }, icon: Repeat, iconBg: 'bg-gradient-to-br from-indigo-500 to-violet-700 text-white' },
      ],
    },
    {
      title: 'Knowledge & Heritage',
      items: [
        { label: 'Daily Articles', meta: 'English & اردو', route: { page: 'articles' }, icon: FileText, iconBg: 'bg-gradient-to-br from-cyan-600 to-teal-700 text-white' },
        { label: 'History & Prophets', meta: '35 Figures', route: { page: 'history' }, icon: Clock, iconBg: 'bg-gradient-to-br from-orange-500 to-amber-700 text-white' },
        { label: 'Muslim Names', meta: '563 Meanings', route: { page: 'names' }, icon: Users, iconBg: 'bg-gradient-to-br from-pink-500 to-rose-600 text-white' },
        { label: 'Eids & Blessed Days', meta: 'Sunnah Guide', route: { page: 'eids' }, icon: CalendarHeart, iconBg: 'bg-gradient-to-br from-yellow-500 to-amber-600 text-white' },
      ],
    },
    {
      title: 'Personal',
      items: [
        { label: 'Bookmarks & Notes', meta: `${bookmarks.length} saved`, route: { page: 'bookmarks' }, icon: Bookmark, iconBg: 'bg-gradient-to-br from-sky-600 to-indigo-600 text-white' },
        { label: 'Offline Library', meta: `${offlineSurahIds.length + 6} Surahs`, route: { page: 'offline' }, icon: WifiOff, iconBg: 'bg-gradient-to-br from-slate-500 to-slate-700 text-white' },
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
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl shadow-xs ${item.iconBg}`}>
                          <Icon className="h-4 w-4" strokeWidth={2} />
                        </span>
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
