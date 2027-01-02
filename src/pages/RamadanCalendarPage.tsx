import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, CalendarDays, Check, Moon, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getSavedHijriOffset, getTodayDates, saveHijriOffset } from '../lib/islamicDate';

const KHATM_KEY = 'noor_khatm_30juz_v1';

const ISLAMIC_EVENTS = [
  { month: 1, day: 1, title: 'Islamic New Year', urdu: 'نیا ہجری سال', desc: 'Beginning of Muharram' },
  { month: 1, day: 10, title: 'Day of Ashura', urdu: 'یومِ عاشورہ', desc: 'Recommended Sunnah fast (9–10 Muharram)' },
  { month: 3, day: 12, title: "Rabi' al-Awwal", urdu: 'ربیع الاول', desc: 'Birth month of Prophet Muhammad ﷺ' },
  { month: 7, day: 27, title: "Isra' & Mi'raj", urdu: 'شبِ معراج', desc: 'The Night Journey & Ascent' },
  { month: 8, day: 15, title: 'Mid-Shaban', urdu: 'شبِ برات', desc: 'Night of mercy and preparation for Ramadan' },
  { month: 9, day: 1, title: 'Start of Ramadan', urdu: 'آغازِ رمضان', desc: 'Blessed month of fasting & Quran' },
  { month: 9, day: 27, title: 'Laylatul Qadr (odd nights)', urdu: 'شبِ قدر', desc: 'Seek in the last 10 odd nights of Ramadan' },
  { month: 10, day: 1, title: 'Eid al-Fitr', urdu: 'عید الفطر', desc: 'Festival of breaking the fast' },
  { month: 12, day: 9, title: 'Day of Arafah', urdu: 'یومِ عرفہ', desc: 'Sunnah fast expiates 2 years of sins' },
  { month: 12, day: 10, title: 'Eid al-Adha', urdu: 'عید الاضحیٰ', desc: 'Festival of sacrifice' },
];

const HIJRI_SHORT = ['Muh', 'Saf', 'Rab I', 'Rab II', 'Jum I', 'Jum II', 'Raj', 'Sha', 'Ram', 'Shw', 'Qad', 'Hij'];

function getHijriMonthDay(date: Date, offset: number): { day: number; month: number; year: number } {
  const adjusted = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset, 12, 0, 0);
  try {
    const parts = new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    }).formatToParts(adjusted);
    return {
      day: Number(parts.find((p) => p.type === 'day')?.value || 1),
      month: Number(parts.find((p) => p.type === 'month')?.value || 1),
      year: Number(parts.find((p) => p.type === 'year')?.value || 1448),
    };
  } catch {
    return { day: 1, month: 1, year: 1448 };
  }
}

