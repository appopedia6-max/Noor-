import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Copy,
  Loader2,
  Pause,
  Play,
  Share2,
  WifiOff,
} from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { ReaderToolbar } from '../components/ReaderToolbar';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { findBundledAyah } from '../data/bundledQuran';
import { getSurahMeta } from '../data/surahs';
import { fetchSurah } from '../lib/quranService';
import type { AyahData, ViewLang } from '../types';

interface AyahPageProps {
  surahId: number;
  ayahNumber: number;
  lang?: ViewLang;
}

const LANG_TABS: { id: ViewLang; label: string; urduHint?: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'arabic', label: 'Arabic Page' },
  { id: 'english', label: 'English Page' },
  { id: 'urdu', label: 'Urdu Page' },
];

export const AyahPage: React.FC<AyahPageProps> = ({ surahId, ayahNumber, lang = 'all' }) => {
  const { navigate, settings, setLastRead, showToast } = useApp();
  const { track, isPlaying, playAyah } = useAudio();
  const meta = getSurahMeta(surahId);
  const clampedNum = meta ? Math.max(1, Math.min(ayahNumber, meta.numberOfAyahs)) : 1;
  const activeLang: ViewLang = lang ?? 'all';

  const [ayah, setAyah] = useState<AyahData | null>(() => findBundledAyah(surahId, clampedNum) ?? null);
  const [loading, setLoading] = useState(!findBundledAyah(surahId, clampedNum));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    const bundled = findBundledAyah(surahId, clampedNum);
    if (bundled) {
      setAyah(bundled);
      setLoading(false);
    } else {
      setAyah(null);
      setLoading(true);
    }

    fetchSurah(surahId)
      .then((res) => {
        if (!cancelled) {
          const match = res.ayahs.find((a) => a.numberInSurah === clampedNum);
          if (match) setAyah(match);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoading(false);
          if (!bundled) {
            setError(
              navigator.onLine
                ? 'Could not load this verse right now.'
                : 'You are offline and this Surah is not saved yet.'
            );
          }
        }
      });

    if (meta) {
      setLastRead({
        surahId: meta.number,
        ayahNumber: clampedNum,
        surahName: meta.englishName,
        timestamp: Date.now(),
      });
    }

    return () => {
      cancelled = true;
    };
  }, [surahId, clampedNum, meta, setLastRead]);

  // Keyboard arrow navigation between ayahs
  useEffect(() => {
    if (!meta) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) return;
      if (e.key === 'ArrowRight' && clampedNum < meta.numberOfAyahs) {
        navigate({
          page: 'ayah',
          surahId,
          ayahNumber: clampedNum + 1,
          lang: activeLang === 'all' ? undefined : activeLang,
        });
      } else if (e.key === 'ArrowLeft' && clampedNum > 1) {
        navigate({
          page: 'ayah',
          surahId,
          ayahNumber: clampedNum - 1,
          lang: activeLang === 'all' ? undefined : activeLang,
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [meta, surahId, clampedNum, activeLang, navigate]);

  if (!meta) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-base text-[#52625B] dark:text-[#9AA9A2]">Verse not found.</p>
      </main>
    );
  }

  const isCurrentArabic =
    isPlaying &&
    track?.surahId === meta.number &&
    track?.ayahNumber === clampedNum &&
    (track?.playingLang ?? 'arabic') === 'arabic';
  const isCurrentUrdu =
    isPlaying &&
    track?.surahId === meta.number &&
    track?.ayahNumber === clampedNum &&
    track?.playingLang === 'urdu';

  const copyVerse = () => {
    if (!ayah) return;
    let body = `${ayah.arabic}\n\n${ayah.english}\n\n${ayah.urdu}`;
    if (activeLang === 'arabic') body = ayah.arabic;
    else if (activeLang === 'english') body = `${ayah.english}${ayah.transliteration ? `\n\n${ayah.transliteration}` : ''}`;
    else if (activeLang === 'urdu') body = ayah.urdu;
    const text = `${body}\n\n— Surah ${meta.englishName} (${meta.number}:${clampedNum}) · Noor`;
    navigator.clipboard?.writeText(text).then(() => showToast('Verse copied')).catch(() => {});
  };

  const langSuffix = activeLang === 'all' ? '' : `/${activeLang}`;
  const activePath = `/quran/${meta.number}/${clampedNum}${langSuffix}`;

  const shareLink = () => {
    const url = `${window.location.origin}${activePath}`;
    navigator.clipboard?.writeText(url).then(() => showToast('Ayat link copied')).catch(() => {});
  };

  const langLabel =
    activeLang === 'arabic'
      ? 'Arabic'
      : activeLang === 'english'
      ? 'English'
      : activeLang === 'urdu'
      ? 'Urdu'
      : null;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'quran' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Quran
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'surah', surahId: meta.number })}
          className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]"
        >
          {meta.englishName}
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
          Verse {clampedNum}{langLabel ? ` · ${langLabel}` : ''}
        </span>
      </nav>

      {/* Dedicated Ayat Header */}
      <header className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
            Surah {meta.number} · {meta.englishNameTranslation} · {meta.revelationType}
            {langLabel ? ` · ${langLabel} Edition` : ''}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
            {meta.englishName} <span className="tabular-nums text-[#52625B] dark:text-[#9AA9A2]">{meta.number}:{clampedNum}</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'surah', surahId: meta.number })}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Full Surah ({meta.numberOfAyahs} verses)</span>
        </button>
      </header>

      {/* Separate Language Page Switcher */}
      <div
        role="tablist"
        aria-label="Ayat language page"
        className="mb-5 inline-flex w-full overflow-x-auto rounded-xl border border-[#E0E6E2] bg-[#F2F5F2] p-1 sm:w-auto dark:border-[#273430] dark:bg-[#111815]"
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
                  page: 'ayah',
                  surahId: meta.number,
                  ayahNumber: clampedNum,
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

      {activeLang === 'all' && <ReaderToolbar />}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          <Loader2 className="h-6 w-6 animate-spin text-[#1D6A5F] dark:text-[#55A99B]" />
          <p className="mt-3">Loading verse {meta.number}:{clampedNum}…</p>
        </div>
      ) : error || !ayah ? (
        <div className="my-10 rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-10 text-center dark:border-[#273430] dark:bg-[#141C19]">
          <WifiOff className="mx-auto h-7 w-7 text-[#9A7D43] dark:text-[#CFAF6E]" />
          <p className="mt-3 text-sm text-[#17211D] dark:text-[#EAF0EC]">{error ?? 'Verse unavailable offline.'}</p>
        </div>
      ) : (
        <article className="mt-8 rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
          {/* Action bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EE] pb-5 dark:border-[#222E2A]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => playAyah(meta.number, clampedNum, false, 'arabic')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72] dark:hover:bg-[#349284]"
              >
                {isCurrentArabic ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause Arabic</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Arabic Audio</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => playAyah(meta.number, clampedNum, false, 'urdu')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1D6A5F]/35 bg-[#1D6A5F]/8 px-3.5 text-xs font-medium text-[#1D6A5F] hover:bg-[#1D6A5F]/15 cursor-pointer dark:border-[#55A99B]/35 dark:bg-[#55A99B]/12 dark:text-[#7AC6B9]"
              >
                {isCurrentUrdu ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause Urdu</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Urdu Audio</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BookmarkButton
                bookmarkKey={`ayah:${meta.number}:${clampedNum}${langSuffix}`}
                type="ayah"
                title={`${meta.englishName} ${meta.number}:${clampedNum}${langLabel ? ` (${langLabel})` : ''}`}
                subtitle={
                  activeLang === 'urdu'
                    ? (ayah.urdu || ayah.english).slice(0, 95)
                    : ayah.english.slice(0, 95)
                }
                arabicSnippet={ayah.arabic.slice(0, 60)}
                path={activePath}
                showLabel
                showNoteAction
              />
              <button
                type="button"
                onClick={copyVerse}
                aria-label="Copy verse"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-2.5 text-xs font-medium text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </button>
              <button
                type="button"
                onClick={shareLink}
                aria-label="Copy link"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-2.5 text-xs font-medium text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
              >
                <Share2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Arabic Scripture (shown on All and Arabic dedicated page) */}
          {(activeLang === 'all' || activeLang === 'arabic') && (
            <div className={activeLang === 'arabic' ? 'py-14 text-center' : 'py-10'}>
              {activeLang === 'arabic' && (
                <p className="mb-4 text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">
                  {meta.name} · آیت {clampedNum}
                </p>
              )}
              <p
                dir="rtl"
                className={`font-arabic text-[#17211D] dark:text-[#EAF0EC] ${
                  activeLang === 'arabic'
                    ? 'text-center leading-[2.45]'
                    : 'text-right leading-[2.3]'
                }`}
                style={{
                  fontSize: `${
                    activeLang === 'arabic'
                      ? Math.max(36, settings.arabicFontSize + 12)
                      : Math.max(30, settings.arabicFontSize + 6)
                  }px`,
                }}
              >
                {ayah.arabic}
              </p>
            </div>
          )}

          {/* Transliteration (All and English page) */}
          {ayah.transliteration && (activeLang === 'all' || activeLang === 'english') && (
            <div className={activeLang === 'all' ? 'border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]' : 'pt-8'}>
              <p className="text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">Transliteration</p>
              <p className="mt-2 text-sm italic leading-relaxed text-[#384741] dark:text-[#B9C7C1]">
                {ayah.transliteration}
              </p>
            </div>
          )}

          {/* English Translation (All and English dedicated page) */}
          {(activeLang === 'all' || activeLang === 'english') && (
            <div className={activeLang === 'english' ? 'mt-6 border-t border-[#EDF1EE] pt-8 pb-6 dark:border-[#222E2A]' : 'mt-6 border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]'}>
              <p className="text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">
                English · Sahih International
              </p>
              <p
                className={`mt-3 leading-relaxed text-[#17211D] dark:text-[#EAF0EC] ${
                  activeLang === 'english' ? 'font-display text-2xl sm:text-3xl leading-[1.45]' : ''
                }`}
                style={
                  activeLang === 'english'
                    ? undefined
                    : { fontSize: `${settings.translationFontSize + 1}px` }
                }
              >
                {ayah.english}
              </p>
            </div>
          )}

          {/* Urdu Translation (All and Urdu dedicated page) */}
          {ayah.urdu && (activeLang === 'all' || activeLang === 'urdu') && (
            <div className={activeLang === 'urdu' ? 'py-12' : 'mt-6 border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]'}>
              <p
                className={`text-xs font-medium text-[#52625B] dark:text-[#9AA9A2] ${
                  activeLang === 'urdu' ? 'text-right' : ''
                }`}
              >
                Urdu · Fateh Muhammad Jalandhari
              </p>
              <p
                dir="rtl"
                className={`mt-4 text-right font-urdu text-[#17211D] dark:text-[#EAF0EC] ${
                  activeLang === 'urdu' ? 'text-3xl leading-[2.4] sm:text-4xl' : 'text-xl'
                }`}
              >
                {ayah.urdu}
              </p>
            </div>
          )}

          {/* Reflection Note if available */}
          {ayah.reflection && (
            <div className="mt-8 rounded-xl bg-[#F3F6F4] p-5 dark:bg-[#192320]">
              <p className="text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">Reflection &amp; Context</p>
              {(activeLang === 'all' || activeLang === 'english' || activeLang === 'arabic') && (
                <p className="mt-2 text-sm leading-relaxed text-[#2D3B35] dark:text-[#CFD9D4]">
                  {ayah.reflection.en}
                </p>
              )}
              {(activeLang === 'all' || activeLang === 'urdu') && (
                <p dir="rtl" className="mt-3 text-right font-urdu text-lg leading-[2.1] text-[#2D3B35] dark:text-[#CFD9D4]">
                  {ayah.reflection.ur}
                </p>
              )}
            </div>
          )}

          {/* Dedicated Tafseer Links */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F3F6F4] px-4 py-3.5 dark:bg-[#192320]">
            <span className="stylish-kicker text-sm text-[#17211D] dark:text-[#EAF0EC]">
              Read full Tafseer of this Ayat
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  navigate({
                    page: 'tafseer',
                    surahId: meta.number,
                    ayahNumber: clampedNum,
                    lang: 'urdu',
                  })
                }
                className="rounded-lg bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1D6A5F] border border-[#E0E6E2] hover:border-[#1D6A5F] cursor-pointer dark:bg-[#141C19] dark:border-[#273430] dark:text-[#55A99B]"
              >
                Urdu Tafseer
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate({
                    page: 'tafseer',
                    surahId: meta.number,
                    ayahNumber: clampedNum,
                    lang: 'english',
                  })
                }
                className="rounded-lg bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1D6A5F] border border-[#E0E6E2] hover:border-[#1D6A5F] cursor-pointer dark:bg-[#141C19] dark:border-[#273430] dark:text-[#55A99B]"
              >
                English Tafseer
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate({
                    page: 'tafseer',
                    surahId: meta.number,
                    ayahNumber: clampedNum,
                    lang: 'both',
                  })
                }
                className="rounded-lg bg-[#1D6A5F] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
              >
                Both
              </button>
            </div>
          </div>

          {/* Verse Metadata */}
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#EDF1EE] pt-6 text-xs sm:grid-cols-4 dark:border-[#222E2A]">
            <div>
              <dt className="text-[#52625B] dark:text-[#9AA9A2]">Juz / Para</dt>
              <dd className="mt-0.5 font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">{ayah.juz}</dd>
            </div>
            <div>
              <dt className="text-[#52625B] dark:text-[#9AA9A2]">Mushaf Page</dt>
              <dd className="mt-0.5 font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">{ayah.page}</dd>
            </div>
            <div>
              <dt className="text-[#52625B] dark:text-[#9AA9A2]">Ruku</dt>
              <dd className="mt-0.5 font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">{ayah.ruku}</dd>
            </div>
            <div>
              <dt className="text-[#52625B] dark:text-[#9AA9A2]">Global Ayat</dt>
              <dd className="mt-0.5 font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">{ayah.number} of 6,236</dd>
            </div>
          </dl>
        </article>
      )}

      {/* Prev / Next Ayat Navigation */}
      <div className="mt-8 flex items-center justify-between gap-2 sm:gap-4">
        {clampedNum > 1 ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'ayah',
                surahId: meta.number,
                ayahNumber: clampedNum - 1,
                lang: activeLang === 'all' ? undefined : activeLang,
              })
            }
            className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] tabular-nums cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">Ayat {meta.number}:{clampedNum - 1}</span>
          </button>
        ) : (
          <span />
        )}

        {clampedNum < meta.numberOfAyahs ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'ayah',
                surahId: meta.number,
                ayahNumber: clampedNum + 1,
                lang: activeLang === 'all' ? undefined : activeLang,
              })
            }
            className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3 text-xs font-medium text-white hover:bg-[#155249] tabular-nums cursor-pointer sm:gap-2 sm:px-4 dark:bg-[#2A7F72] dark:hover:bg-[#349284]"
          >
            <span className="truncate">Ayat {meta.number}:{clampedNum + 1}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : meta.number < 114 ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'ayah',
                surahId: meta.number + 1,
                ayahNumber: 1,
                lang: activeLang === 'all' ? undefined : activeLang,
              })
            }
            className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer sm:gap-2 sm:px-4 dark:bg-[#2A7F72]"
          >
            <span className="truncate">Next Surah</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
};
