import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, CheckSquare, Plus, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CHECKLIST_KEY = 'noor_hajj_checklist_v1';
const COUNTER_KEY = 'noor_tawaf_sai_v1';

const UMRAH_STEPS = [
  {
    num: 1,
    title: 'Ihram & Intention (Miqat)',
    arabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً',
    translit: 'Labbayk Allahumma Umrah',
    desc: 'Perform ghusl, wear Ihram garments, cross the Miqat in a state of Ihram, and recite the Talbiyah continuously until reaching Makkah.',
  },
  {
    num: 2,
    title: 'Tawaf (7 Circuits around Kaaba)',
    arabic: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ',
    translit: 'Bismillahi wallahu Akbar',
    desc: 'Start at the Black Stone (Hajar al-Aswad) with Kaaba on your left. Complete 7 anti-clockwise circuits, then pray 2 rakats near Maqam Ibrahim.',
  },
  {
    num: 3,
    title: 'Drink Zamzam Water',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا',
    translit: "Allahumma inni as'aluka 'ilman nafi'a",
    desc: 'Drink Zamzam facing the Kaaba if possible, asking Allah for beneficial knowledge, good sustenance, and healing.',
  },
  {
    num: 4,
    title: "Sa'i (7 Laps: Safa & Marwah)",
    arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ',
    translit: 'Innas-Safa wal-Marwata min sha’airillah',
    desc: 'Walk between Mount Safa and Mount Marwah 7 times (Safa → Marwah is 1, Marwah → Safa is 2), finishing at Marwah.',
  },
  {
    num: 5,
    title: 'Halq or Taqsir (Hair Cut)',
    arabic: 'الْحَمْدُ لِلَّهِ',
    translit: 'Alhamdulillah',
    desc: 'Men shave (Halq) or trim hair evenly (Taqsir). Women trim a fingertip length. Your Umrah is now complete!',
  },
];

const HAJJ_DAYS = [
  { day: '8 Dhul Hijjah', title: 'Yawm al-Tarwiyah (Mina)', desc: 'Enter Ihram, travel to Mina, pray Dhuhr, Asr, Maghrib, Isha & Fajr in Qasr, and stay overnight.' },
  { day: '9 Dhul Hijjah', title: 'Day of Arafah & Muzdalifah', desc: 'Proceed to Arafah (the pillar of Hajj). Make heartfelt dua from noon to sunset. After sunset move to Muzdalifah, pray Maghrib & Isha combined, collect pebbles, and rest.' },
  { day: '10 Dhul Hijjah', title: 'Eid al-Adha (Major Day)', desc: 'Stone Jamrat al-Aqabah (7 pebbles), offer Qurbani, perform Halq/Taqsir, exit Ihram, and perform Tawaf al-Ifadah & Sa’i.' },
  { day: '11–12 Dhul Hijjah', title: 'Days of Tashreeq (Mina)', desc: 'Stay in Mina and stone all 3 Jamarat (7 pebbles each) after Dhuhr each day. You may leave on the 12th before sunset (or stay for the 13th).' },
  { day: 'Departure', title: 'Tawaf al-Wada (Farewell)', desc: 'Perform the Farewell Tawaf before departing Makkah with gratitude and prayers for acceptance.' },
];

const CHECKLIST_ITEMS = [
  'Passport, Visa & Vaccination certificates',
  '2 sets of Ihram garments & safety pins',
  'Unscented soap, shampoo & moisturizer',
  'Comfortable walking sandals & pouch',
  'Compact prayer mat & pocket Quran/Dua book',
  'Reusable water bottle & electrolytes',
  'Personal medicines & pain relief balm',
  'Small sling bag for documents during Tawaf',
];

