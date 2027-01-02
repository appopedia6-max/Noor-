import React, { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarHeart,
  CheckSquare,
  Clapperboard,
  Clock,
  Compass,
  FileText,
  Flame,
  Heart,
  Layers,
  Repeat,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  WifiOff,
} from 'lucide-react';
import { DailyIslamicCard } from '../components/DailyIslamicCard';
import { useApp } from '../context/AppContext';
import { getTodayDates } from '../lib/islamicDate';
import type { Route } from '../types';

interface HubTile {
  label: string;
  sub: string;
  route: Route;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
  iconBg: string;
  cardTint: string;
}

const MAIN_TILES: HubTile[] = [
  {
    label: 'Quran',
    sub: '114 Surahs',
    route: { page: 'quran' },
    icon: BookOpen,
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-emerald-500/25',
    cardTint: 'hover:border-emerald-300 dark:hover:border-emerald-700/60',
  },
  {
    label: 'Hadith',
    sub: '9 Books',
    route: { page: 'hadith' },
    icon: Compass,
    iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-700 text-white shadow-blue-500/25',
    cardTint: 'hover:border-blue-300 dark:hover:border-blue-700/60',
  },
  {
    label: 'Tracker',
    sub: 'Daily Ibadat',
    route: { page: 'tracker' },
    icon: CheckSquare,
    iconBg: 'bg-gradient-to-br from-teal-500 to-cyan-700 text-white shadow-teal-500/25',
    cardTint: 'hover:border-teal-300 dark:hover:border-teal-700/60',
  },
  {
    label: 'Namaz',
    sub: 'Step Guide',
    route: { page: 'namaz' },
    icon: Layers,
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-amber-500/25',
    cardTint: 'hover:border-amber-300 dark:hover:border-amber-700/60',
  },
  {
    label: 'Duas',
    sub: 'Masnoon',
    route: { page: 'duas' },
    icon: Heart,
    iconBg: 'bg-gradient-to-br from-rose-500 to-pink-700 text-white shadow-rose-500/25',
    cardTint: 'hover:border-rose-300 dark:hover:border-rose-700/60',
  },
  {
    label: 'Durood',
    sub: '24 Salawat',
    route: { page: 'durood' },
    icon: Sparkles,
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-violet-500/25',
    cardTint: 'hover:border-violet-300 dark:hover:border-violet-700/60',
  },
  {
    label: '6 Kalmas',
    sub: 'AR · EN · UR',
    route: { page: 'kalmas' },
    icon: ShieldCheck,
    iconBg: 'bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-sky-500/25',
    cardTint: 'hover:border-sky-300 dark:hover:border-sky-700/60',
  },
  {
    label: 'Tasbeeh',
    sub: 'Zikr Counter',
    route: { page: 'tasbeeh' },
    icon: Repeat,
    iconBg: 'bg-gradient-to-br from-indigo-500 to-violet-700 text-white shadow-indigo-500/25',
    cardTint: 'hover:border-indigo-300 dark:hover:border-indigo-700/60',
  },
  {
    label: 'Names',
    sub: '563 Meanings',
    route: { page: 'names' },
    icon: Users,
    iconBg: 'bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-pink-500/25',
    cardTint: 'hover:border-pink-300 dark:hover:border-pink-700/60',
  },
  {
    label: 'History',
    sub: '35 Prophets',
    route: { page: 'history' },
    icon: Clock,
    iconBg: 'bg-gradient-to-br from-orange-500 to-amber-700 text-white shadow-orange-500/25',
    cardTint: 'hover:border-orange-300 dark:hover:border-orange-700/60',
  },
  {
    label: 'Eids',
    sub: 'Blessed Days',
    route: { page: 'eids' },
    icon: CalendarHeart,
    iconBg: 'bg-gradient-to-br from-yellow-500 to-amber-600 text-white shadow-yellow-500/25',
    cardTint: 'hover:border-yellow-300 dark:hover:border-yellow-700/60',
  },
  {
    label: 'Articles',
    sub: 'EN & اردو',
    route: { page: 'articles' },
    icon: FileText,
    iconBg: 'bg-gradient-to-br from-cyan-600 to-teal-700 text-white shadow-cyan-500/25',
    cardTint: 'hover:border-cyan-300 dark:hover:border-cyan-700/60',
  },
  {
    label: 'Surah Video',
    sub: 'Watch & Listen',
    route: { page: 'cinema', surahId: 1 },
    icon: Clapperboard,
    iconBg: 'bg-gradient-to-br from-red-500 to-rose-700 text-white shadow-red-500/25',
    cardTint: 'hover:border-red-300 dark:hover:border-red-700/60',
  },
  {
    label: 'Ask AI',
    sub: 'Chat & Answers',
    route: { page: 'youtube-ai' },
    icon: Sparkles,
    iconBg: 'bg-gradient-to-br from-[#0F766E] to-[#B45309] text-white shadow-teal-600/25',
    cardTint: 'hover:border-teal-300 dark:hover:border-teal-700/60',
  },
  {
    label: 'Saved',
    sub: 'Bookmarks',
    route: { page: 'bookmarks' },
    icon: Bookmark,
    iconBg: 'bg-gradient-to-br from-sky-600 to-indigo-600 text-white shadow-sky-500/25',
    cardTint: 'hover:border-sky-300 dark:hover:border-sky-700/60',
  },
  {
    label: 'Offline',
    sub: 'Downloaded',
    route: { page: 'offline' },
    icon: WifiOff,
    iconBg: 'bg-gradient-to-br from-slate-500 to-slate-700 text-white shadow-slate-500/25',
    cardTint: 'hover:border-slate-300 dark:hover:border-slate-600',
  },
];

