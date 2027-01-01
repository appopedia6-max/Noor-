import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { HISTORY_DATA } from '../data/historyData';

interface HistoryDetailPageProps {
  slug: string;
}

export const HistoryDetailPage: React.FC<HistoryDetailPageProps> = ({ slug }) => {
  const { navigate, showToast } = useApp();
  const [progress, setProgress] = useState(0);

  const idx = HISTORY_DATA.findIndex((t) => t.slug === slug);
  const topic = idx >= 0 ? HISTORY_DATA[idx] : null;
  const prev = idx > 0 ? HISTORY_DATA[idx - 1] : null;
  const next = idx >= 0 && idx < HISTORY_DATA.length - 1 ? HISTORY_DATA[idx + 1] : null;

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!topic) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Topic not found.</p>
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
    <main className="relative">
      {/* Subtle reading progress hairline */}
      <div className="fixed inset-x-0 top-14 z-30 h-[2px] bg-transparent md:top-16">
        <div
          className="h-full bg-[#1D6A5F] transition-[width] duration-150 dark:bg-[#55A99B]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
          <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => navigate({ page: 'history' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
            History
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#17211D] dark:text-[#EAF0EC]">{topic.title}</span>
        </nav>

        {/* Monograph Header */}
        <header className="max-w-3xl">
          <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
            Chapter {topic.index} · {topic.era} · {topic.period} · {topic.hijriDate}
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] font-semibold tracking-tight text-[#17211D] text-balance dark:text-[#EAF0EC]">
            {topic.title}
          </h1>
          <p className="mt-2 text-right font-urdu text-2xl text-[#52625B] dark:text-[#9AA9A2]">
            {topic.arabicTitle}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#52625B] sm:text-lg dark:text-[#9AA9A2]">
            {topic.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <BookmarkButton
              bookmarkKey={`history:${topic.slug}`}
              type="history"
              title={topic.title}
              subtitle={`${topic.era} · ${topic.period}`}
              path={`/history/${topic.slug}`}
              showLabel
              showNoteAction
            />
            <button
              type="button"
              onClick={() =>
                navigator.clipboard
                  ?.writeText(`${window.location.origin}/history/${topic.slug}`)
                  .then(() => showToast('Topic link copied'))
                  .catch(() => {})
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </button>
          </div>
        </header>

        {/* Hero Photograph */}
        <figure className="mt-8">
          <ImageWithFallback
            src={topic.image}
            alt={topic.title}
            containerClassName="aspect-[16/9] w-full rounded-2xl border border-[#E0E6E2] dark:border-[#273430]"
            className="h-full w-full object-cover"
          />
          <figcaption className="mt-2.5 text-xs italic text-[#52625B] dark:text-[#9AA9A2]">
            {topic.location} · {topic.period} ({topic.hijriDate}) · {topic.readTime}
          </figcaption>
        </figure>

        {/* Asymmetric Editorial Reading Layout */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <article className="space-y-8 lg:col-span-8">
            <p className="drop-cap max-w-prose text-[16px] leading-[1.85] text-[#24322C] dark:text-[#D5DFDA]">
              {topic.summary}
            </p>

            {/* Pull quote with top/bottom hairlines */}
            <blockquote className="border-y border-[#D8E0DB] py-7 text-center dark:border-[#2B3A35]">
              <p className="font-display text-2xl italic leading-snug text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
                &ldquo;{topic.pullQuote.text}&rdquo;
              </p>
              <footer className="mt-3 text-xs text-[#52625B] dark:text-[#9AA9A2]">
                {topic.pullQuote.attribution}
              </footer>
            </blockquote>

            {topic.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="max-w-prose text-[15px] leading-[1.85] text-[#2A3832] dark:text-[#CFD9D4]">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            {/* Key Takeaways */}
            <section className="rounded-2xl border border-[#E0E6E2] bg-[#F2F5F2] p-6 dark:border-[#273430] dark:bg-[#161F1C]">
              <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                Lasting Reflections
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2D3B35] dark:text-[#CFD9D4]">
                {topic.takeaways.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-semibold text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
                      {i + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          {/* Margin Rail: Timeline, Key Figures, Cross-References */}
          <aside className="space-y-8 lg:col-span-4">
            <div className="border-t border-[#E0E6E2] pt-5 dark:border-[#273430]">
              <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">Chronological Timeline</h3>
              <ol className="mt-4 space-y-4">
                {topic.timeline.map((step, i) => (
                  <li key={i} className="border-b border-[#EDF1EE] pb-3 last:border-b-0 dark:border-[#222E2A]">
                    <p className="text-xs font-semibold text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
                      {step.year}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                      {step.event}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-[#E0E6E2] pt-5 dark:border-[#273430]">
              <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">Key Figures</h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#52625B] dark:text-[#9AA9A2]">
                {topic.keyFigures.map((fig) => (
                  <li key={fig}>{fig}</li>
                ))}
              </ul>
            </div>

            {(topic.relatedAyah || topic.relatedHadithId) && (
              <div className="border-t border-[#E0E6E2] pt-5 dark:border-[#273430]">
                <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">Related Reading</h3>
                <div className="mt-3 flex flex-col gap-2">
                  {topic.relatedAyah && (
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'ayah',
                          surahId: topic.relatedAyah!.surahId,
                          ayahNumber: topic.relatedAyah!.ayahNumber,
                        })
                      }
                      className="rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 py-2.5 text-left text-xs font-medium text-[#1D6A5F] hover:border-[#1D6A5F]/40 cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#55A99B]"
                    >
                      {topic.relatedAyah.label} →
                    </button>
                  )}
                  {topic.relatedHadithId && (
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'hadith-detail', id: topic.relatedHadithId! })}
                      className="rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 py-2.5 text-left text-xs font-medium text-[#1D6A5F] hover:border-[#1D6A5F]/40 cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#55A99B]"
                    >
                      Read Connected Hadith →
                    </button>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Prev / Next Topic */}
        <div className="mt-14 flex items-stretch justify-between gap-2.5 border-t border-[#E0E6E2] pt-6 sm:gap-4 dark:border-[#273430]">
          {prev ? (
            <button
              type="button"
              onClick={() => navigate({ page: 'history-detail', slug: prev.slug })}
              className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-left text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="break-words">{prev.title}</span>
            </button>
          ) : (
            <span />
          )}

          {next ? (
            <button
              type="button"
              onClick={() => navigate({ page: 'history-detail', slug: next.slug })}
              className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3 py-2 text-right text-xs font-medium leading-snug text-white hover:bg-[#155249] cursor-pointer sm:gap-2 sm:px-4 dark:bg-[#2A7F72]"
            >
              <span className="break-words">{next.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          ) : (
            <span />
          )}
        </div>
      </div>
    </main>
  );
};
