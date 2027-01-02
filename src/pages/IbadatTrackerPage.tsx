import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getTodayDates } from '../lib/islamicDate';

interface CustomHabit {
  id: string;
  label: string;
}

interface DayRecord {
  prayers: Record<string, boolean>;
  quranPages: number;
  habits: Record<string, boolean>;
  tasbeeh: { subhanallah: number; alhamdulillah: number; allahuakbar: number };
}

interface TrackerStore {
  quranGoal: number;
  customHabits: CustomHabit[];
  days: Record<string, DayRecord>;
}

const STORAGE_KEY = 'noor_ibadat_tracker_v1';

const PRAYERS = [
  { id: 'fajr', label: 'Fajr', urdu: 'فجر', time: 'Dawn' },
  { id: 'dhuhr', label: 'Dhuhr', urdu: 'ظہر', time: 'Noon' },
  { id: 'asr', label: 'Asr', urdu: 'عصر', time: 'Afternoon' },
  { id: 'maghrib', label: 'Maghrib', urdu: 'مغرب', time: 'Sunset' },
  { id: 'isha', label: 'Isha', urdu: 'عشاء', time: 'Night' },
];

const DEFAULT_HABITS = [
  { id: 'morning-azkar', label: 'Morning Azkar', sub: 'Subah ke masnoon azkar' },
  { id: 'evening-azkar', label: 'Evening Azkar', sub: 'Shaam ke masnoon azkar' },
  { id: 'ayatul-kursi', label: 'Ayat al-Kursi', sub: 'After obligatory prayers' },
  { id: 'durood', label: 'Durood Shareef', sub: 'At least 100× today' },
  { id: 'istighfar', label: 'Istighfar & Tawbah', sub: 'Seeking forgiveness' },
  { id: 'surah-mulk', label: 'Surah Al-Mulk', sub: 'Recite before sleeping' },
  { id: 'kindness', label: 'Sadaqah / Kindness', sub: 'Smile, help, or charity' },
  { id: 'parents', label: 'Respect Parents', sub: 'Dua or kind words' },
];

function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function emptyDay(): DayRecord {
  return {
    prayers: {},
    quranPages: 0,
    habits: {},
    tasbeeh: { subhanallah: 0, alhamdulillah: 0, allahuakbar: 0 },
  };
}

function loadStore(): TrackerStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { quranGoal: 4, customHabits: [], days: {} };
    const parsed = JSON.parse(raw);
    return {
      quranGoal: typeof parsed.quranGoal === 'number' && parsed.quranGoal > 0 ? parsed.quranGoal : 4,
      customHabits: Array.isArray(parsed.customHabits) ? parsed.customHabits : [],
      days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
    };
  } catch {
    return { quranGoal: 4, customHabits: [], days: {} };
  }
}