const FEATURED_SURAHS = [
  { id: 1, name: 'Al-Fatihah', arabic: 'الفاتحة', meaning: 'The Opening', ayahs: 7, accent: 'from-emerald-500/15 to-teal-500/5 border-emerald-200/80 dark:border-emerald-800/50' },
  { id: 36, name: 'Ya-Sin', arabic: 'يس', meaning: 'Heart of Quran', ayahs: 83, accent: 'from-blue-500/15 to-indigo-500/5 border-blue-200/80 dark:border-blue-800/50' },
  { id: 67, name: 'Al-Mulk', arabic: 'الملك', meaning: 'The Sovereignty', ayahs: 30, accent: 'from-violet-500/15 to-purple-500/5 border-violet-200/80 dark:border-violet-800/50' },
  { id: 55, name: 'Ar-Rahman', arabic: 'الرحمن', meaning: 'The Most Merciful', ayahs: 78, accent: 'from-amber-500/15 to-orange-500/5 border-amber-200/80 dark:border-amber-800/50' },
  { id: 18, name: 'Al-Kahf', arabic: 'الكهف', meaning: 'Friday Reading', ayahs: 110, accent: 'from-rose-500/15 to-pink-500/5 border-rose-200/80 dark:border-rose-800/50' },
  { id: 56, name: 'Al-Waqiah', arabic: 'الواقعة', meaning: 'The Inevitable', ayahs: 96, accent: 'from-cyan-500/15 to-sky-500/5 border-cyan-200/80 dark:border-cyan-800/50' },
];

function getTodayTrackerSummary(): { prayers: number; quranPages: number } {
  try {
    const raw = localStorage.getItem('noor_ibadat_tracker_v1');
    if (!raw) return { prayers: 0, quranPages: 0 };
    const parsed = JSON.parse(raw);
    const now = new Date();
    const key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const day = parsed?.days?.[key];
    if (!day) return { prayers: 0, quranPages: 0 };
    const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].filter((p) => day.prayers?.[p]).length;
    return { prayers, quranPages: Number(day.quranPages) || 0 };
  } catch {
    return { prayers: 0, quranPages: 0 };
  }
}

