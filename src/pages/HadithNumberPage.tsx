import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Copy,
  Loader2,
  Share2,
  Square,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import {
  fetchSingleHadith,
  getHadithBook,
  type RemoteHadithEntry,
} from '../lib/hadithService';
import type { ViewLang } from '../types';

interface HadithNumberPageProps {
  collection: string;
  number: number;
  lang?: ViewLang;
}

const LANG_TABS: { id: ViewLang; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'arabic', label: 'Arabic Page' },
  { id: 'english', label: 'English Page' },
  { id: 'urdu', label: 'Urdu Page' },
];

export const HadithNumberPage: React.FC<HadithNumberPageProps> = ({
  collection,
  number,
  lang = 'all',
}) => {
  const { navigate, showToast, settings } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();
  const book = getHadithBook(collection);
  const activeLang: ViewLang = lang ?? 'all';

  const [entry, setEntry] = useState<RemoteHadithEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [jumpVal, setJumpVal] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setEntry(null);

    fetchSingleHadith(collection, number)
      .then((res) => {
        if (!cancelled) {
          setEntry(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoading(false);
          setError(
            navigator.onLine
              ? `Hadith #${number} in ${book?.name ?? collection} could not be loaded.`
              : `Offline — connect once to read ${book?.name ?? collection} #${number}.`
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [collection, number, book?.name]);

  // Keyboard arrow navigation between Hadiths
  useEffect(() => {
    if (!book) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) return;
      if (e.key === 'ArrowRight' && number < book.totalHadiths) {
        navigate({
          page: 'hadith-number',
          collection: book.slug,
          number: number + 1,
          lang: activeLang === 'all' ? undefined : activeLang,
        });
      } else if (e.key === 'ArrowLeft' && number > 1) {
        navigate({
          page: 'hadith-number',
          collection: book.slug,
          number: number - 1,
          lang: activeLang === 'all' ? undefined : activeLang,
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [book, number, activeLang, navigate]);

  if (!book) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Collection not found.</p>
      </main>
    );
  }

  const speakingKey = `hadith-num:${book.slug}:${number}`;
  const isSpeaking = isSpeakingLabel === speakingKey;

  const langSuffix = activeLang === 'all' ? '' : `/${activeLang}`;
  const activePath = `/hadith/${book.slug}/${number}${langSuffix}`;
  const langLabel =
    activeLang === 'arabic'
      ? 'Arabic'
      : activeLang === 'english'
      ? 'English'
      : activeLang === 'urdu'
      ? 'Urdu'
      : null;

  const copyText = () => {
    if (!entry) return;
    let body = `${entry.arabic}\n\n${entry.english}${entry.urdu ? `\n\n${entry.urdu}` : ''}`;
    if (activeLang === 'arabic') body = entry.arabic;
    else if (activeLang === 'english') body = entry.english;
    else if (activeLang === 'urdu') body = entry.urdu || entry.english;
    const text = `${body}\n\n— ${book.name} #${number} (Noor)`;
    navigator.clipboard?.writeText(text).then(() => showToast('Hadith copied')).catch(() => {});
  };

  const shareLink = () => {
    navigator.clipboard
      ?.writeText(`${window.location.origin}${activePath}`)
      .then(() => showToast('Hadith page link copied'))
      .catch(() => {});
  };

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const target = Number(jumpVal.trim());
    if (Number.isInteger(target) && target >= 1 && target <= book.totalHadiths) {
      setJumpVal('');
      navigate({
        page: 'hadith-number',
        collection: book.slug,
        number: target,
        lang: activeLang === 'all' ? undefined : activeLang,
      });
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'hadith' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Hadith</button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'hadith-collection', collection: book.slug })}
          className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]"
        >
          {book.name}
        </button>
        {entry?.sectionNumber !== undefined && (
          <>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() =>
                navigate({
                  page: 'hadith-section',
                  collection: book.slug,
                  section: entry.sectionNumber!,
                })
              }
              className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]"
            >
              Book {entry.sectionNumber}
            </button>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
          Hadith {number}{langLabel ? ` · ${langLabel}` : ''}
        </span>
      </nav>

      {/* Header + Quick Number Jump */}
      <header className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
            {book.name} · {entry?.sectionTitle ?? book.urduName}
            {langLabel ? ` · ${langLabel} Edition` : ''}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
            {book.shortName} <span className="tabular-nums text-[#52625B] dark:text-[#9AA9A2]">#{number}</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form onSubmit={handleJump} className="flex items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={book.totalHadiths}
              value={jumpVal}
              onChange={(e) => setJumpVal(e.target.value)}
              placeholder="Jump #"
              className="h-9 w-24 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-2.5 text-xs tabular-nums focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            />
            <button
              type="submit"
              className="h-9 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            >
              Go
            </button>
          </form>

          {entry?.sectionNumber !== undefined && (
            <button
              type="button"
              onClick={() =>
                navigate({
                  page: 'hadith-section',
                  collection: book.slug,
                  section: entry.sectionNumber!,
                })
              }
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] whitespace-nowrap cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Full Book</span>
            </button>
          )}
        </div>
      </header>

      {/* Separate Language Page Switcher */}
      <div
        role="tablist"
        aria-label="Hadith language page"
        className="mb-6 inline-flex w-full overflow-x-auto rounded-xl border border-[#E0E6E2] bg-[#F2F5F2] p-1 sm:w-auto dark:border-[#273430] dark:bg-[#111815]"
      >
        {LANG_TABS.map((t) => {
          const isSelected = activeLang === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() =>
                navigate({
                  page: 'hadith-number',
                  collection: book.slug,
                  number,
                  lang: t.id === 'all' ? undefined : t.id,
                })
              }
              className={`min-h-[36px] flex-1 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:flex-initial ${
                isSelected
                  ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-xs dark:bg-[#1D2724] dark:text-[#55A99B]'
                  : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] py-24 text-sm text-[#52625B] dark:border-[#273430] dark:bg-[#141C19] dark:text-[#9AA9A2]">
          <Loader2 className="h-6 w-6 animate-spin text-[#1D6A5F] dark:text-[#55A99B]" />
          <p className="mt-3">Loading {book.name} Hadith #{number}…</p>
        </div>
      ) : error || !entry ? (
        <div className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-12 text-center dark:border-[#273430] dark:bg-[#141C19]">
          <WifiOff className="mx-auto h-7 w-7 text-[#9A7D43] dark:text-[#CFAF6E]" />
          <p className="mt-3 text-sm text-[#17211D] dark:text-[#EAF0EC]">{error}</p>
          <button
            type="button"
            onClick={() => navigate({ page: 'hadith-collection', collection: book.slug })}
            className="mt-5 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
          >
            Browse {book.name} Chapters
          </button>
        </div>
      ) : (
        <article className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EE] pb-5 dark:border-[#222E2A]">
            <button
              type="button"
              onClick={() => entry.arabic && speakArabicText(entry.arabic, speakingKey)}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
            >
              {isSpeaking ? (
                <Square className="h-3.5 w-3.5 text-[#1D6A5F]" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />
              )}
              <span>{isSpeaking ? 'Stop Audio' : 'Listen (Arabic)'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <BookmarkButton
                bookmarkKey={`hadith-col:${book.slug}:${number}${langSuffix}`}
                type="hadith"
                title={`${book.name} #${number}${langLabel ? ` (${langLabel})` : ''}`}
                subtitle={
                  activeLang === 'urdu'
                    ? (entry.urdu || entry.english).slice(0, 95)
                    : (entry.english || entry.urdu).slice(0, 95)
                }
                arabicSnippet={entry.arabic.slice(0, 55)}
                path={activePath}
                showLabel
                showNoteAction
              />
              <button
                type="button"
                onClick={copyText}
                aria-label="Copy Hadith"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-2.5 text-xs font-medium text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </button>
              <button
                type="button"
                onClick={shareLink}
                aria-label="Share Hadith link"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-2.5 text-xs font-medium text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
              >
                <Share2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Arabic (All and Arabic dedicated page) */}
          {entry.arabic && (activeLang === 'all' || activeLang === 'arabic') && (
            <div className={activeLang === 'arabic' ? 'py-12' : 'py-9'}>
              {activeLang === 'arabic' && (
                <p className="mb-4 text-right text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">
                  {book.arabicName} · حديث {number}
                </p>
              )}
              <p
                dir="rtl"
                className="text-right font-arabic leading-[2.3] text-[#17211D] dark:text-[#EAF0EC]"
                style={{
                  fontSize: `${
                    activeLang === 'arabic'
                      ? Math.max(30, settings.arabicFontSize + 4)
                      : Math.max(26, settings.arabicFontSize - 2)
                  }px`,
                }}
              >
                {entry.arabic}
              </p>
            </div>
          )}

          {/* English (All and English dedicated page) */}
          {entry.english && (activeLang === 'all' || activeLang === 'english') && (
            <section
              className={
                activeLang === 'english'
                  ? 'py-10'
                  : 'border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]'
              }
            >
              <h2 className="text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">
                English Translation
              </h2>
              <p
                className={`mt-3 leading-relaxed text-[#17211D] dark:text-[#EAF0EC] ${
                  activeLang === 'english' ? 'text-lg sm:text-xl leading-[1.8]' : 'text-base sm:text-lg'
                }`}
              >
                {entry.english}
              </p>
            </section>
          )}

          {/* Urdu (All and Urdu dedicated page) */}
          {(activeLang === 'all' || activeLang === 'urdu') &&
            (entry.urdu ? (
              <section
                className={
                  activeLang === 'urdu'
                    ? 'py-10'
                    : 'mt-6 border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]'
                }
              >
                <h2
                  className={`text-xs font-medium text-[#52625B] dark:text-[#9AA9A2] ${
                    activeLang === 'urdu' ? 'text-right' : ''
                  }`}
                >
                  Urdu Translation · اردو ترجمہ
                </h2>
                <p
                  dir="rtl"
                  className={`mt-4 text-right font-urdu text-[#17211D] dark:text-[#EAF0EC] ${
                    activeLang === 'urdu' ? 'text-2xl leading-[2.35] sm:text-3xl' : 'text-xl'
                  }`}
                >
                  {entry.urdu}
                </p>
              </section>
            ) : !book.hasUrdu ? (
              <div className="mt-6 rounded-xl bg-[#F3F6F4] p-5 text-sm text-[#52625B] dark:bg-[#192320] dark:text-[#9AA9A2]">
                <p>
                  Urdu translation is currently included for Bukhari, Muslim, Tirmidhi, Abu Dawud, Nasa&apos;i, Ibn Majah, and Muwatta Malik.
                </p>
                {activeLang === 'urdu' && entry.english && (
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        page: 'hadith-number',
                        collection: book.slug,
                        number,
                        lang: 'english',
                      })
                    }
                    className="mt-3 text-xs font-medium text-[#1D6A5F] underline cursor-pointer dark:text-[#55A99B]"
                  >
                    Read English Page instead
                  </button>
                )}
              </div>
            ) : null)}

          {/* Reference & Grades */}
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#EDF1EE] pt-6 text-xs sm:grid-cols-4 dark:border-[#222E2A]">
            <div>
              <dt className="text-[#52625B] dark:text-[#9AA9A2]">Collection</dt>
              <dd className="mt-0.5 font-semibold text-[#17211D] dark:text-[#EAF0EC]">{book.shortName}</dd>
            </div>
            <div>
              <dt className="text-[#52625B] dark:text-[#9AA9A2]">Hadith Number</dt>
              <dd className="mt-0.5 font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">{number}</dd>
            </div>
            {entry.bookRef !== undefined && (
              <div>
                <dt className="text-[#52625B] dark:text-[#9AA9A2]">Book / In-Book</dt>
                <dd className="mt-0.5 font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
                  Book {entry.bookRef}{entry.hadithRef ? ` · Hadith ${entry.hadithRef}` : ''}
                </dd>
              </div>
            )}
            {entry.grades.length > 0 && (
              <div>
                <dt className="text-[#52625B] dark:text-[#9AA9A2]">Authenticity Grade</dt>
                <dd className="mt-0.5 font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
                  {entry.grades[0].grade}
                </dd>
              </div>
            )}
          </dl>
        </article>
      )}

      {/* Prev / Next Hadith Navigation */}
      <div className="mt-8 flex items-center justify-between gap-2 sm:gap-4">
        {number > 1 ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'hadith-number',
                collection: book.slug,
                number: number - 1,
                lang: activeLang === 'all' ? undefined : activeLang,
              })
            }
            className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] tabular-nums cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">Hadith #{number - 1}</span>
          </button>
        ) : (
          <span />
        )}

        {number < book.totalHadiths ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'hadith-number',
                collection: book.slug,
                number: number + 1,
                lang: activeLang === 'all' ? undefined : activeLang,
              })
            }
            className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3 text-xs font-medium text-white hover:bg-[#155249] tabular-nums cursor-pointer sm:gap-2 sm:px-4 dark:bg-[#2A7F72]"
          >
            <span className="truncate">Hadith #{number + 1}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
};
