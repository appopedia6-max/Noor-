import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Loader2, Search, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  fetchCollectionSections,
  getHadithBook,
  listOfflineHadithSections,
  type HadithSectionSummary,
} from '../lib/hadithService';

interface HadithCollectionPageProps {
  collection: string;
}

export const HadithCollectionPage: React.FC<HadithCollectionPageProps> = ({ collection }) => {
  const { navigate } = useApp();
  const book = getHadithBook(collection);

  const [sections, setSections] = useState<HadithSectionSummary[]>([]);
  const [lastNumber, setLastNumber] = useState<number>(book?.totalHadiths ?? 1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [jumpNum, setJumpNum] = useState('');
  const [savedSections, setSavedSections] = useState<number[]>([]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchCollectionSections(collection),
      listOfflineHadithSections(),
    ])
      .then(([res, cached]) => {
        if (cancelled) return;
        setSections(res.sections);
        setLastNumber(res.lastHadithNumber);
        setSavedSections(
          cached.filter((c) => c.collection === collection).map((c) => c.section)
        );
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoading(false);
        setError(
          navigator.onLine
            ? 'Could not load the chapters for this collection right now.'
            : 'You are offline and this collection index has not been cached yet.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [collection]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        String(s.sectionNumber) === q ||
        (s.firstHadith > 0 && String(s.firstHadith) === q)
    );
  }, [sections, query]);

  if (!book) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Hadith collection not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'hadith' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Back to Hadith
        </button>
      </main>
    );
  }

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpNum.trim());
    if (Number.isInteger(num) && num >= 1 && num <= lastNumber) {
      navigate({ page: 'hadith-number', collection: book.slug, number: num });
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'hadith' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Hadith
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">{book.name}</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-arabic text-3xl text-[#1D6A5F] dark:text-[#55A99B]">
              {book.arabicName}
            </p>
            <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              {book.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              {book.description}
            </p>
            <p className="mt-2 text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
              {book.compiler} · {lastNumber.toLocaleString()} Hadiths · {book.totalSections} {book.totalSections === 1 ? 'Book' : 'Books'} · {book.hasUrdu ? 'Arabic, Urdu & English' : 'Arabic & English'}
            </p>
          </div>

          <form onSubmit={handleJump} className="flex items-center gap-2 shrink-0">
            <input
              type="number"
              min={1}
              max={lastNumber}
              value={jumpNum}
              onChange={(e) => setJumpNum(e.target.value)}
              placeholder={`Hadith # (1–${lastNumber})`}
              className="h-10 w-44 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs text-[#17211D] tabular-nums placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            />
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white hover:bg-[#155249] whitespace-nowrap cursor-pointer dark:bg-[#2A7F72]"
            >
              <span>Open</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </header>

      {/* Filter */}
      <div className="my-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search chapters inside ${book.shortName}...`}
            className="h-11 w-full rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-10 text-sm text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          />
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'hadith-number', collection: book.slug, number: 1 })}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-xs font-medium text-[#1D6A5F] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#55A99B]"
        >
          <span>Start from Hadith #1</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          <Loader2 className="h-6 w-6 animate-spin text-[#1D6A5F] dark:text-[#55A99B]" />
          <p className="mt-3">Loading books of {book.name}…</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-12 text-center dark:border-[#273430] dark:bg-[#141C19]">
          <WifiOff className="mx-auto h-7 w-7 text-[#9A7D43] dark:text-[#CFAF6E]" />
          <p className="mt-3 text-sm text-[#17211D] dark:text-[#EAF0EC]">{error}</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sec) => {
            const offline = savedSections.includes(sec.sectionNumber);
            return (
              <button
                key={sec.sectionNumber}
                type="button"
                onClick={() =>
                  navigate({
                    page: 'hadith-section',
                    collection: book.slug,
                    section: sec.sectionNumber,
                  })
                }
                className="group flex items-start justify-between gap-3 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 text-left transition-colors hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/45"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F4F1] text-xs font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                    {sec.sectionNumber}
                  </span>
                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold leading-snug text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                      {sec.title}
                    </p>
                    <p className="mt-1 text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                      {sec.firstHadith > 0 && sec.lastHadith > 0
                        ? `Hadiths ${sec.firstHadith}–${sec.lastHadith}`
                        : 'Open chapter'}
                      {offline ? ' · Offline' : ''}
                    </p>
                  </div>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#8B9992] group-hover:text-[#1D6A5F] dark:group-hover:text-[#55A99B]" />
              </button>
            );
          })}
        </div>
      )}
    </main>
  );
};