export const HomePage: React.FC = () => {
  const { navigate, setSearchOpen } = useApp();
  const dates = useMemo(() => getTodayDates(), []);
  const tracker = useMemo(() => getTodayTrackerSummary(), []);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-5 pb-20 sm:px-6 md:pt-7">
      {/* 1. Colorful Warm Greeting Banner (Clean, Compact, Crystal Clear) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F766E] via-[#115E59] to-[#1E3A5F] p-5 text-white shadow-lg shadow-teal-900/15 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-amber-200/95">
              {dates.hijri} · {dates.gregorian}
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Assalamu Alaikum
            </h1>
            <p className="mt-1.5 text-sm text-teal-50/90 sm:text-[15px]">
              Quran, Hadith, Namaz, Duas, daily Ibadat tracker and Islamic knowledge — sab ek jagah, simple aur saaf.
            </p>

            {/* Instant Search Bar */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="mt-4 flex h-11 w-full max-w-md items-center gap-2.5 rounded-2xl bg-white/95 px-4 text-left text-sm text-[#52625B] shadow-sm transition-transform hover:scale-[1.01] cursor-pointer"
            >
              <Search className="h-4 w-4 shrink-0 text-[#0F766E]" />
              <span className="truncate">Search Surah, Hadith, Dua, Name…</span>
            </button>
          </div>

          {/* Today's Quick Ibadat Card */}
          <button
            type="button"
            onClick={() => navigate({ page: 'tracker' })}
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/12 p-4 text-left backdrop-blur-md transition-colors hover:bg-white/20 cursor-pointer md:w-72 md:flex-col md:items-start"
          >
            <div className="flex items-center gap-2 text-amber-200">
              <Flame className="h-4 w-4" />
              <span className="text-xs font-semibold">Today&apos;s Ibadat</span>
            </div>
            <div className="flex items-center gap-5 md:w-full md:justify-between">
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums leading-none">
                  {tracker.prayers}/5
                </p>
                <p className="mt-1 text-[11px] text-teal-50/80">Namaz done</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums leading-none">
                  {tracker.quranPages}
                </p>
                <p className="mt-1 text-[11px] text-teal-50/80">Quran pages</p>
              </div>
            </div>
            <span className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-white">
              Open Tracker <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </section>

      {/* 2. Colorful Compact Icon Hub (Every Section at One Glance!) */}
      <section className="mt-7">
        <div className="mb-3.5 flex items-baseline justify-between">
          <h2 className="font-display text-xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Explore Noor
          </h2>
          <span className="text-xs text-[#64746D] dark:text-[#8FA099]">
            Tap any icon to open
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 sm:gap-3">
          {MAIN_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.label}
                type="button"
                onClick={() => navigate(tile.route)}
                className={`group flex flex-col items-center justify-center rounded-2xl border border-[#E6EBE7] bg-white px-2 py-3.5 text-center shadow-[0_2px_10px_rgba(15,23,20,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer dark:border-[#1E2A26] dark:bg-[#131B18] ${tile.cardTint}`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm transition-transform duration-200 group-hover:scale-105 ${tile.iconBg}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <span className="mt-2 text-xs font-semibold text-[#17211D] leading-tight dark:text-[#EAF0EC]">
                  {tile.label}
                </span>
                <span className="mt-0.5 hidden sm:block text-[10.5px] text-[#6A7972] truncate max-w-full dark:text-[#8A9B94]">
                  {tile.sub}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Popular Quran Surahs (Colorful Gradient Cards) */}
      <section className="mt-8">
        <div className="mb-3.5 flex items-baseline justify-between">
          <h2 className="font-display text-xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Popular Surahs
          </h2>
          <button
            type="button"
            onClick={() => navigate({ page: 'quran' })}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer dark:text-[#6CC0B1]"
          >
            All 114 <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {FEATURED_SURAHS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => navigate({ page: 'surah', surahId: s.id })}
              className={`flex flex-col items-start justify-between rounded-2xl border bg-gradient-to-br p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer dark:bg-[#131B18] ${s.accent}`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tabular-nums text-[#52625B] dark:text-[#9AA9A2]">
                  {String(s.id).padStart(2, '0')}
                </span>
                <span dir="rtl" className="font-arabic text-xl leading-none text-[#17211D] dark:text-[#F4E3B8]">
                  {s.arabic}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">{s.name}</p>
                <p className="text-[11px] text-[#5B6B64] dark:text-[#8FA099]">
                  {s.meaning} · {s.ayahs}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Daily Ayat / Hadith / Dua Reflection Card */}
      <section className="mt-9">
        <div className="mb-3.5 flex items-baseline justify-between">
          <h2 className="font-display text-xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Daily Reflection
          </h2>
          <span className="text-xs text-[#64746D] dark:text-[#8FA099]">
            Save &amp; share as image
          </span>
        </div>
        <DailyIslamicCard />
      </section>
    </div>
  );
};
