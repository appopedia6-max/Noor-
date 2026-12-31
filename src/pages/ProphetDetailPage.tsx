import React from 'react';
import { ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { getHistoryKeyBySlug } from '../data/historyKeys';
import { getProphetBySlug, PROPHETS_DATA } from '../data/prophetsData';

interface ProphetDetailPageProps {
  slug: string;
}

export const ProphetDetailPage: React.FC<ProphetDetailPageProps> = ({ slug }) => {
  const { navigate, showToast } = useApp();

  const idx = PROPHETS_DATA.findIndex((p) => p.slug === slug);
  const prophet = idx >= 0 ? PROPHETS_DATA[idx] : getProphetBySlug(slug);
  const prev = idx > 0 ? PROPHETS_DATA[idx - 1] : null;
  const next = idx >= 0 && idx < PROPHETS_DATA.length - 1 ? PROPHETS_DATA[idx + 1] : null;

  if (!prophet) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Prophet page not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'history' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Back to History
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'history' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">History</button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">{prophet.nameEn}</span>
      </nav>

      <article className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EDF1EE] pb-6 dark:border-[#222E2A]">
          <div>
            <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
              Prophet {prophet.order} of 25 · {prophet.era} · {prophet.region}
            </p>
            <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              {prophet.nameEn}
            </h1>
            <p className="mt-1 text-right font-urdu text-2xl text-[#52625B] sm:text-left dark:text-[#9AA9A2]">
              {prophet.nameUr}
            </p>
            <p className="mt-2 text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
              {prophet.title} · Mentioned {prophet.quranMentions} times in the Quran
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <BookmarkButton
              bookmarkKey={`prophet:${prophet.slug}`}
              type="history"
              title={prophet.nameEn}
              subtitle={prophet.title}
              arabicSnippet={prophet.arabicName}
              path={`/history/prophet/${prophet.slug}`}
              showLabel
              showNoteAction
            />
            <button
              type="button"
              aria-label="Share Prophet page link"
              onClick={() =>
                navigator.clipboard
                  ?.writeText(`${window.location.origin}/history/prophet/${prophet.slug}`)
                  .then(() => showToast('Page link copied'))
                  .catch(() => {})
              }
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Summary (English & Urdu) */}
        <section className="py-7">
          <h2 className="text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">Story &amp; Overview</h2>
          <p className="mt-2 text-[15px] leading-[1.85] text-[#17211D] sm:text-base dark:text-[#EAF0EC]">
            {prophet.summaryEn}
          </p>
          <p className="mt-5 text-right font-urdu text-xl text-[#17211D] dark:text-[#EAF0EC]">
            {prophet.summaryUr}
          </p>
        </section>

        {/* Main Points */}
        <section className="border-t border-[#EDF1EE] py-7 dark:border-[#222E2A]">
          <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Key Highlights
          </h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#2A3832] dark:text-[#CFD9D4]">
            {prophet.mainPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-semibold text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
                  {i + 1}.
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Timeless Lesson */}
        <section className="rounded-xl bg-[#F3F6F4] p-5 sm:p-6 dark:bg-[#192320]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">Timeless Lesson</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#2D3B35] dark:text-[#CFD9D4]">
            {prophet.lessonEn}
          </p>
          <p className="mt-3 text-right font-urdu text-base text-[#2D3B35] dark:text-[#CFD9D4]">
            {prophet.lessonUr}
          </p>
        </section>

        {/* Quran References */}
        <section className="mt-7 border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]">
          <h2 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Read in the Quran (English &amp; Urdu Pages)
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {prophet.quranRefs.map((ref) => (
              <React.Fragment key={`${ref.surahId}:${ref.ayahNumber}`}>
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      page: 'ayah',
                      surahId: ref.surahId,
                      ayahNumber: ref.ayahNumber,
                      lang: 'english',
                    })
                  }
                  className="rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 py-1.5 text-xs font-medium text-[#1D6A5F] hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#7AC6B9]"
                >
                  {ref.label} (English)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      page: 'ayah',
                      surahId: ref.surahId,
                      ayahNumber: ref.ayahNumber,
                      lang: 'urdu',
                    })
                  }
                  className="rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 py-1.5 text-xs font-medium text-[#1D6A5F] hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#7AC6B9]"
                >
                  {ref.label} (Urdu)
                </button>
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Search Keys / Related Topic Pages */}
        <section className="mt-7 border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]">
          <h2 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Related Search Keys
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {prophet.searchKeys.map((ks) => {
              const topic = getHistoryKeyBySlug(ks);
              if (!topic) return null;
              return (
                <button
                  key={ks}
                  type="button"
                  onClick={() => navigate({ page: 'history-key', keySlug: ks })}
                  className="rounded-lg bg-[#EEF2EF] px-3 py-1.5 text-xs font-medium text-[#17211D] hover:bg-[#1D6A5F] hover:text-white transition-colors cursor-pointer dark:bg-[#1D2824] dark:text-[#EAF0EC] dark:hover:bg-[#2A7F72]"
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </section>
      </article>

      {/* Prev / Next Prophet */}
      <div className="mt-8 flex items-center justify-between gap-4">
        {prev ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'prophet-detail', slug: prev.slug })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{prev.nameEn}</span>
          </button>
        ) : <span />}

        {next ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'prophet-detail', slug: next.slug })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
          >
            <span>{next.nameEn}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : <span />}
      </div>
    </main>
  );
};
