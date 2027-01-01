import React, { useMemo } from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  CalendarHeart,
  Clock,
  Compass,
  GraduationCap,
  Heart,
  Layers,
  Moon,
  Repeat,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  WifiOff,
} from 'lucide-react';
import heroSingleImg from '../assets/images/studio_bg_marble_arch_1798718036495.jpg';
import { DailyIslamicCard } from '../components/DailyIslamicCard';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import { TOTAL_NAMES_COUNT } from '../data/muslimNamesData';
import { getTodayDates } from '../lib/islamicDate';
import type { Route } from '../types';

const SECTIONS: {
  title: string;
  arabic: string;
  subtitle: string;
  route: Route;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}[] = [
  {
    title: 'Quran',
    arabic: 'القرآن',
    subtitle: '114 Surahs · Audio & Ayat Marker',
    route: { page: 'quran' },
    icon: BookOpen,
  },
  {
    title: 'Hadith',
    arabic: 'الحديث',
    subtitle: '9 Books · 36,000+ Hadiths',
    route: { page: 'hadith' },
    icon: Compass,
  },
  {
    title: 'Durood',
    arabic: 'درود شریف',
    subtitle: 'All Authentic Salawat & Counter',
    route: { page: 'durood' },
    icon: Sparkles,
  },
  {
    title: 'Duas',
    arabic: 'الأدعية',
    subtitle: '1,000+ Masnoon Supplications',
    route: { page: 'duas' },
    icon: Heart,
  },
  {
    title: 'Tasbeeh',
    arabic: 'تسبیح',
    subtitle: 'Digital Zikr Ring & Daily Total',
    route: { page: 'tasbeeh' },
    icon: Repeat,
  },
  {
    title: 'Namaz',
    arabic: 'الصلاة',
    subtitle: 'Method, Recitations & Rakats',
    route: { page: 'namaz' },
    icon: Layers,
  },
  {
    title: '6 Kalmas',
    arabic: 'الكلمات',
    subtitle: 'Arabic Audio, Urdu & English',
    route: { page: 'kalmas' },
    icon: ShieldCheck,
  },
  {
    title: 'History',
    arabic: 'التاريخ',
    subtitle: '35+ Prophets · Multi-Chapter Life',
    route: { page: 'history' },
    icon: Clock,
  },
  {
    title: 'Learn Quran',
    arabic: 'تعليم',
    subtitle: 'A–Z Qaida & Full Surahs',
    route: { page: 'learn-quran' },
    icon: GraduationCap,
  },
  {
    title: 'Muslim Names',
    arabic: 'أسماء',
    subtitle: `${TOTAL_NAMES_COUNT}+ Boy & Girl Meanings`,
    route: { page: 'names' },
    icon: Users,
  },
  {
    title: 'Eids & Days',
    arabic: 'الأعياد',
    subtitle: 'Sacred Nights, Virtues & Duas',
    route: { page: 'eids' },
    icon: CalendarHeart,
  },
  {
    title: 'Bookmarks',
    arabic: 'محفوظ',
    subtitle: 'Saved Ayats, Notes & Markers',
    route: { page: 'bookmarks' },
    icon: Bookmark,
  },
];

export const HomePage: React.FC = () => {
  const { navigate, setSearchOpen, theme, toggleTheme, lastRead, offlineSurahIds } = useApp();
  const { bookmarks } = useBookmarks();
  const today = useMemo(() => getTodayDates(), []);

  return (
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12">
      {/* Centered Hero Title + Single Serene Image Below */}
      <section className="mx-auto max-w-4xl text-center">
        <p className="inline-flex items-center gap-2 text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">
          <CalendarDays className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
          <span>{today.gregorian}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#1D6A5F] dark:text-[#55A99B]">{today.hijri}</span>
        </p>

        <div className="mt-4">
          <p className="ornament-rule font-arabic text-3xl text-[#1D6A5F] sm:text-4xl dark:text-[#55A99B]">
            نُورٌ
          </p>
          <h1 className="mt-1 font-wordmark text-[clamp(4.2rem,10vw,6.8rem)] leading-[0.9] font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Noor
          </h1>
          <p className="stylish-kicker mx-auto mt-3 max-w-lg text-base leading-relaxed text-[#52625B] sm:text-lg dark:text-[#9AA9A2]">
            A quiet sanctuary for Quran, Hadith, Durood, Duas, Namaz &amp; Islamic Heritage.
          </p>
          <p dir="rtl" className="mt-1.5 font-urdu text-base text-[#1D6A5F] dark:text-[#65BBA9]">
            روشنی، علم اور سکون کا ڈیجیٹل مرکز
          </p>
        </div>

        {/* Single Serene Hero Photograph Below Brand Name */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-[#E0E6E2] dark:border-[#273430]">
          <ImageWithFallback
            src={heroSingleImg}
            alt="Sunlit carved marble Islamic archways with warm morning light"
            containerClassName="aspect-[16/9] max-h-[420px] w-full"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Beautiful Icon-on-Top Library Grid */}
      <section aria-label="Library sections" className="mx-auto mt-10 max-w-4xl">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 sm:gap-4">
          {SECTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.route)}
                className="group flex flex-col items-center rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D6A5F]/45 hover:shadow-sm cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/45 dark:hover:bg-[#192320]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4F1] text-[#1D6A5F] transition-colors group-hover:bg-[#1D6A5F] group-hover:text-white dark:bg-[#1C2A25] dark:text-[#65BBA9] dark:group-hover:bg-[#2A7F72] dark:group-hover:text-white">
                  <Icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                </span>
                <span className="mt-3 font-display text-lg font-semibold leading-tight text-[#17211D] group-hover:text-[#1D6A5F] sm:text-xl dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                  {item.title}
                </span>
                <span dir="rtl" className="mt-0.5 font-arabic text-base text-[#1D6A5F]/85 dark:text-[#65BBA9]/85">
                  {item.arabic}
                </span>
                <span className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#52625B] dark:text-[#9AA9A2]">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Ready-Made 3D Islamic Picture (Auto-rotates daily: Hadith / Dua / Durood / Quran) */}
      <DailyIslamicCard />

      {/* Quiet Utility Row */}
      <section className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 hover:text-[#17211D] cursor-pointer dark:hover:text-[#EAF0EC]"
        >
          <Search className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span>Search</span>
        </button>

        {lastRead && (
          <button
            type="button"
            onClick={() =>
              navigate({ page: 'surah', surahId: lastRead.surahId })
            }
            className="inline-flex min-h-[36px] items-center gap-1.5 text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#55A99B]"
          >
            <BookOpen className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span className="tabular-nums">
              Continue {lastRead.surahName} {lastRead.surahId}:{lastRead.ayahNumber}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() => navigate({ page: 'bookmarks' })}
          className="inline-flex min-h-[36px] items-center gap-1.5 hover:text-[#17211D] cursor-pointer dark:hover:text-[#EAF0EC]"
        >
          <Bookmark className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span className="tabular-nums">Bookmarks ({bookmarks.length})</span>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'offline' })}
          className="inline-flex min-h-[36px] items-center gap-1.5 hover:text-[#17211D] cursor-pointer dark:hover:text-[#EAF0EC]"
        >
          <WifiOff className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span className="tabular-nums">Offline ({offlineSurahIds.length + 6})</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex min-h-[36px] items-center gap-1.5 hover:text-[#17211D] cursor-pointer dark:hover:text-[#EAF0EC]"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Dark Mode</span>
            </>
          )}
        </button>

        <PWAInstallButton compact />
      </section>
    </main>
  );
};
