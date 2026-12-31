import React from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarHeart,
  Clock,
  Compass,
  GraduationCap,
  Heart,
  Layers,
  Moon,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  WifiOff,
} from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import { TOTAL_NAMES_COUNT } from '../data/muslimNamesData';
import type { Route } from '../types';

const LEFT_HERO_IMG = '/src/assets/images/noor_left_arch_1798712756333.jpg';
const RIGHT_HERO_IMG = '/src/assets/images/noor_right_quran_1798712756826.jpg';

const SECTIONS: {
  title: string;
  arabic: string;
  subtitle: string;
  route: Route;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}[] = [
  {
    title: 'Quran',
    arabic: 'القرآن الكريم',
    subtitle: '114 Surahs · Arabic & Urdu audio · Dedicated Ayat & Tafseer pages',
    route: { page: 'quran' },
    icon: BookOpen,
  },
  {
    title: 'Hadith',
    arabic: 'الحديث الشريف',
    subtitle: '9 complete collections · 36,000+ Hadiths in Arabic, Urdu & English',
    route: { page: 'hadith' },
    icon: Compass,
  },
  {
    title: 'Durood',
    arabic: 'الصلاة على النبي',
    subtitle: 'Clean list of authentic Salawat · Dedicated page & counter for each',
    route: { page: 'durood' },
    icon: Sparkles,
  },
  {
    title: 'History',
    arabic: 'التاريخ الإسلامي',
    subtitle: 'All 25 Prophets from Adam (AS) to Muhammad ﷺ & key topic pages',
    route: { page: 'history' },
    icon: Clock,
  },
  {
    title: 'Duas',
    arabic: 'الأدعية المسنونة',
    subtitle: 'Face Noor, healing & 1,000+ authentic prophetic supplications',
    route: { page: 'duas' },
    icon: Heart,
  },
  {
    title: '6 Kalmas',
    arabic: 'الكلمات الست',
    subtitle: 'All 6 Kalmas on separate pages · Arabic audio, Urdu & English',
    route: { page: 'kalmas' },
    icon: ShieldCheck,
  },
  {
    title: 'Namaz',
    arabic: 'الصلاة',
    subtitle: 'Method, what is recited (Thana, Fatihah, Qunut) & Farz/Wajib/Nafl',
    route: { page: 'namaz' },
    icon: Layers,
  },
  {
    title: 'Learn Quran',
    arabic: 'تعليم القرآن',
    subtitle: 'A to Z Qaida with audio, Tajweed & proper Surah structure',
    route: { page: 'learn-quran' },
    icon: GraduationCap,
  },
  {
    title: 'Muslim Names',
    arabic: 'أسماء إسلامية',
    subtitle: `${TOTAL_NAMES_COUNT}+ Boy & Girl names with Arabic, Urdu & English meanings`,
    route: { page: 'names' },
    icon: Users,
  },
  {
    title: 'Eids & Days',
    arabic: 'الأعياد الإسلامية',
    subtitle: 'Eid al-Fitr, Eid al-Adha, Jumu\'ah & sacred nights — meaning & history',
    route: { page: 'eids' },
    icon: CalendarHeart,
  },
  {
    title: '3D Art Studio',
    arabic: 'استوديو الفن الإسلامي',
    subtitle: '56 controls · Facebook, YouTube & WhatsApp 3D Islamic calligraphy & stamps',
    route: { page: 'studio' },
    icon: Palette,
  },
];

export const HomePage: React.FC = () => {
  const { navigate, setSearchOpen, theme, toggleTheme, lastRead, offlineSurahIds } = useApp();
  const { bookmarks } = useBookmarks();

  return (
    <main className="mx-auto max-w-5xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
      {/* Editorial Triptych: Left Photo | Beautiful Noor Title | Right Photo */}
      <section className="grid grid-cols-2 items-center gap-4 sm:gap-6 md:grid-cols-12 md:gap-8">
        {/* Centered Title (first on mobile, center column on desktop) */}
        <div className="col-span-2 text-center md:order-2 md:col-span-4">
          <p className="ornament-rule font-arabic text-3xl text-[#1D6A5F] sm:text-4xl dark:text-[#55A99B]">
            نُورٌ
          </p>
          <h1 className="mt-2 font-wordmark text-[clamp(4.2rem,9.5vw,6.8rem)] leading-[0.88] font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Noor
          </h1>
          <p className="stylish-kicker mx-auto mt-4 max-w-xs text-base leading-relaxed text-[#52625B] sm:text-lg dark:text-[#9AA9A2]">
            A quiet sanctuary for Quran, Tafseer, Hadith, Namaz, Duas &amp; Islamic Heritage.
          </p>
          <p dir="rtl" className="mt-2 font-urdu text-base text-[#1D6A5F] dark:text-[#65BBA9]">
            روشنی، علم اور سکون کا ڈیجیٹل مرکز
          </p>
        </div>

        {/* Left Side Photograph */}
        <div className="col-span-1 md:order-1 md:col-span-4">
          <ImageWithFallback
            src={LEFT_HERO_IMG}
            alt="Sunlit limestone Islamic arches opening into an olive courtyard garden"
            containerClassName="aspect-[3/4] w-full rounded-2xl border border-[#E0E6E2] dark:border-[#273430]"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Side Photograph */}
        <div className="col-span-1 md:order-3 md:col-span-4">
          <ImageWithFallback
            src={RIGHT_HERO_IMG}
            alt="Open antique book on carved wooden stand beside a warm brass lantern and jasmine"
            containerClassName="aspect-[3/4] w-full rounded-2xl border border-[#E0E6E2] dark:border-[#273430]"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Clean Vertical List */}
      <section aria-label="Library sections" className="mx-auto mt-10 max-w-4xl sm:mt-12">
        <div className="divide-y divide-[#E0E6E2] overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:divide-[#273430] dark:border-[#273430] dark:bg-[#141C19]">
          {SECTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.route)}
                className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F3F6F4] sm:px-7 sm:py-5 cursor-pointer dark:hover:bg-[#192320]"
              >
                <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F4F1] text-[#1D6A5F] transition-colors group-hover:bg-[#1D6A5F] group-hover:text-white dark:bg-[#1D2824] dark:text-[#55A99B] dark:group-hover:bg-[#2A7F72] dark:group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl font-semibold leading-tight text-[#17211D] group-hover:text-[#1D6A5F] sm:text-[1.75rem] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#52625B] sm:text-sm dark:text-[#9AA9A2]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="hidden font-arabic text-2xl text-[#52625B] sm:inline dark:text-[#9AA9A2]">
                    {item.arabic}
                  </span>
                  <ArrowRight className="h-4.5 w-4.5 text-[#8A9891] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D6A5F] dark:group-hover:text-[#55A99B]" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quiet Utility Row */}
      <section className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">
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
              navigate({ page: 'ayah', surahId: lastRead.surahId, ayahNumber: lastRead.ayahNumber })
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