export const HajjUmrahPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [tab, setTab] = useState<'umrah' | 'hajj' | 'counter' | 'checklist'>('umrah');
  const [tawaf, setTawaf] = useState<number>(() => {
    try {
      return Number(JSON.parse(localStorage.getItem(COUNTER_KEY) || '{}').tawaf) || 0;
    } catch {
      return 0;
    }
  });
  const [sai, setSai] = useState<number>(() => {
    try {
      return Number(JSON.parse(localStorage.getItem(COUNTER_KEY) || '{}').sai) || 0;
    } catch {
      return 0;
    }
  });
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(COUNTER_KEY, JSON.stringify({ tawaf, sai }));
    } catch {
      // ignore
    }
  }, [tawaf, sai]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checked));
    } catch {
      // ignore
    }
  }, [checked]);

  const bump = (type: 'tawaf' | 'sai') => {
    if (navigator.vibrate) navigator.vibrate(25);
    if (type === 'tawaf') {
      if (tawaf >= 7) {
        showToast('All 7 rounds of Tawaf completed!');
        return;
      }
      setTawaf((n) => n + 1);
    } else {
      if (sai >= 7) {
        showToast("All 7 laps of Sa'i completed!");
        return;
      }
      setSai((n) => n + 1);
    }
  };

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

      <section className="rounded-3xl bg-gradient-to-br from-[#17211D] via-[#134E4A] to-[#92400E] p-6 text-white shadow-lg sm:p-8">
        <p dir="rtl" className="font-arabic text-2xl text-amber-200">
          لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold sm:text-4xl">
          Hajj &amp; Umrah Companion
        </h1>
        <p className="mt-1.5 text-sm text-teal-50/90">
          Step-by-step rituals, live 7-round Tawaf &amp; Sa&apos;i counter, authentic duas &amp; packing checklist.
        </p>
      </section>

      {/* Tabs */}
      <div className="mt-5 flex flex-wrap gap-2">
        {[
          { id: 'umrah', label: 'Umrah Steps' },
          { id: 'hajj', label: 'Hajj 5-Day Guide' },
          { id: 'counter', label: "Tawaf & Sa'i Counter" },
          { id: 'checklist', label: 'Ihram Checklist' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === item.id
                ? 'bg-[#0F766E] text-white shadow-xs'
                : 'border border-[#DCE3DE] bg-white text-[#52625B] dark:border-[#1E2A26] dark:bg-[#131B18] dark:text-[#9AA9A2]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'umrah' && (
        <section className="mt-5 space-y-3">
          {UMRAH_STEPS.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-[#E2E7E3] bg-white p-5 shadow-xs dark:border-[#1E2A26] dark:bg-[#131B18]"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 font-mono text-xs font-bold text-white">
                  {s.num}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-semibold text-[#17211D] dark:text-[#EAF0EC]">{s.title}</h2>
                  <p dir="rtl" className="mt-2 font-arabic text-2xl text-[#0F766E] dark:text-[#F4E3B8]">
                    {s.arabic}
                  </p>
                  <p className="text-xs italic text-[#64746D] dark:text-[#8FA099]">{s.translit}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#42524B] dark:text-[#CBD5D0]">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {tab === 'hajj' && (
        <section className="mt-5 space-y-3">
          {HAJJ_DAYS.map((d) => (
            <div
              key={d.day}
              className="rounded-2xl border border-[#E2E7E3] bg-white p-5 shadow-xs dark:border-[#1E2A26] dark:bg-[#131B18]"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                {d.day}
              </p>
              <h2 className="mt-1 text-base font-semibold text-[#17211D] dark:text-[#EAF0EC]">{d.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#42524B] dark:text-[#CBD5D0]">{d.desc}</p>
            </div>
          ))}
        </section>
      )}

      {tab === 'counter' && (
        <section className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            { id: 'tawaf' as const, label: 'Tawaf Counter', sub: 'Anti-clockwise around Kaaba', val: tawaf, reset: () => setTawaf(0), color: 'from-emerald-600 to-teal-700' },
            { id: 'sai' as const, label: "Sa'i Counter", sub: 'Between Safa & Marwah', val: sai, reset: () => setSai(0), color: 'from-amber-600 to-orange-700' },
          ].map((c) => (
            <div
              key={c.id}
              className="flex flex-col items-center rounded-3xl border border-[#E2E7E3] bg-white p-6 text-center shadow-sm dark:border-[#1E2A26] dark:bg-[#131B18]"
            >
              <h2 className="text-base font-semibold text-[#17211D] dark:text-[#EAF0EC]">{c.label}</h2>
              <p className="text-xs text-[#64746D] dark:text-[#8FA099]">{c.sub}</p>

              <div className="my-5 flex items-center gap-1.5">
                {Array.from({ length: 7 }, (_, i) => i + 1).map((n) => (
                  <span
                    key={n}
                    className={`h-3 w-7 rounded-full transition-colors ${
                      n <= c.val ? 'bg-emerald-500' : 'bg-[#E2E7E3] dark:bg-[#24322D]'
                    }`}
                  />
                ))}
              </div>

              <p className="font-mono text-5xl font-bold tabular-nums text-[#17211D] dark:text-white">
                {c.val}<span className="text-xl text-[#64746D]">/7</span>
              </p>

              <div className="mt-5 flex w-full gap-2">
                <button
                  type="button"
                  onClick={() => bump(c.id)}
                  className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r text-sm font-semibold text-white shadow-sm cursor-pointer active:scale-[0.98] ${c.color}`}
                >
                  <Plus className="h-4 w-4" />
                  {c.val >= 7 ? 'Completed!' : 'Complete Round'}
                </button>
                <button
                  type="button"
                  onClick={c.reset}
                  aria-label={`Reset ${c.label}`}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DCE3DE] text-[#52625B] cursor-pointer dark:border-[#24322D] dark:text-[#9AA9A2]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {tab === 'checklist' && (
        <section className="mt-5 rounded-3xl border border-[#E2E7E3] bg-white p-5 shadow-xs dark:border-[#1E2A26] dark:bg-[#131B18]">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              <CheckSquare className="h-4.5 w-4.5 text-[#0F766E]" />
              Ihram &amp; Travel Checklist
            </h2>
            <span className="font-mono text-xs font-bold text-[#0F766E] dark:text-[#5EEAD4]">
              {checked.length}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
          <div className="divide-y divide-[#EDF1EE] dark:divide-[#1E2A26]">
            {CHECKLIST_ITEMS.map((item) => {
              const done = checked.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setChecked((prev) =>
                      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
                    )
                  }
                  className="flex w-full items-center gap-3 py-3 text-left text-sm cursor-pointer"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      done
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-[#C8D1CC] dark:border-[#35443E]'
                    }`}
                  >
                    {done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span className={done ? 'line-through text-[#7A8882]' : 'text-[#17211D] dark:text-[#EAF0EC]'}>
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
