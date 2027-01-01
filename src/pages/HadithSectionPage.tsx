import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  WifiOff,
} from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import {
  fetchHadithSection,
  getHadithBook,
  listOfflineHadithSections,
  saveHadithSectionOffline,
  type CachedSectionPayload,
} from '../lib/hadithService';

interface HadithSectionPageProps {
  collection: string;
  section: number;
}

export const HadithSectionPage: React.FC<HadithSectionPageProps> = ({ collection, section }) => {
  const { navigate, showToast } = useApp();
  const book = getHadithBook(collection);

  const [payload, setPayload] = useState<CachedSectionPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showArabic, setShowArabic] = useState(true);
  const [showEn, setShowEn] = useState(true);
  const [showUr, setShowUr] = useState(true);
  const [visibleCount, setVisibleCount] = useState(30);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setVisibleCount(30);

    Promise.all([
      fetchHadithSection(collection, section),
      listOfflineHadithSections(),
    ])
      .then(([res, cached]) => {
        if (cancelled) return;
        setPayload(res);
        setIsSaved(cached.some((c) => c.key === `${collection}:${section}`));
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoading(false);
        setError(
          navigator.onLine
            ? 'Could not load this chapter right now.'
            : 'You are offline and this chapter has not been saved yet.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [collection, section]);

  if (!book) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Collection not found.</p>
      </main>
    );
  }

  const handleSaveOffline = async () => {
    setSaving(true);
    try {
      await saveHadithSectionOffline(collection, section);
      setIsSaved(true);
      showToast(`${book.shortName} Book ${section} saved offline`);
    } catch {
      showToast('Connect once to save this chapter offline');
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = (ar: string, en: string, ur: string, num: number) => {
    const text = `${ar}\n\n${en}${ur ? `\n\n${ur}` : ''}\n\n— ${book.name} #${num} (Noor)`;
    navigator.clipboard?.writeText(text).then(() => showToast(`Copied Hadith #${num}`)).catch(() => {});
  };

  const displayed = payload?.hadiths.slice(0, visibleCount) ?? [];
  const hasMore = payload ? visibleCount < payload.hadiths.length : false;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span>/</span>
        <button type="button" onClick={() => navigate({ page: 'hadith' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Hadith</button>
        <span>/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'hadith-collection', collection: book.slug })}
          className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]"
        >
          {book.name}
        </button>
        <span>/</span>
        <span className="text-[#17211D] tabular-nums dark:text-[#EAF0EC]">Book {section}</span>
      </nav>

      <header className="pb-6">
        <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
          {book.name} · Book {section} {payload ? `· ${payload.hadiths.length} Hadiths` : ''}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
          {payload?.title ?? `Book ${section}`}
        </h1>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-[#E0E6E2] py-3 dark:border-[#273430]">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EEF2EF] p-1 dark:bg-[#18211E]">
            {[
              { label: 'Arabic', active: showArabic, toggle: () => setShowArabic((v) => !v) },
              { label: 'English', active: showEn, toggle: () => setShowEn((v) => !v) },
              ...(book.hasUrdu
                ? [{ label: 'Urdu', active: showUr, toggle: () => setShowUr((v) => !v) }]
                : []),
            ].map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={t.toggle}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  t.active
                    ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-xs dark:bg-[#22302B] dark:text-[#7AC6B9]'
                    : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => void handleSaveOffline()}
            disabled={saving}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer disabled:opacity-60 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : isSaved ? (
              <Check className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span>{isSaved ? 'Saved Offline' : 'Save Book Offline'}</span>
          </button>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          <Loader2 className="h-6 w-6 animate-spin text-[#1D6A5F] dark:text-[#55A99B]" />
          <p className="mt-3">Loading Hadiths in Arabic, English &amp; Urdu…</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-12 text-center dark:border-[#273430] dark:bg-[#141C19]">
          <WifiOff className="mx-auto h-7 w-7 text-[#9A7D43] dark:text-[#CFAF6E]" />
          <p className="mt-3 text-sm text-[#17211D] dark:text-[#EAF0EC]">{error}</p>
        </div>
      ) : (
        <>
          <div className="space-y-5">
            {displayed.map((h) => (
              <article
                key={h.hadithNumber}
                className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 dark:border-[#273430] dark:bg-[#141C19]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDF1EE] pb-3.5 dark:border-[#222E2A]">
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        page: 'hadith-number',
                        collection: book.slug,
                        number: h.hadithNumber,
                      })
                    }
                    className="inline-flex min-h-[36px] items-center gap-2 rounded-lg bg-[#F0F4F1] px-3 text-xs font-semibold text-[#1D6A5F] tabular-nums hover:bg-[#E2EBE5] cursor-pointer dark:bg-[#1C2723] dark:text-[#7AC6B9]"
                  >
                    <span>
                      {book.shortName} #{h.hadithNumber}
                    </span>
                    <ExternalLink className="h-3 w-3 opacity-75" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {h.grades[0]?.grade && (
                      <span className="mr-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
                        {h.grades[0].grade}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleCopy(h.arabic, h.english, h.urdu, h.hadithNumber)}
                      aria-label={`Copy Hadith ${h.hadithNumber}`}
                      className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <BookmarkButton
                      bookmarkKey={`hadith-col:${book.slug}:${h.hadithNumber}`}
                      type="hadith"
                      title={`${book.name} #${h.hadithNumber}`}
                      subtitle={(h.english || h.urdu).slice(0, 90)}
                      arabicSnippet={h.arabic.slice(0, 55)}
                      path={`/hadith/${book.slug}/${h.hadithNumber}`}
                    />
                  </div>
                </div>

                {showArabic && h.arabic && (
                  <p className="mt-5 text-right font-arabic text-2xl leading-[2.15] text-[#17211D] dark:text-[#EAF0EC]">
                    {h.arabic}
                  </p>
                )}

                {showEn && h.english && (
                  <p className="mt-4 text-[15px] leading-relaxed text-[#24322C] dark:text-[#D3DDD8]">
                    {h.english}
                  </p>
                )}

                {showUr && book.hasUrdu && h.urdu && (
                  <p className="mt-5 border-t border-[#EDF1EE] pt-4 text-right font-urdu text-lg text-[#24322C] dark:border-[#222E2A] dark:text-[#D3DDD8]">
                    {h.urdu}
                  </p>
                )}

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        page: 'hadith-number',
                        collection: book.slug,
                        number: h.hadithNumber,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#55A99B]"
                  >
                    <span>Open Dedicated Page</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 30)}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-6 text-sm font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
              >
                Load more Hadiths ({payload!.hadiths.length - visibleCount} remaining)
              </button>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between gap-2 border-t border-[#E0E6E2] pt-6 sm:gap-4 dark:border-[#273430]">
            {section > 1 ? (
              <button
                type="button"
                onClick={() =>
                  navigate({ page: 'hadith-section', collection: book.slug, section: section - 1 })
                }
                className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="truncate">Book {section - 1}</span>
              </button>
            ) : (
              <span />
            )}

            {section < book.totalSections ? (
              <button
                type="button"
                onClick={() =>
                  navigate({ page: 'hadith-section', collection: book.slug, section: section + 1 })
                }
                className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3 text-xs font-medium text-white cursor-pointer sm:gap-2 sm:px-4 dark:bg-[#2A7F72]"
              >
                <span className="truncate">Book {section + 1}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            ) : (
              <span />
            )}
          </div>
        </>
      )}
    </main>
  );
};
