import React, { useMemo, useState } from 'react';
import { ArrowLeft, Copy, Search, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASMA_UL_HUSNA } from '../data/asmaData';

const CARD_TINTS = [
  'from-emerald-500/12 to-teal-500/4 border-emerald-200/80 dark:border-emerald-800/40',
  'from-blue-500/12 to-indigo-500/4 border-blue-200/80 dark:border-blue-800/40',
  'from-violet-500/12 to-purple-500/4 border-violet-200/80 dark:border-violet-800/40',
  'from-amber-500/12 to-orange-500/4 border-amber-200/80 dark:border-amber-800/40',
  'from-rose-500/12 to-pink-500/4 border-rose-200/80 dark:border-rose-800/40',
  'from-cyan-500/12 to-sky-500/4 border-cyan-200/80 dark:border-cyan-800/40',
];

export const AsmaUlHusnaPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ASMA_UL_HUSNA;
    return ASMA_UL_HUSNA.filter(
      (n) =>
        String(n.number) === q ||
        n.transliteration.toLowerCase().includes(q) ||
        n.meaningEn.toLowerCase().includes(q) ||
        n.meaningUr.includes(q) ||
        n.arabic.includes(q)
    );
  }, [query]);

  const speakArabic = (arabic: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Audio pronunciation is not supported on this device.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(arabic);
    utter.lang = 'ar-SA';
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  };

  const copyName = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied to clipboard.');
    } catch {
      showToast('Could not copy.');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-5 pb-24 sm:px-6">
      <button
        type="button"
        onClick={() => navigate({ page: 'home' })}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#52625B] hover:text-[#0F766E] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#5EEAD4]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </button>

      <section className="rounded-3xl bg-gradient-to-br from-emerald-700 via-teal-700 to-amber-700 p-6 text-white shadow-lg sm:p-8">
        <p dir="rtl" className="font-arabic text-2xl text-amber-200">
          وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold sm:text-4xl">
          99 Names of Allah (Asma-ul-Husna)
        </h1>
        <p className="mt-1.5 text-sm text-teal-50/90">
          Arabic calligraphy, English &amp; Urdu meanings, instant search &amp; audio pronunciation.
        </p>

        <div className="mt-4 flex max-w-md items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-2.5 text-[#17211D] shadow-sm">
          <Search className="h-4 w-4 shrink-0 text-[#0F766E]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by number, name, English or Urdu…"
            className="w-full bg-transparent text-sm focus:outline-none"
          />
        </div>
      </section>

      <p className="mt-4 text-xs text-[#64746D] dark:text-[#8FA099]">
        Showing {filtered.length} of 99 Names
      </p>

      <section className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item) => {
          const tint = CARD_TINTS[(item.number - 1) % CARD_TINTS.length];
          return (
            <div
              key={item.number}
              className={`flex flex-col justify-between rounded-2xl border bg-gradient-to-br p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-[#131B18] ${tint}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/80 font-mono text-[11px] font-bold tabular-nums text-[#0F766E] dark:bg-[#0D1311] dark:text-[#5EEAD4]">
                  {item.number}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => speakArabic(item.arabic)}
                    aria-label={`Listen ${item.transliteration}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/75 text-[#52625B] hover:text-[#0F766E] cursor-pointer dark:bg-[#0D1311] dark:text-[#9AA9A2]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void copyName(`${item.arabic} — ${item.transliteration} (${item.meaningEn} / ${item.meaningUr})`)}
                    aria-label={`Copy ${item.transliteration}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/75 text-[#52625B] hover:text-[#0F766E] cursor-pointer dark:bg-[#0D1311] dark:text-[#9AA9A2]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p dir="rtl" className="my-3 text-center font-arabic text-3xl leading-relaxed text-[#17211D] dark:text-[#F4E3B8]">
                {item.arabic}
              </p>

              <div className="text-center">
                <p className="text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                  {item.transliteration}
                </p>
                <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">{item.meaningEn}</p>
                <p className="mt-0.5 font-urdu text-xs text-[#0F766E] dark:text-[#5EEAD4]">
                  {item.meaningUr}
                </p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
