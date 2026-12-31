import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { HADITH_COLLECTIONS, HADITH_DATA } from '../data/hadithData';
import { HADITH_BOOKS, TOTAL_HADITH_COUNT } from '../lib/hadithService';

export const HadithIndexPage: React.FC = () => {
  const { navigate } = useApp();
  const [collectionFilter, setCollectionFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [jumpBook, setJumpBook] = useState('bukhari');
  const [jumpNumber, setJumpNumber] = useState('');

  const filteredCurated = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HADITH_DATA.filter((h) => {
      if (collectionFilter !== 'All' && h.collection !== collectionFilter) return false;
      if (!q) return true;
      return (
        h.titleEn.toLowerCase().includes(q) ||
        h.titleUr.includes(q) ||
        h.english.toLowerCase().includes(q) ||
        h.urdu.includes(q) ||
        h.narratorEn.toLowerCase().includes(q) ||
        h.topic.toLowerCase().includes(q) ||
        h.number.includes(q)
      );
    });
  }, [collectionFilter, query]);

  const handleDirectJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpNumber.trim());
    const book = HADITH_BOOKS.find((b) => b.slug === jumpBook);
    if (book && Number.isInteger(num) && num >= 1 && num <= book.totalHadiths) {
      navigate({ page: 'hadith-number', collection: book.slug, number: num });
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
          All 9 Canonical Books · {TOTAL_HADITH_COUNT.toLocaleString()}+ Hadiths · Urdu &amp; English
        </p>
        <div className="mt-2 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              Hadith Library
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              Browse every major Hadith collection book-by-book, or jump directly to any Hadith number. Every single Hadith opens on its own dedicated page with Arabic, English, and Urdu Nastaliq translations.
            </p>
          </div>

          {/* Direct Hadith Jump */}
          <form
            onSubmit={handleDirectJump}
            className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-2 shrink-0 dark:border-[#273430] dark:bg-[#141C19]"
          >
            <select
              value={jumpBook}
              aria-label="Select Hadith collection"
              onChange={(e) => setJumpBook(e.target.value)}
              className="h-9 rounded-lg bg-[#F0F3F0] px-2.5 text-xs font-medium text-[#17211D] focus:outline-none cursor-pointer dark:bg-[#1D2724] dark:text-[#EAF0EC]"
            >
              {HADITH_BOOKS.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.shortName}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              max={HADITH_BOOKS.find((b) => b.slug === jumpBook)?.totalHadiths ?? 7563}
              value={jumpNumber}
              onChange={(e) => setJumpNumber(e.target.value)}
              placeholder="Hadith #"
              className="h-9 w-24 rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-2.5 text-xs tabular-nums focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#101715] dark:text-[#EAF0EC]"
            />
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
            >
              <span>Open</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </header>

      {/* All 9 Complete Hadith Books */}
      <section className="py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#17211D] dark:text-[#EAF0EC]">
              Complete Collections
            </h2>
            <p className="mt-1 text-sm text-[#52625B] dark:text-[#9AA9A2]">
              Select a book to explore every chapter and open individual Hadith pages.
            </p>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {HADITH_BOOKS.map((book) => (
            <button
              key={book.slug}
              type="button"
              onClick={() => navigate({ page: 'hadith-collection', collection: book.slug })}
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 py-3 text-left transition-colors hover:border-[#1D6A5F]/45 hover:bg-[#F9FBF9] cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/45 dark:hover:bg-[#18221E]"
            >
              <div className="min-w-0">
                <h3 className="truncate font-display text-lg font-semibold leading-tight text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                  {book.name}
                </h3>
                <p className="mt-0.5 truncate text-[11px] text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                  {book.totalHadiths.toLocaleString()} Hadiths · {book.hasUrdu ? 'AR · UR · EN' : 'AR · EN'}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end text-right">
                <span className="font-arabic text-base leading-none text-[#1D6A5F]/90 dark:text-[#55A99B]">
                  {book.arabicName}
                </span>
                <span dir="rtl" className="mt-1 font-urdu text-[11px] leading-none text-[#52625B] dark:text-[#9AA9A2]">
                  {book.urduName}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Curated Featured Hadiths (Instant Offline) */}
      <section className="border-t border-[#E0E6E2] pt-10 dark:border-[#273430]">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-[#17211D] dark:text-[#EAF0EC]">
          Selected Hadiths (Ready Offline)
        </h2>
        <p className="mt-1 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          Curated foundational narrations with Urdu &amp; English reflections, built in for immediate offline reading.
        </p>

        <div className="my-6 flex flex-col gap-4">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter selected Hadiths (English, Urdu, topic)..."
              className="h-11 w-full rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-10 text-sm text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {HADITH_COLLECTIONS.map((col) => (
              <button
                key={col}
                type="button"
                onClick={() => setCollectionFilter(col)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  collectionFilter === col
                    ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                    : 'bg-[#EEF2EF] text-[#52625B] hover:text-[#17211D] dark:bg-[#18211E] dark:text-[#9AA9A2]'
                }`}
              >
                {col}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {filteredCurated.length === 0 ? (
            <div className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-12 text-center text-sm text-[#52625B] dark:border-[#273430] dark:bg-[#141C19] dark:text-[#9AA9A2]">
              No curated Hadith matches your filter.
            </div>
          ) : (
            filteredCurated.map((h) => (
              <article
                key={h.id}
                className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 transition-colors hover:border-[#1D6A5F]/40 dark:border-[#273430] dark:bg-[#141C19]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                      {h.collection} · Hadith {h.number} · {h.grade} · {h.topic}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'hadith-detail', id: h.id })}
                      className="mt-1 text-left font-display text-2xl font-semibold text-[#17211D] hover:text-[#1D6A5F] cursor-pointer dark:text-[#EAF0EC] dark:hover:text-[#55A99B]"
                    >
                      {h.titleEn}
                    </button>
                  </div>
                  <BookmarkButton
                    bookmarkKey={`hadith:${h.id}`}
                    type="hadith"
                    title={h.titleEn}
                    subtitle={`${h.collection} ${h.number}`}
                    arabicSnippet={h.arabic.slice(0, 55)}
                    path={`/hadith/${h.id}`}
                  />
                </div>

                <p className="mt-5 text-right font-arabic text-2xl leading-[2.1] text-[#17211D] dark:text-[#EAF0EC]">
                  {h.arabic}
                </p>

                <div className="mt-5 grid gap-5 border-t border-[#EDF1EE] pt-5 md:grid-cols-2 md:gap-8 dark:border-[#222E2A]">
                  <p className="text-sm leading-relaxed text-[#24322C] dark:text-[#CFD9D4]">{h.english}</p>
                  <p className="text-right font-urdu text-base text-[#24322C] dark:text-[#CFD9D4]">{h.urdu}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF1EE] pt-4 text-xs dark:border-[#222E2A]">
                  <span className="text-[#52625B] dark:text-[#9AA9A2]">Narrated by {h.narratorEn}</span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'hadith-number',
                          collection: h.collectionSlug,
                          number: Number(h.number),
                        })
                      }
                      className="font-medium text-[#52625B] hover:text-[#1D6A5F] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#55A99B]"
                    >
                      Open in {h.collectionSlug} #{h.number}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'hadith-detail', id: h.id })}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#55A99B]"
                    >
                      <span>Open Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
};