export const RamadanCalendarPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [offset, setOffset] = useState<number>(() => getSavedHijriOffset());
  const [doneJuz, setDoneJuz] = useState<number[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KHATM_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter((x) => typeof x === 'number') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KHATM_KEY, JSON.stringify(doneJuz));
    } catch {
      // ignore
    }
  }, [doneJuz]);

  const dateInfo = useMemo(() => getTodayDates(new Date(), offset), [offset]);
  const todayHijri = useMemo(() => getHijriMonthDay(new Date(), offset), [offset]);

  const handleOffset = (next: number) => {
    saveHijriOffset(next);
    setOffset(next);
    showToast(`Hijri date adjusted (${next >= 0 ? `+${next}` : next} day).`);
  };

  const toggleJuz = (juz: number) => {
    setDoneJuz((prev) => (prev.includes(juz) ? prev.filter((x) => x !== juz) : [...prev, juz].sort((a, b) => a - b)));
  };

  // Next 30 days Sunnah fasts preview
  const upcomingFasts = useMemo(() => {
    const out: { date: Date; label: string; reason: string; hijri: string }[] = [];
    const now = new Date();
    for (let i = 0; i < 31 && out.length < 8; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 12, 0, 0);
      const dow = d.getDay(); // 1 = Mon, 4 = Thu
      const h = getHijriMonthDay(d, offset);
      const isWhiteDay = h.day === 13 || h.day === 14 || h.day === 15;
      if (isWhiteDay || dow === 1 || dow === 4) {
        out.push({
          date: d,
          label: d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
          reason: isWhiteDay ? 'Ayyam-e-Beed (White Day)' : dow === 1 ? 'Monday Sunnah Fast' : 'Thursday Sunnah Fast',
          hijri: `${h.day} ${HIJRI_SHORT[h.month - 1] || ''}`,
        });
      }
    }
    return out;
  }, [offset]);

  const khatmPct = Math.round((doneJuz.length / 30) * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-5 pb-24 sm:px-6">
      <button
        type="button"
        onClick={() => navigate({ page: 'home' })}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#52625B] hover:text-[#0F766E] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#5EEAD4]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </button>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-indigo-700 to-teal-700 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-amber-200">{dateInfo.gregorian}</p>
            <h1 className="mt-1 font-display text-2xl font-semibold sm:text-4xl">
              {dateInfo.hijri}
            </h1>
            <p className="mt-1.5 text-sm text-indigo-100/90">
              Hijri calendar, moon-sighting adjuster, Sunnah fasts, Sehri/Iftar duas &amp; 30-Juz Khatm plan.
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/12 p-3 backdrop-blur-md">
            <p className="mb-1.5 text-[11px] font-semibold text-indigo-100">Moon-Sighting Adjust</p>
            <div className="flex gap-1">
              {[-1, 0, 1].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleOffset(val)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    offset === val ? 'bg-amber-400 text-[#17211D]' : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {val > 0 ? `+${val}` : val}d
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sehri & Iftar Duas */}
      <section className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-indigo-800 dark:text-indigo-200">
            <Moon className="h-3.5 w-3.5" />
            Sehri (Fasting Intention)
          </p>
          <p dir="rtl" className="mt-2 font-arabic text-xl leading-loose text-[#17211D] dark:text-[#F4E3B8]">
            وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ
          </p>
          <p className="mt-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
            I intend to keep the fast tomorrow in the month of Ramadan.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-200">
            <Sparkles className="h-3.5 w-3.5" />
            Iftar Dua (Breaking Fast)
          </p>
          <p dir="rtl" className="mt-2 font-arabic text-xl leading-loose text-[#17211D] dark:text-[#F4E3B8]">
            ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ
          </p>
          <p className="mt-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
            The thirst is gone, the veins are moistened, and the reward is assured, if Allah wills.
          </p>
        </div>
      </section>

      {/* 30-Juz Khatm-e-Quran Tracker */}
      <section className="mt-6 rounded-3xl border border-[#E2E7E3] bg-white p-5 shadow-xs dark:border-[#1E2A26] dark:bg-[#131B18]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              <BookOpen className="h-5 w-5 text-[#0F766E] dark:text-[#5EEAD4]" />
              30-Juz Khatm-e-Quran Plan
            </h2>
            <p className="text-xs text-[#64746D] dark:text-[#8FA099]">
              Tap each Juz (Para) after completing it — saved offline on your device.
            </p>
          </div>
          <span className="font-mono text-sm font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
            {doneJuz.length}/30 ({khatmPct}%)
          </span>
        </div>

        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#E9EEEB] dark:bg-[#1D2824]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-300"
            style={{ width: `${khatmPct}%` }}
          />
        </div>

        <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-6 md:grid-cols-10">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => {
            const done = doneJuz.includes(juz);
            return (
              <button
                key={juz}
                type="button"
                onClick={() => toggleJuz(juz)}
                className={`flex h-11 flex-col items-center justify-center rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  done
                    ? 'border-emerald-500 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xs'
                    : 'border-[#DCE3DE] bg-[#FAF9F6] text-[#17211D] hover:border-teal-400 dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#EAF0EC]'
                }`}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={2.6} /> : juz}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sunnah Fasts Upcoming */}
      <section className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#E2E7E3] bg-white p-5 dark:border-[#1E2A26] dark:bg-[#131B18]">
          <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            <CalendarDays className="h-4.5 w-4.5 text-amber-600" />
            Upcoming Sunnah Fasts
          </h2>
          <div className="space-y-2">
            {upcomingFasts.map((f) => (
              <div
                key={f.date.toISOString()}
                className="flex items-center justify-between rounded-xl border border-[#EDF1EE] bg-[#FAF9F6] px-3.5 py-2.5 dark:border-[#1E2A26] dark:bg-[#0D1311]"
              >
                <div>
                  <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">{f.label}</p>
                  <p className="text-[11px] text-[#64746D] dark:text-[#8FA099]">{f.reason}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
                  {f.hijri}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E2E7E3] bg-white p-5 dark:border-[#1E2A26] dark:bg-[#131B18]">
          <h2 className="mb-3 font-display text-lg font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Key Islamic Dates ({todayHijri.year} AH)
          </h2>
          <div className="space-y-2">
            {ISLAMIC_EVENTS.map((ev) => {
              const isCurrent = ev.month === todayHijri.month && ev.day === todayHijri.day;
              return (
                <div
                  key={`${ev.month}-${ev.day}`}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${
                    isCurrent
                      ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30'
                      : 'border-[#EDF1EE] bg-[#FAF9F6] dark:border-[#1E2A26] dark:bg-[#0D1311]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                      {ev.title}{' '}
                      <span className="font-urdu font-normal text-[#64746D] dark:text-[#8FA099]">{ev.urdu}</span>
                    </p>
                    <p className="truncate text-[10.5px] text-[#64746D] dark:text-[#8FA099]">{ev.desc}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                    {ev.day} {HIJRI_SHORT[ev.month - 1]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
