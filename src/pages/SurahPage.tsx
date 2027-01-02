import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Check,
  Clapperboard,
  Copy,
  Download,
  ExternalLink,
  Flag,
  Loader2,
  Pause,
  Play,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { ReaderToolbar } from '../components/ReaderToolbar';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { BUNDLED_SURAHS } from '../data/bundledQuran';
import { getFullSurahAudioUrl, getSurahMeta, RECITERS, SURAHS } from '../data/surahs';
import { downloadSurahForOffline, fetchSurah } from '../lib/quranService';
import type { SurahContent } from '../types';

interface SurahPageProps {
  surahId: number;
}

export const SurahPage: React.FC<SurahPageProps> = ({ surahId }) => {
  const {
    navigate,
    settings,
    setLastRead,
    surahMarkers,
    setSurahMarker,
    clearSurahMarker,
    offlineSurahIds,
    refreshOfflineList,
    showToast,
  } = useApp();
  const { track, isPlaying, playAyah } = useAudio();
  const [data, setData] = useState<SurahContent | null>(() => BUNDLED_SURAHS[surahId] ?? null);
  const [loading, setLoading] = useState(!BUNDLED_SURAHS[surahId]);
  const [error, setError] = useState<string | null>(null);
  const [savingOffline, setSavingOffline] = useState(false);
  const [downloadingMp3, setDownloadingMp3] = useState(false);
  const [fullAudioReciter, setFullAudioReciter] = useState<string>(settings.reciterId || 'ar.alafasy');

  const meta = getSurahMeta(surahId);
  const isSavedOffline = offlineSurahIds.includes(surahId) || Boolean(BUNDLED_SURAHS[surahId]);
  const markedAyah = surahMarkers[surahId] ?? null;

  useEffect(() => {
    let cancelled = false;
    setError(null);
    if (BUNDLED_SURAHS[surahId]) {
      setData(BUNDLED_SURAHS[surahId]);
      setLoading(false);
    } else {
      setData(null);
      setLoading(true);
    }

    fetchSurah(surahId)
      .then((res) => {
        if (!cancelled) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoading(false);
          if (!BUNDLED_SURAHS[surahId]) {
            setError(
              navigator.onLine
                ? 'Could not load this Surah right now. Please try again.'
                : 'You are offline and this Surah has not been saved locally yet.'
            );
          }
        }
      });

    if (meta) {
      setLastRead({
        surahId: meta.number,
        ayahNumber: 1,
        surahName: meta.englishName,
        timestamp: Date.now(),
      });
    }

    return () => {
      cancelled = true;
    };
  }, [surahId, meta, setLastRead]);

  if (!meta) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-base text-[#52625B] dark:text-[#9AA9A2]">Surah not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'quran' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-sm text-white"
        >
          Back to Quran
        </button>
      </main>
    );
  }

  const handleSaveOffline = async () => {
    setSavingOffline(true);
    try {
      const saved = await downloadSurahForOffline(surahId);
      setData(saved);
      await refreshOfflineList();
      showToast(`Surah ${meta.englishName} saved for offline reading`);
    } catch {
      showToast('Connect to the internet once to save this Surah offline');
    } finally {
      setSavingOffline(false);
    }
  };

  const handleCopy = (ayahArabic: string, en: string, ur: string, num: number) => {
    const text = `${ayahArabic}\n\n${en}\n\n${ur}\n\n— Surah ${meta.englishName} ${meta.number}:${num} (Noor)`;
    navigator.clipboard?.writeText(text).then(() => showToast(`Copied ${meta.number}:${num}`)).catch(() => {});
  };

  const handleDownloadFullMp3 = async () => {
    const url = getFullSurahAudioUrl(fullAudioReciter, meta.number);
    const filename = `Noor-Surah-${String(meta.number).padStart(3, '0')}-${meta.englishName.replace(/\s+/g, '-')}.mp3`;
    setDownloadingMp3(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
      showToast(`Downloading full Surah ${meta.englishName} MP3`);
    } catch {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(`Opening full Surah ${meta.englishName} MP3 to download`);
    } finally {
      setDownloadingMp3(false);
    }
  };

  const fullSurahMp3Url = getFullSurahAudioUrl(fullAudioReciter, meta.number);
  const prevSurah = surahId > 1 ? SURAHS[surahId - 2] : null;
  const nextSurah = surahId < 114 ? SURAHS[surahId] : null;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'quran' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Quran
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">{meta.englishName}</span>
      </nav>

      {/* Surah Header */}
      <header className="pb-6 text-center">
        <p className="font-arabic text-4xl text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          {meta.name}
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
          Surah {meta.englishName}
        </h1>
        <p className="mt-1 text-sm text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
          {meta.englishNameTranslation} · {meta.revelationType} · {meta.numberOfAyahs} Verses · Juz {meta.juz}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => playAyah(meta.number, 1, true, 'arabic')}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72] dark:hover:bg-[#349284]"
          >
            {isPlaying && track?.surahId === meta.number && (track?.playingLang ?? 'arabic') === 'arabic' ? (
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
            onClick={() => playAyah(meta.number, 1, true, 'urdu')}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#1D6A5F]/35 bg-[#1D6A5F]/8 px-4 py-2 text-xs font-medium text-[#1D6A5F] hover:bg-[#1D6A5F]/15 cursor-pointer dark:border-[#55A99B]/35 dark:bg-[#55A99B]/12 dark:text-[#7AC6B9]"
          >
            {isPlaying && track?.surahId === meta.number && track?.playingLang === 'urdu' ? (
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

          <button
            type="button"
            onClick={handleSaveOffline}
            disabled={savingOffline}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer disabled:opacity-60 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            {savingOffline ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : isSavedOffline ? (
              <Check className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span>{isSavedOffline ? 'Text Saved Offline' : 'Save Text Offline'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'cinema', surahId: meta.number })}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#9A7D43]/40 bg-[#FBF7EE] px-4 py-2 text-xs font-semibold text-[#7A5E21] hover:bg-[#F5EBD4] cursor-pointer dark:border-[#CFAF6E]/35 dark:bg-[#231F15] dark:text-[#E7C983]"
          >
            <Clapperboard className="h-3.5 w-3.5" />
            <span>Video Mode</span>
          </button>

          <BookmarkButton
            bookmarkKey={`surah:${meta.number}`}
            type="surah"
            title={`Surah ${meta.englishName} (${meta.number})`}
            subtitle={`${meta.englishNameTranslation} · ${meta.numberOfAyahs} verses`}
            arabicSnippet={meta.name}
            path={`/quran/${meta.number}`}
            showLabel
          />
        </div>

        {/* Dedicated Full Surah Single-File Audio & One-Tap MP3 Download */}
        <section
          aria-label="Full Surah audio and download"
          className="mx-auto mt-6 max-w-2xl rounded-2xl border border-[#1D6A5F]/25 bg-[#F2F7F4] p-4 text-left sm:p-5 dark:border-[#55A99B]/30 dark:bg-[#14221E]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1D6A5F] text-white dark:bg-[#2A7F72]">
                <Volume2 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                  Complete Surah Audio (Single MP3)
                </h2>
                <p className="text-[11px] text-[#52625B] dark:text-[#9AA9A2]">
                  Stream or download the entire Surah {meta.englishName} in one audio file
                </p>
              </div>
            </div>

            <select
              aria-label="Select reciter for full Surah MP3"
              value={fullAudioReciter}
              onChange={(e) => setFullAudioReciter(e.target.value)}
              className="h-9 rounded-lg border border-[#DCE5DF] bg-[#FFFFFF] px-2.5 text-xs font-medium text-[#17211D] focus:border-[#1D6A5F] focus:outline-none dark:border-[#2A3B35] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            >
              {RECITERS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <audio
            key={fullSurahMp3Url}
            controls
            preload="none"
            src={fullSurahMp3Url}
            className="mt-3.5 h-10 w-full rounded-lg"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <a
              href={fullSurahMp3Url}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="text-[11.5px] font-medium text-[#1D6A5F] underline underline-offset-2 hover:text-[#155249] dark:text-[#7AC6B9]"
            >
              Direct MP3 Link
            </a>
            <button
              type="button"
              onClick={handleDownloadFullMp3}
              disabled={downloadingMp3}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-semibold text-white hover:bg-[#155249] disabled:opacity-60 cursor-pointer dark:bg-[#2A7F72]"
            >
              {downloadingMp3 ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>{downloadingMp3 ? 'Downloading MP3…' : 'Download Full Surah MP3'}</span>
            </button>
          </div>
        </section>

        {/* Saved Reading Marker (Nishan) Quick Jump */}
        {markedAyah && (
          <div className="mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-between gap-2 rounded-xl border border-[#9A7D43]/40 bg-[#FBF6EA] px-4 py-2.5 text-left text-xs dark:border-[#CFAF6E]/35 dark:bg-[#231F16]">
            <div className="flex items-center gap-2 font-medium text-[#705926] dark:text-[#E2C88C]">
              <BookmarkCheck className="h-4 w-4 shrink-0" />
              <span>Reading mark (نشان) at Ayat {markedAyah}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById(`ayah-${markedAyah}`);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="font-semibold text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#65BBA9]"
              >
                Jump to Ayat {markedAyah}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearSurahMarker(meta.number);
                  showToast('Reading mark cleared');
                }}
                className="text-[#6F6A5F] hover:text-[#17211D] cursor-pointer dark:text-[#A49E90] dark:hover:text-white"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </header>

      <ReaderToolbar />

      {/* Basmalah */}
      {meta.number !== 1 && meta.number !== 9 && (
        <p className="py-8 text-center font-arabic text-3xl text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
          بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
        </p>
      )}

      {/* Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          <Loader2 className="h-6 w-6 animate-spin text-[#1D6A5F] dark:text-[#55A99B]" />
          <p className="mt-3">Loading Surah {meta.englishName}…</p>
        </div>
      ) : error ? (
        <div className="my-10 rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-10 text-center dark:border-[#273430] dark:bg-[#141C19]">
          <WifiOff className="mx-auto h-7 w-7 text-[#9A7D43] dark:text-[#CFAF6E]" strokeWidth={1.6} />
          <p className="mt-3 text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]">{error}</p>
          <p className="mt-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
            Pre-bundled offline Surahs include Al-Fatihah, Al-Asr, Al-Kawthar, Al-Ikhlas, Al-Falaq, and An-Nas.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'offline' })}
            className="mt-5 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
          >
            Open Offline Library
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#E0E6E2] dark:divide-[#24302C]">
          {data?.ayahs.map((ayah) => {
            const activeAudio =
              track?.surahId === meta.number && track?.ayahNumber === ayah.numberInSurah;
            const isMarked = markedAyah === ayah.numberInSurah;
            return (
              <article
                key={ayah.numberInSurah}
                id={`ayah-${ayah.numberInSurah}`}
                className={`py-8 transition-colors ${
                  isMarked
                    ? '-mx-3 rounded-xl border border-[#9A7D43]/40 bg-[#FBF6EA]/75 px-3 sm:-mx-5 sm:px-5 dark:border-[#CFAF6E]/35 dark:bg-[#231F16]/80'
                    : activeAudio
                    ? '-mx-3 rounded-xl bg-[#1D6A5F]/[0.05] px-3 sm:-mx-5 sm:px-5 dark:bg-[#55A99B]/[0.08]'
                    : ''
                }`}
              >
                {/* Verse Action Row */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        navigate({ page: 'ayah', surahId: meta.number, ayahNumber: ayah.numberInSurah })
                      }
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#F0F4F1] px-2.5 text-xs font-semibold text-[#1D6A5F] tabular-nums hover:bg-[#E2EBE5] cursor-pointer dark:bg-[#1C2723] dark:text-[#7AC6B9] dark:hover:bg-[#24332E]"
                    >
                      <span>{meta.number}:{ayah.numberInSurah}</span>
                      <ExternalLink className="h-3 w-3 opacity-70" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'tafseer',
                          surahId: meta.number,
                          ayahNumber: ayah.numberInSurah,
                          lang: 'urdu',
                        })
                      }
                      className="text-[11px] font-medium text-[#52625B] hover:text-[#1D6A5F] underline-offset-4 hover:underline cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#55A99B]"
                    >
                      Tafseer UR
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'tafseer',
                          surahId: meta.number,
                          ayahNumber: ayah.numberInSurah,
                          lang: 'english',
                        })
                      }
                      className="text-[11px] font-medium text-[#52625B] hover:text-[#1D6A5F] underline-offset-4 hover:underline cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#55A99B]"
                    >
                      EN
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSurahMarker(meta.number, ayah.numberInSurah, meta.englishName);
                        showToast(`Nishan saved at ${meta.englishName} Ayat ${ayah.numberInSurah}`);
                      }}
                      title="Mark your reading spot here (نشان لگائیں)"
                      className={`inline-flex min-h-[38px] items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                        isMarked
                          ? 'border-[#9A7D43] bg-[#9A7D43] text-white dark:border-[#CFAF6E] dark:bg-[#B49048]'
                          : 'border-[#E0E6E2] text-[#52625B] hover:border-[#9A7D43]/60 hover:text-[#705926] dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:text-[#E2C88C]'
                      }`}
                    >
                      {isMarked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Flag className="h-3.5 w-3.5" />}
                      <span className="hidden sm:inline">{isMarked ? 'Marked' : 'Mark Here'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => playAyah(meta.number, ayah.numberInSurah, true)}
                      aria-label={`Play verse ${ayah.numberInSurah}`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] hover:text-[#1D6A5F] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724] dark:hover:text-[#55A99B]"
                    >
                      {activeAudio && isPlaying ? (
                        <Pause className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(ayah.arabic, ayah.english, ayah.urdu, ayah.numberInSurah)}
                      aria-label={`Copy verse ${ayah.numberInSurah}`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] hover:text-[#17211D] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724] dark:hover:text-[#EAF0EC]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>

                    <BookmarkButton
                      bookmarkKey={`ayah:${meta.number}:${ayah.numberInSurah}`}
                      type="ayah"
                      title={`${meta.englishName} ${meta.number}:${ayah.numberInSurah}`}
                      subtitle={ayah.english.slice(0, 90)}
                      arabicSnippet={ayah.arabic.slice(0, 60)}
                      path={`/quran/${meta.number}/${ayah.numberInSurah}`}
                    />
                  </div>
                </div>

                {/* Arabic */}
                {settings.showArabic && (
                  <p
                    className="text-right font-arabic leading-[2.25] text-[#17211D] dark:text-[#EAF0EC]"
                    style={{ fontSize: `${settings.arabicFontSize}px` }}
                  >
                    {ayah.arabic}
                  </p>
                )}

                {/* Transliteration */}
                {settings.showTransliteration && ayah.transliteration && (
                  <p className="mt-4 text-sm italic leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                    {ayah.transliteration}
                  </p>
                )}

                {/* English Translation */}
                {settings.showTranslationEn && (
                  <p
                    className="mt-4 leading-relaxed text-[#24322C] dark:text-[#D3DDD8]"
                    style={{ fontSize: `${settings.translationFontSize}px` }}
                  >
                    {ayah.english}
                  </p>
                )}

                {/* Urdu Translation */}
                {settings.showTranslationUr && ayah.urdu && (
                  <p className="mt-4 text-right font-urdu text-lg text-[#24322C] dark:text-[#D3DDD8]">
                    {ayah.urdu}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Surah Navigation Footer */}
      <div className="mt-10 flex items-stretch justify-between gap-2.5 border-t border-[#E0E6E2] pt-6 sm:gap-3 dark:border-[#273430]">
        {prevSurah ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'surah', surahId: prevSurah.number })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-left text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="break-words">{prevSurah.englishName}</span>
          </button>
        ) : (
          <span />
        )}

        {nextSurah ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'surah', surahId: nextSurah.number })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-right text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <span className="break-words">{nextSurah.englishName}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
};
