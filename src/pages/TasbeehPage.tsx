import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, RotateCcw, Undo2, Vibrate } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface TasbeehPreset {
  id: string;
  labelEn: string;
  labelUr: string;
  arabic: string;
  target: number;
}

const TASBEEH_PRESETS: TasbeehPreset[] = [
  { id: 'subhanallah', labelEn: 'SubhanAllah', labelUr: 'سبحان اللہ', arabic: 'سُبْحَانَ ٱللَّٰهِ', target: 33 },
  { id: 'alhamdulillah', labelEn: 'Alhamdulillah', labelUr: 'الحمد للہ', arabic: 'ٱلْحَمْدُ لِلَّٰهِ', target: 33 },
  { id: 'allahuakbar', labelEn: 'Allahu Akbar', labelUr: 'اللہ اکبر', arabic: 'ٱللَّٰهُ أَكْبَرُ', target: 34 },
  { id: 'astaghfirullah', labelEn: 'Astaghfirullah', labelUr: 'استغفر اللہ', arabic: 'أَسْتَغْفِرُ ٱللَّٰهَ', target: 100 },
  { id: 'la-ilaha', labelEn: 'La ilaha illallah', labelUr: 'لا الہ الا اللہ', arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ', target: 100 },
  { id: 'durood', labelEn: 'Durood Shareef', labelUr: 'درود شریف', arabic: 'صَلَّى ٱللَّٰهُ عَلَيْهِ وَسَلَّمَ', target: 100 },
  { id: 'subhan-bihamdihi', labelEn: 'SubhanAllah wa Bihamdihi', labelUr: 'سبحان اللہ وبحمدہ', arabic: 'سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ', target: 100 },
  { id: 'lahawla', labelEn: 'La hawla wala quwwata', labelUr: 'لا حول ولا قوۃ الا باللہ', arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ', target: 33 },
];

const STORAGE_KEY = 'noor-tasbeeh-state-v1';

interface SavedTasbeeh {
  presetId: string;
  counts: Record<string, number>;
  rounds: Record<string, number>;
  lifetime: number;
  dailyDate: string;
  dailyTotal: number;
}

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

export const TasbeehPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [vibrateOn, setVibrateOn] = useState(true);
  const [pulse, setPulse] = useState(false);

  const [state, setState] = useState<SavedTasbeeh>(() => {
    const todayKey = getTodayKey();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedTasbeeh;
        return {
          ...parsed,
          dailyDate: todayKey,
          dailyTotal: parsed.dailyDate === todayKey ? parsed.dailyTotal ?? 0 : 0,
        };
      }
    } catch {
      // ignore
    }
    return {
      presetId: 'subhanallah',
      counts: {},
      rounds: {},
      lifetime: 0,
      dailyDate: todayKey,
      dailyTotal: 0,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const preset = useMemo(
    () => TASBEEH_PRESETS.find((p) => p.id === state.presetId) ?? TASBEEH_PRESETS[0],
    [state.presetId]
  );

  const currentCount = state.counts[preset.id] ?? 0;
  const currentRounds = state.rounds[preset.id] ?? 0;
  const progress = Math.min(1, currentCount / preset.target);
  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const handleTap = () => {
    if (vibrateOn && navigator.vibrate) {
      navigator.vibrate(currentCount + 1 >= preset.target ? [30, 40, 30] : 18);
    }
    setPulse(true);
    window.setTimeout(() => setPulse(false), 120);

    setState((prev) => {
      const todayKey = getTodayKey();
      const prevCount = prev.counts[preset.id] ?? 0;
      const nextRaw = prevCount + 1;
      const completedRound = nextRaw >= preset.target;
      const nextCount = completedRound ? 0 : nextRaw;
      if (completedRound) {
        showToast(`${preset.labelEn} · ${preset.target} complete!`);
      }
      return {
        ...prev,
        dailyDate: todayKey,
        dailyTotal: (prev.dailyDate === todayKey ? prev.dailyTotal : 0) + 1,
        lifetime: prev.lifetime + 1,
        counts: { ...prev.counts, [preset.id]: nextCount },
        rounds: completedRound
          ? { ...prev.rounds, [preset.id]: (prev.rounds[preset.id] ?? 0) + 1 }
          : prev.rounds,
      };
    });
  };

  const handleUndo = () => {
    setState((prev) => {
      const cur = prev.counts[preset.id] ?? 0;
      if (cur <= 0) return prev;
      return {
        ...prev,
        dailyTotal: Math.max(0, prev.dailyTotal - 1),
        lifetime: Math.max(0, prev.lifetime - 1),
        counts: { ...prev.counts, [preset.id]: cur - 1 },
      };
    });
  };

  const handleResetCurrent = () => {
    setState((prev) => ({
      ...prev,
      counts: { ...prev.counts, [preset.id]: 0 },
    }));
    showToast(`${preset.labelEn} counter reset`);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="inline-flex items-center gap-1 hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Home</span>
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Digital Tasbeeh</span>
      </nav>

      <header className="text-center">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Zikr &amp; Remembrance · تسبیح کاؤنٹر
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          Tasbeeh Counter
        </h1>
      </header>

      {/* Preset Selector */}
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {TASBEEH_PRESETS.map((p) => {
          const active = p.id === preset.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setState((prev) => ({ ...prev, presetId: p.id }))}
              className={`rounded-xl border px-3 py-2.5 text-center transition-colors cursor-pointer ${
                active
                  ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white dark:border-[#55A99B] dark:bg-[#2A7F72]'
                  : 'border-[#E0E6E2] bg-[#FFFFFF] text-[#17211D] hover:bg-[#F3F6F4] dark:border-[#273430] dark:bg-[#141C19] dark:text-[#EAF0EC]'
              }`}
            >
              <span className="block break-words text-xs font-semibold leading-snug">{p.labelEn}</span>
              <span className={`mt-0.5 block text-[11px] tabular-nums ${active ? 'text-white/85' : 'text-[#52625B] dark:text-[#9AA9A2]'}`}>
                Target {p.target}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Tactile Circular Tasbeeh */}
      <section className="mt-8 flex flex-col items-center rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] px-5 py-8 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
        <p dir="rtl" className="text-center font-arabic text-3xl text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
          {preset.arabic}
        </p>
        <p dir="rtl" className="mt-1 font-urdu text-base text-[#52625B] dark:text-[#9AA9A2]">
          {preset.labelUr}
        </p>

        <button
          type="button"
          onClick={handleTap}
          aria-label={`Tap to count ${preset.labelEn}`}
          className="relative mt-6 flex h-60 w-60 items-center justify-center rounded-full focus:outline-none cursor-pointer transition-transform active:scale-95"
          style={{ transform: pulse ? 'scale(0.96)' : 'scale(1)' }}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 240 240">
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-[#E6ECE8] dark:text-[#212E29]"
            />
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="text-[#1D6A5F] transition-[stroke-dashoffset] duration-150 dark:text-[#55A99B]"
            />
          </svg>
          <div className="flex flex-col items-center">
            <span className="font-display text-6xl font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
              {currentCount}
            </span>
            <span className="mt-1 text-xs font-medium text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
              of {preset.target} · Tap anywhere
            </span>
          </div>
        </button>

        {/* Action Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={currentCount === 0}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-4 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] disabled:opacity-40 cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
          >
            <Undo2 className="h-3.5 w-3.5" />
            <span>Undo</span>
          </button>

          <button
            type="button"
            onClick={handleResetCurrent}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-4 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setVibrateOn((v) => !v)}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-4 text-xs font-medium cursor-pointer ${
              vibrateOn
                ? 'border-[#1D6A5F]/40 bg-[#1D6A5F]/10 text-[#1D6A5F] dark:border-[#55A99B]/40 dark:text-[#55A99B]'
                : 'border-[#E0E6E2] text-[#52625B] dark:border-[#273430] dark:text-[#9AA9A2]'
            }`}
          >
            <Vibrate className="h-3.5 w-3.5" />
            <span>{vibrateOn ? 'Vibrate On' : 'Vibrate Off'}</span>
          </button>
        </div>

        {/* Clean Stats Row */}
        <div className="mt-7 grid w-full grid-cols-3 gap-3 border-t border-[#EDF1EE] pt-5 text-center dark:border-[#222E2A]">
          <div>
            <p className="text-[11px] text-[#52625B] dark:text-[#9AA9A2]">Rounds Done</p>
            <p className="font-display text-2xl font-semibold text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
              {currentRounds}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#52625B] dark:text-[#9AA9A2]">Today&apos;s Zikr</p>
            <p className="font-display text-2xl font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
              {state.dailyTotal}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#52625B] dark:text-[#9AA9A2]">All-Time Total</p>
            <p className="font-display text-2xl font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
              {state.lifetime}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};
