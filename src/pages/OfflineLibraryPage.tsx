import React, { useEffect, useMemo, useState } from 'react';
import { Check, Download, Loader2, Search, Trash2, Wifi, WifiOff } from 'lucide-react';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useApp } from '../context/AppContext';
import { BUNDLED_SURAHS } from '../data/bundledQuran';
import { DUAS_DATA } from '../data/duasData';
import { DUROOD_DATA } from '../data/duroodData';
import { HADITH_DATA } from '../data/hadithData';
import { HISTORY_DATA } from '../data/historyData';
import { POPULAR_SURAH_IDS, SURAHS } from '../data/surahs';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import {
  deleteOfflineHadithSection,
  getHadithBook,
  listOfflineHadithSections,
  type CachedSectionPayload,
} from '../lib/hadithService';
import { deleteOfflineSurah } from '../lib/offlineStore';
import { downloadSurahForOffline } from '../lib/quranService';

export const OfflineLibraryPage: React.FC = () => {
  const { offlineSurahIds, refreshOfflineList, navigate, showToast } = useApp();
  const isOnline = useOnlineStatus();
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [savedHadithSections, setSavedHadithSections] = useState<CachedSectionPayload[]>([]);

  useEffect(() => {
    void listOfflineHadithSections().then(setSavedHadithSections);
  }, []);

  const bundledIds = Object.keys(BUNDLED_SURAHS).map(Number);

  const visibleSurahs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return POPULAR_SURAH_IDS.map((id) => SURAHS.find((s) => s.number === id)!).filter(Boolean);
    }
    return SURAHS.filter(
      (s) =>
        s.englishName.toLowerCase().includes(q) ||
        s.englishNameTranslation.toLowerCase().includes(q) ||
        String(s.number) === q
    ).slice(0, 24);
  }, [query]);

  const handleDownload = async (surahId: number, name: string) => {
    setDownloadingId(surahId);
    try {
      await downloadSurahForOffline(surahId);
      await refreshOfflineList();
      showToast(`Surah ${name} saved for offline reading`);
    } catch {
      showToast('Unable to download while offline.');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDelete = async (surahId: number, name: string) => {
    await deleteOfflineSurah(surahId);
    await refreshOfflineList();
    showToast(`Removed cached Surah ${name}`);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">
              {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              <span>{isOnline ? 'Connected · Ready to save Surahs' : 'Offline Mode Active'}</span>
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              Offline Library
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              All Hadith, Islamic History topics, Duas, Durood, and core Surahs are already built right into Noor for instant offline reading. Save any additional Surah below to keep its Arabic, English, Urdu, and transliteration on your device.
            </p>
          </div>
          <PWAInstallButton />
        </div>
      </header>

      {/* Always Available Summary */}
      <section className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Core Offline Surahs', value: `${bundledIds.length + offlineSurahIds.filter((id) => !bundledIds.includes(id)).length}` },
          { label: 'Hadith (Urdu & English)', value: `${HADITH_DATA.length}` },
          { label: 'History Monographs', value: `${HISTORY_DATA.length}` },
          { label: 'Duas & Durood', value: `${DUAS_DATA.length + DUROOD_DATA.length}` },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 dark:border-[#273430] dark:bg-[#141C19]">
            <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">{stat.label}</p>
            <p className="mt-1 font-display text-3xl font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      {/* Save Surahs Offline */}
      <section className="border-t border-[#E0E6E2] pt-8 dark:border-[#273430]">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Save Surahs to Your Device
          </h2>
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any of 114 Surahs..."
              className="h-10 w-full rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-9 text-xs text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            />
          </div>
        </div>

        <div className="divide-y divide-[#E0E6E2] rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:divide-[#273430] dark:border-[#273430] dark:bg-[#141C19]">
          {visibleSurahs.map((surah) => {
            const isBundled = bundledIds.includes(surah.number);
            const isSaved = offlineSurahIds.includes(surah.number);
            const busy = downloadingId === surah.number;
            return (
              <div key={surah.number} className="flex flex-wrap items-center justify-between gap-4 p-4">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'surah', surahId: surah.number })}
                  className="flex min-w-0 items-center gap-3 text-left cursor-pointer"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F4F1] text-xs font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                    {surah.number}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#17211D] hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:hover:text-[#55A99B]">
                      Surah {surah.englishName}
                    </p>
                    <p className="text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                      {surah.englishNameTranslation} · {surah.numberOfAyahs} verses
                      {isBundled ? ' · Built-in Offline' : isSaved ? ' · Saved on Device' : ''}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-2">
                  {isBundled ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">
                      <Check className="h-3.5 w-3.5" />
                      Ready
                    </span>
                  ) : isSaved ? (
                    <>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">
                        <Check className="h-3.5 w-3.5" />
                        Saved
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleDelete(surah.number, surah.englishName)}
                        aria-label={`Remove Surah ${surah.englishName} from offline storage`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:text-[#7A3B3B] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={busy || !isOnline}
                      onClick={() => void handleDownload(surah.number, surah.englishName)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-xs font-medium text-[#17211D] hover:border-[#1D6A5F]/40 disabled:opacity-50 cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                    >
                      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                      <span>Save Offline</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Saved Offline Hadith Chapters */}
      <section className="mt-10 border-t border-[#E0E6E2] pt-8 dark:border-[#273430]">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Saved Hadith Books
            </h2>
            <p className="mt-0.5 text-xs text-[#52625B] dark:text-[#9AA9A2]">
              Open any Hadith collection chapter and tap &ldquo;Save Book Offline&rdquo; to keep it here.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'hadith' })}
            className="text-xs font-semibold text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#55A99B]"
          >
            Browse Hadith Books
          </button>
        </div>

        {savedHadithSections.length === 0 ? (
          <div className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 text-sm text-[#52625B] dark:border-[#273430] dark:bg-[#141C19] dark:text-[#9AA9A2]">
            No full Hadith chapters downloaded yet — all 16 selected Hadiths remain available offline anytime.
          </div>
        ) : (
          <div className="divide-y divide-[#E0E6E2] rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:divide-[#273430] dark:border-[#273430] dark:bg-[#141C19]">
            {savedHadithSections.map((sec) => {
              const b = getHadithBook(sec.collection);
              return (
                <div key={sec.key} className="flex items-center justify-between gap-4 p-4">
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        page: 'hadith-section',
                        collection: sec.collection,
                        section: sec.section,
                      })
                    }
                    className="min-w-0 text-left cursor-pointer"
                  >
                    <p className="truncate text-sm font-semibold text-[#17211D] hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:hover:text-[#55A99B]">
                      {b?.name ?? sec.collection} — {sec.title}
                    </p>
                    <p className="text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                      Book {sec.section} · {sec.hadiths.length} Hadiths saved offline
                    </p>
                  </button>
                  <button
                    type="button"
                    aria-label="Remove saved Hadith book"
                    onClick={async () => {
                      await deleteOfflineHadithSection(sec.collection, sec.section);
                      setSavedHadithSections(await listOfflineHadithSections());
                      showToast('Removed cached Hadith chapter');
                    }}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:text-[#7A3B3B] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};