export const IbadatTrackerPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [store, setStore] = useState<TrackerStore>(() => loadStore());
  const [dayOffset, setDayOffset] = useState(0); // 0 = today, -1 = yesterday, etc.
  const [newHabit, setNewHabit] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore storage quota errors
    }
  }, [store]);

  const selectedDate = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset, 12, 0, 0);
  }, [dayOffset]);

  const selectedKey = formatDateKey(selectedDate);
  const dateInfo = getTodayDates(selectedDate);
  const dayData: DayRecord = store.days[selectedKey] ?? emptyDay();

  const allHabits = useMemo(
    () => [
      ...DEFAULT_HABITS,
      ...store.customHabits.map((c) => ({ id: c.id, label: c.label, sub: 'Personal habit', custom: true })),
    ],
    [store.customHabits]
  );

  const calcCompletion = (rec: DayRecord | undefined) => {
    const total = PRAYERS.length + allHabits.length + 1; // +1 for quran goal
    if (!rec) return { done: 0, total, pct: 0 };
    const pDone = PRAYERS.filter((p) => rec.prayers[p.id]).length;
    const hDone = allHabits.filter((h) => rec.habits[h.id]).length;
    const qDone = rec.quranPages >= store.quranGoal ? 1 : 0;
    const done = pDone + hDone + qDone;
    return { done, total, pct: Math.round((done / total) * 100) };
  };

  const todayStats = calcCompletion(dayData);
  const prayersDone = PRAYERS.filter((p) => dayData.prayers[p.id]).length;

  // Calculate 7-day strip & streaks
  const weekStrip = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 7 }).map((_, i) => {
      const offset = i - 6; // -6 .. 0
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, 12, 0, 0);
      const key = formatDateKey(dt);
      const stats = calcCompletion(store.days[key]);
      return {
        offset,
        key,
        weekday: dt.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: dt.getDate(),
        pct: stats.pct,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.days, store.quranGoal, allHabits.length]);

  const { currentStreak, bestStreak } = useMemo(() => {
    const keys = Object.keys(store.days).sort();
    const isActiveDay = (key: string) => {
      const rec = store.days[key];
      if (!rec) return false;
      const pCount = PRAYERS.filter((p) => rec.prayers[p.id]).length;
      const hCount = allHabits.filter((h) => rec.habits[h.id]).length;
      return pCount >= 1 || hCount >= 1 || rec.quranPages >= 1;
    };

    let cur = 0;
    const now = new Date();
    for (let i = 0; i < 365; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i, 12, 0, 0);
      const key = formatDateKey(dt);
      if (isActiveDay(key)) {
        cur++;
      } else if (i === 0) {
        // Don't break streak if today hasn't started yet
        continue;
      } else {
        break;
      }
    }

    let best = cur;
    let run = 0;
    let prevDate: Date | null = null;
    for (const k of keys) {
      if (!isActiveDay(k)) continue;
      const [y, m, d] = k.split('-').map(Number);
      const dt = new Date(y, m - 1, d, 12, 0, 0);
      if (prevDate && Math.round((dt.getTime() - prevDate.getTime()) / 86_400_000) === 1) {
        run++;
      } else {
        run = 1;
      }
      if (run > best) best = run;
      prevDate = dt;
    }
    return { currentStreak: cur, bestStreak: best };
  }, [store.days, allHabits]);

  const patchDay = (updater: (prev: DayRecord) => DayRecord) => {
    setStore((prev) => {
      const existing = prev.days[selectedKey] ?? emptyDay();
      return {
        ...prev,
        days: { ...prev.days, [selectedKey]: updater(existing) },
      };
    });
  };

  const togglePrayer = (id: string) => {
    patchDay((d) => ({
      ...d,
      prayers: { ...d.prayers, [id]: !d.prayers[id] },
    }));
  };

  const toggleHabit = (id: string) => {
    patchDay((d) => ({
      ...d,
      habits: { ...d.habits, [id]: !d.habits[id] },
    }));
  };

  const adjustQuran = (delta: number) => {
    patchDay((d) => ({
      ...d,
      quranPages: Math.max(0, Math.min(200, d.quranPages + delta)),
    }));
  };

  const bumpTasbeeh = (field: keyof DayRecord['tasbeeh'], limit: number) => {
    patchDay((d) => {
      const cur = d.tasbeeh?.[field] ?? 0;
      const next = cur >= limit ? 0 : cur + 1;
      return { ...d, tasbeeh: { ...d.tasbeeh, [field]: next } };
    });
  };

  const addCustomHabit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newHabit.trim();
    if (!trimmed) return;
    const item: CustomHabit = { id: `custom-${Date.now()}`, label: trimmed };
    setStore((prev) => ({ ...prev, customHabits: [...prev.customHabits, item] }));
    setNewHabit('');
    showToast('Habit added!');
  };

  const removeCustomHabit = (id: string) => {
    setStore((prev) => ({
      ...prev,
      customHabits: prev.customHabits.filter((h) => h.id !== id),
    }));
  };

  const resetToday = () => {
    patchDay(() => emptyDay());
    showToast('Cleared progress for this day');
  };

  const quranPct = Math.min(100, Math.round((dayData.quranPages / Math.max(1, store.quranGoal)) * 100));

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-20 sm:px-6 md:pt-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#6CC0B1]">
            {dateInfo.hijri} · {dayOffset === 0 ? 'Today' : dayOffset === -1 ? 'Yesterday' : dateInfo.gregorian}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#17211D] dark:text-[#EAF0EC]">
            Daily Ibadat Tracker
          </h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setDayOffset((d) => Math.max(-6, d - 1))}
            disabled={dayOffset <= -6}
            aria-label="Previous day"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE4DE] bg-white text-[#17211D] hover:bg-[#F2F5F2] disabled:opacity-35 cursor-pointer dark:border-[#24322D] dark:bg-[#131B18] dark:text-[#EAF0EC]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setDayOffset(0)}
            className="h-9 rounded-lg border border-[#DCE4DE] bg-white px-3 text-xs font-semibold text-[#17211D] hover:bg-[#F2F5F2] cursor-pointer whitespace-nowrap dark:border-[#24322D] dark:bg-[#131B18] dark:text-[#EAF0EC]"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setDayOffset((d) => Math.min(0, d + 1))}
            disabled={dayOffset >= 0}
            aria-label="Next day"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE4DE] bg-white text-[#17211D] hover:bg-[#F2F5F2] disabled:opacity-35 cursor-pointer dark:border-[#24322D] dark:bg-[#131B18] dark:text-[#EAF0EC]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Overview Stats Strip */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-[#E2E7E3] bg-white p-5 dark:border-[#1E2A26] dark:bg-[#131B18]">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3" className="text-[#E6ECE8] dark:text-[#21302A]" />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="#1D6A5F"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${(todayStats.pct / 100) * 97.4} 97.4`}
              />
            </svg>
            <span className="absolute font-mono text-sm font-bold tabular-nums text-[#17211D] dark:text-[#EAF0EC]">
              {todayStats.pct}%
            </span>
          </div>
          <div>
            <p className="text-xs text-[#64746D] dark:text-[#8FA099]">Daily Progress</p>
            <p className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[#17211D] dark:text-[#EAF0EC]">
              {todayStats.done} / {todayStats.total}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-[#E2E7E3] bg-white p-5 dark:border-[#1E2A26] dark:bg-[#131B18]">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#9A7D43]/12 text-[#9A7D43] dark:bg-[#E8C97E]/15 dark:text-[#E8C97E]">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-[#64746D] dark:text-[#8FA099]">Current Streak</p>
            <p className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[#17211D] dark:text-[#EAF0EC]">
              {currentStreak} {currentStreak === 1 ? 'Day' : 'Days'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-[#E2E7E3] bg-white p-5 dark:border-[#1E2A26] dark:bg-[#131B18]">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1D6A5F]/12 text-[#1D6A5F] dark:bg-[#6CC0B1]/15 dark:text-[#6CC0B1]">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-[#64746D] dark:text-[#8FA099]">Best Streak</p>
            <p className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[#17211D] dark:text-[#EAF0EC]">
              {bestStreak} {bestStreak === 1 ? 'Day' : 'Days'}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive 7-Day History Bar */}
      <div className="mt-4 grid grid-cols-7 gap-2 rounded-2xl border border-[#E2E7E3] bg-white p-3 dark:border-[#1E2A26] dark:bg-[#131B18]">
        {weekStrip.map((d) => {
          const active = d.offset === dayOffset;
          return (
            <button
              key={d.key}
              type="button"
              onClick={() => setDayOffset(d.offset)}
              className={`flex flex-col items-center gap-1.5 rounded-xl py-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1D6A5F] text-white'
                  : 'hover:bg-[#F3F6F4] text-[#4B5A53] dark:text-[#B5C4BE] dark:hover:bg-[#1C2824]'
              }`}
            >
              <span className="text-[10.5px] font-medium opacity-80">{d.weekday}</span>
              <span className="font-mono text-xs font-semibold tabular-nums">{d.dayNum}</span>
              <div className={`h-1 w-7 rounded-full overflow-hidden ${active ? 'bg-white/30' : 'bg-[#E2E7E3] dark:bg-[#24342E]'}`}>
                <div
                  className={`h-full rounded-full ${active ? 'bg-white' : 'bg-[#1D6A5F] dark:bg-[#6CC0B1]'}`}
                  style={{ width: `${d.pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* 5 Daily Prayers (Namaz) */}
      <section className="mt-7">
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="font-display text-xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            5 Daily Prayers
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#1D6A5F] dark:text-[#6CC0B1]">
            {prayersDone} / 5 completed
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {PRAYERS.map((p) => {
            const done = Boolean(dayData.prayers[p.id]);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => togglePrayer(p.id)}
                className={`flex flex-col items-center justify-center rounded-2xl border px-3 py-4 transition-all cursor-pointer ${
                  done
                    ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white'
                    : 'border-[#E2E7E3] bg-white text-[#17211D] hover:border-[#1D6A5F] dark:border-[#1E2A26] dark:bg-[#131B18] dark:text-[#EAF0EC]'
                }`}
              >
                <div
                  className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full border ${
                    done
                      ? 'border-white/40 bg-white/20 text-white'
                      : 'border-[#CBD5CE] text-transparent dark:border-[#2E4039]'
                  }`}
                >
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </div>
                <span className="text-sm font-semibold">{p.label}</span>
                <span className={`font-urdu text-sm leading-tight ${done ? 'text-white/90' : 'text-[#64746D] dark:text-[#8FA099]'}`}>
                  {p.urdu}
                </span>
                <span className={`mt-1 text-[10.5px] ${done ? 'text-white/75' : 'text-[#6E7E77] dark:text-[#7E9089]'}`}>
                  {p.time}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quran Tilawat Goal + Quick Zikr Counter */}
      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-[#E2E7E3] bg-white p-5 dark:border-[#1E2A26] dark:bg-[#131B18]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                Quran Reading Goal
              </h2>
              <p className="mt-0.5 text-xs text-[#64746D] dark:text-[#8FA099]">
                Daily pages read · Target: {store.quranGoal} pages
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'quran' })}
              className="inline-flex items-center gap-1 rounded-lg border border-[#DCE4DE] px-2.5 py-1.5 text-[11px] font-medium text-[#1D6A5F] hover:bg-[#EEF6F3] cursor-pointer whitespace-nowrap dark:border-[#273832] dark:text-[#6CC0B1] dark:hover:bg-[#1B2B26]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Open Quran</span>
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => adjustQuran(-1)}
                aria-label="Decrease pages"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE4DE] text-[#17211D] hover:bg-[#F3F6F4] cursor-pointer dark:border-[#273832] dark:text-[#EAF0EC] dark:hover:bg-[#1C2824]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[68px] text-center font-mono text-2xl font-bold tabular-nums text-[#17211D] dark:text-[#EAF0EC]">
                {dayData.quranPages}
              </span>
              <button
                type="button"
                onClick={() => adjustQuran(1)}
                aria-label="Increase pages"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D6A5F] text-white hover:bg-[#155249] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => adjustQuran(5)}
              className="h-10 rounded-xl border border-[#DCE4DE] px-3 font-mono text-xs font-semibold text-[#1D6A5F] hover:bg-[#EEF6F3] cursor-pointer dark:border-[#273832] dark:text-[#6CC0B1]"
            >
              +5
            </button>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E6ECE8] dark:bg-[#21302A]">
            <div
              className="h-full rounded-full bg-[#1D6A5F] transition-all duration-300 dark:bg-[#6CC0B1]"
              style={{ width: `${quranPct}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11.5px] text-[#64746D] dark:text-[#8FA099]">
            <span>{quranPct >= 100 ? 'Daily goal achieved!' : `${quranPct}% complete`}</span>
            <label className="inline-flex items-center gap-1.5">
              <span>Goal:</span>
              <select
                value={store.quranGoal}
                onChange={(e) => setStore((p) => ({ ...p, quranGoal: Number(e.target.value) }))}
                className="rounded border border-[#DCE4DE] bg-transparent px-1.5 py-0.5 text-[11px] font-mono dark:border-[#273832]"
              >
                {[1, 2, 4, 6, 10, 20].map((n) => (
                  <option key={n} value={n} className="text-[#17211D]">
                    {n} pages
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E2E7E3] bg-white p-5 dark:border-[#1E2A26] dark:bg-[#131B18]">
          <h2 className="font-display text-lg font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Quick Sunnah Zikr
          </h2>
          <p className="mt-0.5 text-xs text-[#64746D] dark:text-[#8FA099]">
            Tap each counter to track Fatimah Tasbeeh (33 · 33 · 34)
          </p>
          <div className="mt-4 space-y-2.5">
            {(
              [
                ['subhanallah', 'سُبْحَانَ اللَّهِ', 'SubhanAllah', 33],
                ['alhamdulillah', 'الْحَمْدُ لِلَّهِ', 'Alhamdulillah', 33],
                ['allahuakbar', 'اللَّهُ أَكْبَرُ', 'Allahu Akbar', 34],
              ] as const
            ).map(([key, ar, en, limit]) => {
              const count = dayData.tasbeeh?.[key] ?? 0;
              const done = count >= limit;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => bumpTasbeeh(key, limit)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    done
                      ? 'border-[#1D6A5F]/50 bg-[#EEF6F3] dark:border-[#6CC0B1]/40 dark:bg-[#192A25]'
                      : 'border-[#E2E7E3] hover:border-[#1D6A5F] dark:border-[#24322D]'
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">{en}</p>
                    <p className="font-arabic text-base leading-tight text-[#9A7D43] dark:text-[#E8C97E]">
                      {ar}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-bold tabular-nums text-[#1D6A5F] dark:text-[#6CC0B1]">
                    {count} / {limit}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Sunnah & Azkar Daily Checklist */}
      <section className="mt-7">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Sunnah &amp; Daily Azkar
          </h2>
          <button
            type="button"
            onClick={resetToday}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#64746D] hover:text-[#17211D] cursor-pointer dark:text-[#8FA099] dark:hover:text-[#EAF0EC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Day</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {allHabits.map((h) => {
            const checked = Boolean(dayData.habits[h.id]);
            const isCustom = Boolean('custom' in h && h.custom);
            return (
              <div
                key={h.id}
                onClick={() => toggleHabit(h.id)}
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors cursor-pointer ${
                  checked
                    ? 'border-[#1D6A5F]/45 bg-[#EEF6F3] dark:border-[#6CC0B1]/40 dark:bg-[#162722]'
                    : 'border-[#E2E7E3] bg-white hover:border-[#1D6A5F] dark:border-[#1E2A26] dark:bg-[#131B18]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      checked
                        ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white'
                        : 'border-[#C5D0C9] dark:border-[#2F423B]'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`truncate text-sm font-medium ${
                        checked
                          ? 'text-[#154F47] line-through opacity-80 dark:text-[#8CD4C6]'
                          : 'text-[#17211D] dark:text-[#EAF0EC]'
                      }`}
                    >
                      {h.label}
                    </p>
                    <p className="truncate text-[11px] text-[#64746D] dark:text-[#8FA099]">{h.sub}</p>
                  </div>
                </div>
                {isCustom && (
                  <button
                    type="button"
                    aria-label="Remove habit"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeCustomHabit(h.id);
                    }}
                    className="p-1 text-[#9F3A3A] hover:opacity-80 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Add personal custom habit */}
        <form onSubmit={addCustomHabit} className="mt-3 flex gap-2">
          <input
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            placeholder="Apni aadat add karein (e.g. Tahajjud, Revise 1 Ayah)…"
            className="h-11 flex-1 rounded-xl border border-[#DCE4DE] bg-white px-3.5 text-sm text-[#17211D] placeholder:text-[#7B8B84] focus:border-[#1D6A5F] focus:outline-none dark:border-[#24322D] dark:bg-[#131B18] dark:text-[#EAF0EC]"
          />
          <button
            type="submit"
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-[#1D6A5F] px-4 text-sm font-semibold text-white hover:bg-[#155249] cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        </form>
      </section>
    </div>
  );
};
