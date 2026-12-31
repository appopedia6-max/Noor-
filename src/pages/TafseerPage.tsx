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
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { findBundledAyah } from '../data/bundledQuran';
import { getSurahMeta } from '../data/surahs';
import { fetchSurah } from '../lib/quranService';
import {
  ENGLISH_TAFSIR_EDITIONS,
  fetchAyahTafsir,
  URDU_TAFSIR_EDITIONS,
} from '../lib/tafsirService';
import type { AyahData, TafsirLang } from '../types';

interface TafseerPageProps {
  surahId: number;
  ayahNumber: number;
  lang: TafsirLang;
}

const TAFSIR_TABS: { id: TafsirLang; label: string }[] = [
  { id: 'both', label: 'Urdu + English' },
  { id: 'urdu', label: 'Urdu Tafseer' },
  { id: 'english', label: 'English Tafseer' },
];

export const TafseerPage: React.FC<TafseerPageProps> = ({
  surahId,
  ayahNumber,
  lang,
}) => {
  const { navigate, showToast, settings } = useApp();
  const { track, isPlaying, playAyah } = useAudio();
  const meta = getSurahMeta(surahId);
  const clampedNum = meta ? Math.max(1, Math.min(ayahNumber, meta.numberOfAyahs)) : 1;

  const [ayah, setAyah] = useState<AyahData | null>(() => findBundledAyah(surahId, clampedNum) ?? null);
  const [enEdition, setEnEdition] = useState(ENGLISH_TAFSIR_EDITIONS[0].slug);
  const [urEdition, setUrEdition] = useState(URDU_TAFSIR_EDITIONS[0].slug);

  const [enText, setEnText] = useState<string>('');
  const [urText, setUrText] = useState<string>('');
  const [loadingEn, setLoadingEn] = useState(false);
  const [loadingUr, setLoadingUr] = useState(false);
  const [errEn, setErrEn] = useState<string | null>(null);
  const [errUr, setErrUr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const bundled = findBundledAyah(surahId, clampedNum);
    if (bundled) setAyah(bundled);
    else setAyah(null);

    fetchSurah(surahId)
      .then((res) => {
        if (!cancelled) {
          const found = res.ayahs.find((a) => a.numberInSurah === clampedNum);
          if (found) setAyah(found);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [surahId, clampedNum]);

  useEffect(() => {
    if (lang !== 'both' && lang !== 'english') return;
    let cancelled = false;
    setLoadingEn(true);
    setErrEn(null);
    fetchAyahTafsir(enEdition, surahId, clampedNum)
      .then((res) => {
        if (!cancelled) {
          setEnText(res.text);
          setLoadingEn(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadingEn(false);
          setErrEn(
            navigator.onLine
              ? 'English tafseer is not available for this verse in the selected edition.'
              : 'Offline — open this tafseer once while online to save it.'
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [enEdition, surahId, clampedNum, lang]);

  useEffect(() => {
    if (lang !== 'both' && lang !== 'urdu') return;
    let cancelled = false;
    setLoadingUr(true);
    setErrUr(null);
    fetchAyahTafsir(urEdition, surahId, clampedNum)
      .then((res) => {
        if (!cancelled) {
          setUrText(res.text);
          setLoadingUr(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadingUr(false);
          setErrUr(
            navigator.onLine
              ? 'Urdu tafseer is not available for this verse in the selected edition.'
              : 'Offline — open this tafseer once while online to save it.'
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [urEdition, surahId, clampedNum, lang]);

  if (!meta) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Surah not found.</p>
      </main>
    );
  }

  const activePath = `/quran/${meta.number}/${clampedNum}/tafseer${lang === 'both' ? '' : `/${lang}`}`;
  const isPlayingArabic =
    isPlaying &&
    track?.surahId === meta.number &&
    track?.ayahNumber === clampedNum &&
    (track?.playingLang ?? 'arabic') === 'arabic';
  const isPlayingUrdu =
    isPlaying &&
    track?.surahId === meta.number &&
    track?.ayahNumber === clampedNum &&
    track?.playingLang === 'urdu';

  const copyTafsir = () => {
    const parts: string[] = [];
    if (ayah?.arabic) parts.push(ayah.arabic);
    if ((lang === 'both' || lang === 'english') && enText) parts.push(`English Tafseer:\n${enText}`);
    if ((lang === 'both' || lang === 'urdu') && urText) parts.push(`اردو تفسیر:\n${urText}`);
    parts.push(`— Surah ${meta.englishName} (${meta.number}:${clampedNum}) · Noor`);
    navigator.clipboard?.writeText(parts.join('\n\n')).then(() => showToast('Tafseer copied')).catch(() => {});
  };

  const shareLink = () => {
    navigator.clipboard
      ?.writeText(`${window.location.origin}${activePath}`)
      .then(() => showToast('Tafseer link copied'))
      .catch(() => {});
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'quran' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Quran</button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'surah', surahId: meta.number })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          {meta.englishName}
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'ayah', surahId: meta.number, ayahNumber: clampedNum })}
          className="hover:text-[#1D6A5F] cursor-pointer tabular-nums dark:hover:text-[#55A99B]"
        >
          {meta.number}:{clampedNum}
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#17211D] dark:text-[#EAF0EC]">
          Tafseer{lang === 'urdu' ? ' · Urdu' : lang === 'english' ? ' · English' : ''}
        </span>
      </nav>

      {/* Stylish Header */}
      <header className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
            Commentary &amp; Tafseer · {meta.urduName}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
            {meta.englishName} <span className="tabular-nums text-[#52625B] dark:text-[#9AA9A2]">{meta.number}:{clampedNum}</span>
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate({ page: 'ayah', surahId: meta.number, ayahNumber: clampedNum })}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] whitespace-nowrap cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Ayat Page</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'surah', surahId: meta.number })}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] whitespace-nowrap cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span>Full Surah</span>
          </button>
        </div>
      </header>

      {/* Dedicated Tafseer Language Tabs */}
      <div
        role="tablist"
        aria-label="Tafseer language"
        className="mb-6 inline-flex w-full overflow-x-auto rounded-xl border border-[#E0E6E2] bg-[#F2F5F2] p-1 sm:w-auto dark:border-[#273430] dark:bg-[#111815]"
      >
        {TAFSIR_TABS.map((t) => {
          const active = lang === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() =>
                navigate({
                  page: 'tafseer',
                  surahId: meta.number,
                  ayahNumber: clampedNum,
                  lang: t.id,
                })
              }
              className={`min-h-[36px] flex-1 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:flex-initial ${
                active
                  ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-xs dark:bg-[#1D2724] dark:text-[#55A99B]'
                  : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Verse Summary Banner */}
      {ayah && (
        <section className="mb-6 rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDF1EE] pb-4 dark:border-[#222E2A]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => playAyah(meta.number, clampedNum, false, 'arabic')}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
              >
                {isPlayingArabic ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>Arabic Audio</span>
              </button>
              <button
                type="button"
                onClick={() => playAyah(meta.number, clampedNum, false, 'urdu')}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#1D6A5F]/35 bg-[#1D6A5F]/8 px-3 text-xs font-medium text-[#1D6A5F] hover:bg-[#1D6A5F]/15 cursor-pointer dark:border-[#55A99B]/35 dark:bg-[#55A99B]/12 dark:text-[#7AC6B9]"
              >
                {isPlayingUrdu ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>Urdu Audio</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <BookmarkButton
                bookmarkKey={`tafseer:${meta.number}:${clampedNum}:${lang}`}
                type="ayah"
                title={`Tafseer ${meta.englishName} ${meta.number}:${clampedNum}`}
                subtitle={lang === 'urdu' ? 'Urdu Tafseer' : lang === 'english' ? 'English Tafseer' : 'Urdu & English Tafseer'}
                arabicSnippet={ayah.arabic.slice(0, 55)}
                path={activePath}
              />
              <button
                type="button"
                onClick={copyTafsir}
                aria-label="Copy tafseer"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={shareLink}
                aria-label="Copy tafseer link"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
              >
                <Share2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <p
            dir="rtl"
            className="mt-5 text-right font-arabic leading-[2.2] text-[#17211D] dark:text-[#EAF0EC]"
            style={{ fontSize: `${Math.max(24, settings.arabicFontSize - 4)}px` }}
          >
            {ayah.arabic}
          </p>
          {(lang === 'both' || lang === 'english') && (
            <p className="mt-3 text-sm leading-relaxed text-[#384741] dark:text-[#C5D1CC]">
              {ayah.english}
            </p>
          )}
          {(lang === 'both' || lang === 'urdu') && ayah.urdu && (
            <p dir="rtl" className="mt-3 text-right font-urdu text-base text-[#384741] dark:text-[#C5D1CC]">
              {ayah.urdu}
            </p>
          )}
        </section>
      )}

      {/* Urdu Tafseer Card */}
      {(lang === 'both' || lang === 'urdu') && (
        <article className="mb-6 rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#273430] dark:bg-[#141C19]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EE] pb-4 dark:border-[#222E2A]">
            <div>
              <h2 className="font-urdu text-xl font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
                اردو تفسیر
              </h2>
              <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">
                {URDU_TAFSIR_EDITIONS.find((e) => e.slug === urEdition)?.author}
              </p>
            </div>
            <select
              value={urEdition}
              aria-label="Select Urdu Tafseer edition"
              onChange={(e) => setUrEdition(e.target.value)}
              className="h-9 rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#101715] dark:text-[#EAF0EC]"
            >
              {URDU_TAFSIR_EDITIONS.map((ed) => (
                <option key={ed.slug} value={ed.slug}>
                  {ed.name}
                </option>
              ))}
            </select>
          </div>

          {loadingUr ? (
            <div className="flex items-center justify-center gap-2 py-12 text-xs text-[#52625B] dark:text-[#9AA9A2]">
              <Loader2 className="h-4 w-4 animate-spin text-[#1D6A5F]" />
              <span>Loading Urdu Tafseer…</span>
            </div>
          ) : errUr ? (
            <div className="py-10 text-center">
              <WifiOff className="mx-auto h-6 w-6 text-[#9A7D43] dark:text-[#CFAF6E]" />
              <p className="mt-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">{errUr}</p>
            </div>
          ) : (
            <div dir="rtl" className="space-y-4 text-right font-urdu text-lg leading-[2.4] text-[#17211D] sm:text-xl dark:text-[#EAF0EC]">
              {urText.split(/\n+/).filter(Boolean).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}
        </article>
      )}

      {/* English Tafseer Card */}
      {(lang === 'both' || lang === 'english') && (
        <article className="mb-6 rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#273430] dark:bg-[#141C19]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EE] pb-4 dark:border-[#222E2A]">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
                English Tafseer
              </h2>
              <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">
                {ENGLISH_TAFSIR_EDITIONS.find((e) => e.slug === enEdition)?.author}
              </p>
            </div>
            <select
              value={enEdition}
              aria-label="Select English Tafseer edition"
              onChange={(e) => setEnEdition(e.target.value)}
              className="h-9 rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#101715] dark:text-[#EAF0EC]"
            >
              {ENGLISH_TAFSIR_EDITIONS.map((ed) => (
                <option key={ed.slug} value={ed.slug}>
                  {ed.name}
                </option>
              ))}
            </select>
          </div>

          {loadingEn ? (
            <div className="flex items-center justify-center gap-2 py-12 text-xs text-[#52625B] dark:text-[#9AA9A2]">
              <Loader2 className="h-4 w-4 animate-spin text-[#1D6A5F]" />
              <span>Loading English Tafseer…</span>
            </div>
          ) : errEn ? (
            <div className="py-10 text-center">
              <WifiOff className="mx-auto h-6 w-6 text-[#9A7D43] dark:text-[#CFAF6E]" />
              <p className="mt-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">{errEn}</p>
            </div>
          ) : (
            <div className="space-y-4 text-[15px] leading-[1.85] text-[#1E2B26] sm:text-base dark:text-[#D5DFDB]">
              {enText.split(/\n+/).filter(Boolean).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}
        </article>
      )}

      {/* Prev / Next Ayat Tafseer Navigation */}
      <div className="mt-8 flex items-center justify-between gap-4">
        {clampedNum > 1 ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'tafseer',
                surahId: meta.number,
                ayahNumber: clampedNum - 1,
                lang,
              })
            }
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] tabular-nums cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Tafseer {meta.number}:{clampedNum - 1}</span>
          </button>
        ) : (
          <span />
        )}

        {clampedNum < meta.numberOfAyahs ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'tafseer',
                surahId: meta.number,
                ayahNumber: clampedNum + 1,
                lang,
              })
            }
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white hover:bg-[#155249] tabular-nums cursor-pointer dark:bg-[#2A7F72]"
          >
            <span>Tafseer {meta.number}:{clampedNum + 1}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
};
