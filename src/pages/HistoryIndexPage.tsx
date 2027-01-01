import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { EXTRA_PROPHETS_DATA } from '../data/extraProphetsData';
import { HISTORY_DATA, HISTORY_ERAS } from '../data/historyData';
import { HISTORY_KEYS } from '../data/historyKeys';
import { PROPHETS_DATA } from '../data/prophetsData';

const ALL_PROPHETS = [...PROPHETS_DATA, ...EXTRA_PROPHETS_DATA];

export const HistoryIndexPage: React.FC = () => {
  const { navigate } = useApp();
  const [era, setEra] = useState('All');
  const [searchKeyInput, setSearchKeyInput] = useState('');

  const filteredHistory = useMemo(
    () => (era === 'All' ? HISTORY_DATA : HISTORY_DATA.filter((t) => t.era === era)),
    [era]
  );

  const handleOpenSearchKeyPage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchKeyInput.trim();
    if (!cleaned) return;
    navigate({ page: 'history-search', query: cleaned });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">
          From Hazrat Adam (AS) to Hazrat Muhammad ﷺ · Prophets, Key Topics &amp; Islamic History
        </p>
        <div className="mt-2 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              Islamic History
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              Every Prophet mentioned in the Quran, every main search-key topic, and every major chapter of Islamic heritage has its own dedicated page in Urdu and English.
            </p>
          </div>

          {/* Search-Key Page Launcher */}
          <form onSubmit={handleOpenSearchKeyPage} className="flex items-center gap-2 shrink-0">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
              <input
                type="text"
                value={searchKeyInput}
                onChange={(e) => setSearchKeyInput(e.target.value)}
                placeholder="Open any key topic page..."
                className="h-10 w-52 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-9 text-base text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none sm:w-56 sm:text-xs dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white hover:bg-[#155249] whitespace-nowrap cursor-pointer dark:bg-[#2A7F72]"
            >
              <span>Open Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </header>

      {/* Main Search Keys / Topic Pages */}
      <section className="border-b border-[#E0E6E2] py-9 dark:border-[#273430]">
        <div className="mb-4">
          <h2 className="font-display text-2xl font-semibold text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
            Main Points &amp; Search Keys
          </h2>
          <p className="mt-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
            Tap any key point to open a dedicated page uniting Prophets, History, Quran verses, Hadiths, and Duas.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {HISTORY_KEYS.map((key) => (
            <button
              key={key.slug}
              type="button"
              onClick={() => navigate({ page: 'history-key', keySlug: key.slug })}
              className="rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#17211D] transition-colors hover:border-[#1D6A5F] hover:text-[#1D6A5F] cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:text-[#EAF0EC] dark:hover:border-[#55A99B] dark:hover:text-[#55A99B]"
            >
              {key.label}
            </button>
          ))}
        </div>
      </section>

      {/* Complete 35 Prophets & Honored Figures Index (210 Chapter Pages) */}
      <section className="border-b border-[#E0E6E2] py-12 dark:border-[#273430]">
        <div className="mb-7">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#17211D] dark:text-[#EAF0EC]">
            35 Prophets &amp; Honored Figures (210 Pages)
          </h2>
          <p className="mt-1 text-sm text-[#52625B] dark:text-[#9AA9A2]">
            All 25 Prophets named in the Quran plus 10 honored figures from authentic Tafseer &amp; history — each with 6 dedicated chapter pages. (Islamic tradition teaches ~124,000 Prophets were sent across all nations.)
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_PROPHETS.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => navigate({ page: 'prophet-detail', slug: p.slug })}
              className="group flex items-center justify-between gap-2.5 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2.5 text-left transition-colors hover:border-[#1D6A5F]/45 hover:bg-[#F9FBF9] cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/45 dark:hover:bg-[#18221E]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F0F4F1] text-[11px] font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                  {p.order}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-[16px] font-semibold leading-tight text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                    {p.nameEn}
                  </p>
                  <p className="truncate text-[11px] text-[#6B7B74] dark:text-[#869790]">
                    {p.region}
                  </p>
                </div>
              </div>
              <span dir="rtl" className="shrink-0 font-urdu text-xs leading-none text-[#52625B] dark:text-[#9AA9A2]">
                {p.nameUr.replace('حضرت ', '').replace(' علیہ السلام', 'ؑ')}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Islamic History Monographs */}
      <section className="pt-12">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#17211D] dark:text-[#EAF0EC]">
              Historical Chapters &amp; Heritage
            </h2>
            <p className="mt-1 text-sm text-[#52625B] dark:text-[#9AA9A2]">
              In-depth reading chapters covering the Seerah, preservation of the Quran, Baghdad, Al-Andalus, and architecture.
            </p>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {HISTORY_ERAS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setEra(item)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  era === item
                    ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                    : 'bg-[#EEF2EF] text-[#52625B] hover:text-[#17211D] dark:bg-[#18211E] dark:text-[#9AA9A2]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHistory.map((topic) => (
            <button
              key={topic.slug}
              type="button"
              onClick={() => navigate({ page: 'history-detail', slug: topic.slug })}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] text-left transition-colors hover:border-[#1D6A5F]/40 cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/40"
            >
              <ImageWithFallback
                src={topic.image}
                alt={topic.title}
                containerClassName="aspect-[4/3] w-full"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                  {topic.index}. {topic.era} · {topic.period}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                  {topic.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                  {topic.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};
