import React, { useMemo, useState } from 'react';
import { Search, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BUNDLED_SURAHS } from '../data/bundledQuran';
import { POPULAR_SURAH_IDS, SURAHS } from '../data/surahs';

export const QuranIndexPage: React.FC = () => {
  const { navigate, offlineSurahIds, lastRead } = useApp();
  const [query, setQuery] = useState('');
  const [revelation, setRevelation] = useState<'All' | 'Meccan' | 'Medinan'>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SURAHS.filter((s) => {
      if (revelation !== 'All' && s.revelationType !== revelation) return false;
      if (!q) return true;
      return (
        s.englishName.toLowerCase().includes(q) ||
        s.englishNameTranslation.toLowerCase().includes(q) ||
        s.name.includes(q) ||
        s.urduName.includes(q) ||
        String(s.number) === q
      );
    });
  }, [query, revelation]);

  const jumpMatch = useMemo(() => {
    const m = query.trim().match(/^(\d{1,3})\s*[:\s]\s*(\d{1,3})$/);
    if (!m) return null;
    const surahId = Number(m[1]);
    const ayahNumber = Number(m[2]);
    const meta = SURAHS.find((s) => s.number === surahId);
    if (!meta || ayahNumber < 1 || ayahNumber > meta.numberOfAyahs) return null;
    return { surahId, ayahNumber, meta };
  }, [query]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">The Noble Quran · 114 Surahs · 6,236 Ayahs</p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              Read the Quran
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              Every Surah opens verse-by-verse, and every single Ayat has its own dedicated page with Arabic script, English and Urdu translations, audio recitation, and bookmark notes.
            </p>
          </div>
          {lastRead && (
            <button
              type="button"
              onClick={() => navigate({ page: 'ayah', surahId: lastRead.surahId, ayahNumber: lastRead.ayahNumber })}
              className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white hover:bg-[#155249] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#2A7F72]"
            >
              Continue {lastRead.surahName} {lastRead.surahId}:{lastRead.ayahNumber}
            </button>
          )}
        </div>
      </header>

      {/* Search & Filters */}
      <div className="my-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by Surah name, number, or jump (e.g. 2:255)"
            className="h-11 w-full rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-10 text-sm text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:focus:border-[#55A99B]"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#EEF2EF] p-1 dark:bg-[#18211E]">
            {(['All', 'Meccan', 'Medinan'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setRevelation(type)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  revelation === type
                    ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-xs dark:bg-[#22302B] dark:text-[#7AC6B9]'
                    : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'offline' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <WifiOff className="h-3.5 w-3.5" />
            <span>Offline</span>
          </button>
        </div>
      </div>

      {/* Direct Ayat jump banner */}
      {jumpMatch && (
        <button
          type="button"
          onClick={() =>
            navigate({ page: 'ayah', surahId: jumpMatch.surahId, ayahNumber: jumpMatch.ayahNumber })
          }
          className="mb-6 flex w-full items-center justify-between rounded-xl border border-[#1D6A5F]/35 bg-[#1D6A5F]/8 p-4 text-left cursor-pointer dark:border-[#55A99B]/40 dark:bg-[#55A99B]/12"
        >
          <div>
            <p className="text-sm font-semibold text-[#1D6A5F] dark:text-[#7AC6B9]">
              Open Dedicated Page: {jumpMatch.meta.englishName} ({jumpMatch.surahId}:{jumpMatch.ayahNumber})
            </p>
            <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">
              {jumpMatch.meta.englishNameTranslation} · Verse {jumpMatch.ayahNumber} of {jumpMatch.meta.numberOfAyahs}
            </p>
          </div>
          <span className="font-arabic text-xl text-[#1D6A5F] dark:text-[#7AC6B9]">
            {jumpMatch.meta.name}
          </span>
        </button>
      )}

      {/* Quick popular shortcuts */}
      {!query && revelation === 'All' && (
        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
          <span className="font-medium text-[#17211D] dark:text-[#EAF0EC]">Quick open:</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'ayah', surahId: 2, ayahNumber: 255 })}
            className="underline decoration-[#1D6A5F]/40 underline-offset-4 hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]"
          >
            Ayat al-Kursi (2:255)
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'ayah', surahId: 24, ayahNumber: 35 })}
            className="underline decoration-[#1D6A5F]/40 underline-offset-4 hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]"
          >
            An-Nur (24:35)
          </button>
          {POPULAR_SURAH_IDS.slice(0, 5).map((id) => {
            const s = SURAHS.find((x) => x.number === id)!;
            return (
              <React.Fragment key={id}>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'surah', surahId: id })}
                  className="underline decoration-[#1D6A5F]/40 underline-offset-4 hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]"
                >
                  {s.englishName}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* All 114 Surahs Compact List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-12 text-center dark:border-[#273430] dark:bg-[#141C19]">
          <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">
            No Surah matches &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((surah) => {
            const savedOffline = offlineSurahIds.includes(surah.number) || Boolean(BUNDLED_SURAHS[surah.number]);
            return (
              <button
                key={surah.number}
                type="button"
                onClick={() => navigate({ page: 'surah', surahId: surah.number })}
                className="group flex items-center justify-between gap-2.5 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2.5 text-left transition-colors hover:border-[#1D6A5F]/45 hover:bg-[#F9FBF9] cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/45 dark:hover:bg-[#18221E]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F0F4F1] text-[11px] font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                    {surah.number}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-[17px] font-semibold leading-tight text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                      {surah.englishName}
                    </p>
                    <p className="truncate text-[11px] text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                      {surah.numberOfAyahs} ayahs · {surah.revelationType === 'Meccan' ? 'Makki' : 'Madani'}
                      {savedOffline ? ' · Offline' : ''}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end text-right">
                  <span className="font-arabic text-base leading-none text-[#17211D] dark:text-[#EAF0EC]">
                    {surah.name}
                  </span>
                  <span dir="rtl" className="mt-1 font-urdu text-[11px] leading-none text-[#52625B] dark:text-[#9AA9A2]">
                    {surah.urduName}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </main>
  );
};
