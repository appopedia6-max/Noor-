import React, { useMemo } from 'react';
import { ArrowRight, Share2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { BUNDLED_SURAHS, FEATURED_AYAHS } from '../data/bundledQuran';
import { DUAS_DATA } from '../data/duasData';
import { HADITH_DATA } from '../data/hadithData';
import { HISTORY_DATA } from '../data/historyData';
import { getHistoryKeyBySlug, HISTORY_KEYS } from '../data/historyKeys';
import { PROPHETS_DATA } from '../data/prophetsData';

interface HistoryKeyPageProps {
  keySlug?: string;
  query?: string;
}

export const HistoryKeyPage: React.FC<HistoryKeyPageProps> = ({ keySlug, query }) => {
  const { navigate, showToast } = useApp();
  const topic = keySlug ? getHistoryKeyBySlug(keySlug) : undefined;

  const displayTitle = topic?.label ?? (query ? `Topic: ${query}` : 'Search Topic');
  const displayUrdu = topic?.urduLabel;
  const searchTerms = useMemo(() => {
    if (topic) return topic.keywords.map((k) => k.toLowerCase());
    if (query) return query.toLowerCase().split(/\s+/).filter(Boolean);
    return [];
  }, [topic, query]);

  const matches = useMemo(() => {
    const matchText = (text: string) => {
      const lower = text.toLowerCase();
      return searchTerms.some((t) => lower.includes(t));
    };

    const prophets = PROPHETS_DATA.filter(
      (p) =>
        (keySlug && p.searchKeys.includes(keySlug)) ||
        matchText(`${p.nameEn} ${p.nameUr} ${p.title} ${p.summaryEn} ${p.summaryUr} ${p.mainPoints.join(' ')}`)
    );

    const history = HISTORY_DATA.filter((h) =>
      matchText(`${h.title} ${h.subtitle} ${h.summary} ${h.era} ${h.location} ${h.arabicTitle}`)
    );

    const hadiths = HADITH_DATA.filter((h) =>
      matchText(`${h.titleEn} ${h.titleUr} ${h.english} ${h.urdu} ${h.topic} ${h.lessonEn}`)
    );

    const ayahs = [
      ...FEATURED_AYAHS.filter((a) =>
        matchText(`${a.label} ${a.english} ${a.urdu} ${a.reflection?.en ?? ''}`)
      ).map((a) => ({
        surahId: a.surahId,
        surahName: a.surahName,
        ayahNumber: a.numberInSurah,
        english: a.english,
        urdu: a.urdu,
        arabic: a.arabic,
      })),
      ...Object.values(BUNDLED_SURAHS).flatMap((s) =>
        s.ayahs
          .filter((a) => matchText(`${a.english} ${a.urdu}`))
          .map((a) => ({
            surahId: s.meta.number,
            surahName: s.meta.englishName,
            ayahNumber: a.numberInSurah,
            english: a.english,
            urdu: a.urdu,
            arabic: a.arabic,
          }))
      ),
    ].slice(0, 8);

    const duas = DUAS_DATA.filter((d) =>
      matchText(`${d.titleEn} ${d.titleUr} ${d.category} ${d.english} ${d.urdu}`)
    );

    return { prophets, history, hadiths, ayahs, duas };
  }, [keySlug, searchTerms]);

  const totalMatches =
    matches.prophets.length +
    matches.history.length +
    matches.hadiths.length +
    matches.ayahs.length +
    matches.duas.length;

  const pagePath = keySlug
    ? `/history/key/${encodeURIComponent(keySlug)}`
    : `/history/search/${encodeURIComponent(query ?? '')}`;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span>/</span>
        <button type="button" onClick={() => navigate({ page: 'history' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">History</button>
        <span>/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">{displayTitle}</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-7 dark:border-[#273430]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
              Key Topic Page · {totalMatches} connected entries
            </p>
            <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              {displayTitle}
            </h1>
            {displayUrdu && (
              <p className="mt-1 text-right font-urdu text-2xl text-[#52625B] sm:text-left dark:text-[#9AA9A2]">
                {displayUrdu}
              </p>
            )}
            {topic && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                {topic.summaryEn}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <BookmarkButton
              bookmarkKey={`key:${keySlug ?? query}`}
              type="history"
              title={displayTitle}
              subtitle={`${totalMatches} connected entries`}
              path={pagePath}
              showLabel
            />
            <button
              type="button"
              aria-label="Share topic link"
              onClick={() =>
                navigator.clipboard
                  ?.writeText(`${window.location.origin}${pagePath}`)
                  .then(() => showToast('Topic page link copied'))
                  .catch(() => {})
              }
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <div className="mt-8 space-y-10">
        {matches.prophets.length > 0 && (
          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Prophets Connected to This Topic
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {matches.prophets.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => navigate({ page: 'prophet-detail', slug: p.slug })}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 text-left hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#141C19]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                      {p.order}. {p.nameEn}
                    </p>
                    <p className="mt-0.5 text-xs text-[#52625B] dark:text-[#9AA9A2]">{p.title}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#8B9992]" />
                </button>
              ))}
            </div>
          </section>
        )}

        {matches.history.length > 0 && (
          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Islamic History Chapters
            </h2>
            <div className="space-y-3">
              {matches.history.map((h) => (
                <button
                  key={h.slug}
                  type="button"
                  onClick={() => navigate({ page: 'history-detail', slug: h.slug })}
                  className="group flex w-full items-center justify-between gap-4 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 text-left hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#141C19]"
                >
                  <div>
                    <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">{h.era} · {h.period}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                      {h.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#8B9992]" />
                </button>
              ))}
            </div>
          </section>
        )}

        {matches.ayahs.length > 0 && (
          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Related Quran Verses
            </h2>
            <div className="space-y-3">
              {matches.ayahs.map((a) => (
                <div
                  key={`${a.surahId}:${a.ayahNumber}`}
                  className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 dark:border-[#273430] dark:bg-[#141C19]"
                >
                  <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
                    {a.surahName} {a.surahId}:{a.ayahNumber}
                  </p>
                  <p className="mt-2 text-sm text-[#17211D] dark:text-[#EAF0EC]">{a.english}</p>
                  <p className="mt-2 text-right font-urdu text-base text-[#2D3B35] dark:text-[#CFD9D4]">{a.urdu}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
                    <button type="button" onClick={() => navigate({ page: 'ayah', surahId: a.surahId, ayahNumber: a.ayahNumber, lang: 'arabic' })} className="hover:underline cursor-pointer">Arabic Page</button>
                    <button type="button" onClick={() => navigate({ page: 'ayah', surahId: a.surahId, ayahNumber: a.ayahNumber, lang: 'english' })} className="hover:underline cursor-pointer">English Page</button>
                    <button type="button" onClick={() => navigate({ page: 'ayah', surahId: a.surahId, ayahNumber: a.ayahNumber, lang: 'urdu' })} className="hover:underline cursor-pointer">Urdu Page</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {matches.hadiths.length > 0 && (
          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Related Hadiths
            </h2>
            <div className="space-y-3">
              {matches.hadiths.map((h) => (
                <div
                  key={h.id}
                  className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 dark:border-[#273430] dark:bg-[#141C19]"
                >
                  <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">{h.collection} #{h.number}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">{h.titleEn}</p>
                  <p className="mt-1.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">{h.english}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
                    <button type="button" onClick={() => navigate({ page: 'hadith-detail', id: h.id, lang: 'arabic' })} className="hover:underline cursor-pointer">Arabic Page</button>
                    <button type="button" onClick={() => navigate({ page: 'hadith-detail', id: h.id, lang: 'english' })} className="hover:underline cursor-pointer">English Page</button>
                    <button type="button" onClick={() => navigate({ page: 'hadith-detail', id: h.id, lang: 'urdu' })} className="hover:underline cursor-pointer">Urdu Page</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {matches.duas.length > 0 && (
          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Related Duas
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {matches.duas.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => navigate({ page: 'dua-detail', id: d.id })}
                  className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 text-left hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#141C19]"
                >
                  <p className="text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">{d.titleEn}</p>
                  <p className="mt-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">{d.source}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {totalMatches === 0 && (
          <div className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-12 text-center dark:border-[#273430] dark:bg-[#141C19]">
            <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">
              No matching entries found for &ldquo;{query}&rdquo;. Explore one of the key topics below.
            </p>
          </div>
        )}

        {/* Explore More Search Keys */}
        <section className="border-t border-[#E0E6E2] pt-8 dark:border-[#273430]">
          <h2 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">All Key Topic Pages</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {HISTORY_KEYS.map((k) => (
              <button
                key={k.slug}
                type="button"
                onClick={() => navigate({ page: 'history-key', keySlug: k.slug })}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  k.slug === keySlug
                    ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                    : 'bg-[#EEF2EF] text-[#17211D] hover:bg-[#1D6A5F] hover:text-white dark:bg-[#1D2824] dark:text-[#EAF0EC]'
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
