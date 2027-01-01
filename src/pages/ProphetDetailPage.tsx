import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Share2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { EXTRA_PROPHETS_DATA } from '../data/extraProphetsData';
import { getHistoryKeyBySlug } from '../data/historyKeys';
import { PROPHETS_DATA, type ProphetEntry } from '../data/prophetsData';

interface ProphetDetailPageProps {
  slug: string;
  chapter?: number;
}

const ALL_PROPHETS: ProphetEntry[] = [...PROPHETS_DATA, ...EXTRA_PROPHETS_DATA];

const CHAPTERS = [
  { num: 1, titleEn: 'Overview', titleUr: 'تعارف' },
  { num: 2, titleEn: 'Calling & Mission', titleUr: 'دعوت اور رسالت' },
  { num: 3, titleEn: 'Key Highlights', titleUr: 'اہم واقعات' },
  { num: 4, titleEn: 'Wisdom & Lesson', titleUr: 'سبق اور حکمت' },
  { num: 5, titleEn: 'Quranic Verses', titleUr: 'قرآنی آیات' },
  { num: 6, titleEn: 'Legacy & Topics', titleUr: 'وراثت اور موضوعات' },
];

export const ProphetDetailPage: React.FC<ProphetDetailPageProps> = ({ slug, chapter = 1 }) => {
  const { navigate, showToast } = useApp();

  const idx = ALL_PROPHETS.findIndex((p) => p.slug === slug);
  const prophet = idx >= 0 ? ALL_PROPHETS[idx] : undefined;
  const prev = idx > 0 ? ALL_PROPHETS[idx - 1] : null;
  const next = idx >= 0 && idx < ALL_PROPHETS.length - 1 ? ALL_PROPHETS[idx + 1] : null;
  const currentChapter = Math.min(6, Math.max(1, chapter));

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

  const renderChapterBody = () => {
    switch (currentChapter) {
      case 1:
        return (
          <section className="space-y-5 py-7">
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Chapter 1 · Story &amp; Overview
            </h2>
            <p className="text-[15px] leading-[1.88] text-[#17211D] sm:text-base dark:text-[#EAF0EC]">
              {prophet.summaryEn}
            </p>
            <p dir="rtl" className="text-right font-urdu text-xl leading-[2.25] text-[#17211D] dark:text-[#EAF0EC]">
              {prophet.summaryUr}
            </p>
            <div className="grid grid-cols-1 gap-3 border-t border-[#EDF1EE] pt-5 sm:grid-cols-3 dark:border-[#222E2A]">
              <div className="rounded-xl bg-[#F3F6F4] p-4 dark:bg-[#192320]">
                <p className="text-[11px] text-[#52625B] dark:text-[#9AA9A2]">Historical Era</p>
                <p className="mt-1 text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">{prophet.era}</p>
              </div>
              <div className="rounded-xl bg-[#F3F6F4] p-4 dark:bg-[#192320]">
                <p className="text-[11px] text-[#52625B] dark:text-[#9AA9A2]">Region</p>
                <p className="mt-1 text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">{prophet.region}</p>
              </div>
              <div className="rounded-xl bg-[#F3F6F4] p-4 dark:bg-[#192320]">
                <p className="text-[11px] text-[#52625B] dark:text-[#9AA9A2]">Quran Mentions</p>
                <p className="mt-1 text-sm font-semibold text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
                  {prophet.quranMentions > 0 ? `${prophet.quranMentions} times` : 'Tradition & Tafseer'}
                </p>
              </div>
            </div>
          </section>
        );
      case 2:
        return (
          <section className="space-y-5 py-7">
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Chapter 2 · Sacred Calling &amp; Message
            </h2>
            <p className="text-[15px] leading-[1.88] text-[#17211D] sm:text-base dark:text-[#EAF0EC]">
              Every honored messenger across human history carried the same pure foundation: calling people to worship Allah alone (Tawheed), establishing justice and mercy, purifying the heart from arrogance, and reminding humanity of accountability in the Hereafter. {prophet.nameEn} served the people of <strong>{prophet.region}</strong> during <strong>{prophet.era}</strong> with unwavering sincerity and trust in Allah.
            </p>
            <p dir="rtl" className="text-right font-urdu text-xl leading-[2.25] text-[#17211D] dark:text-[#EAF0EC]">
              اللہ تعالیٰ نے ہر دور اور ہر قوم میں انبیاءؑ کو ایک ہی خالص پیغام — توحید، عدل، رحمت اور آخرت کی یاددہانی — کے ساتھ مبعوث فرمایا۔ {prophet.nameUr} نے {prophet.region} میں صبر اور حکمت کے ساتھ حق کا پیغام پہنچایا۔
            </p>
          </section>
        );
      case 3:
        return (
          <section className="space-y-4 py-7">
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Chapter 3 · Key Highlights &amp; Turning Points
            </h2>
            <ol className="space-y-3.5 text-[15px] leading-relaxed text-[#2A3832] dark:text-[#CFD9D4]">
              {prophet.mainPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-[#EDF1EE] bg-[#F8FAF8] p-4 dark:border-[#222E2A] dark:bg-[#101816]">
                  <span className="font-display text-lg font-semibold text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
                    {i + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ol>
          </section>
        );
      case 4:
        return (
          <section className="space-y-5 py-7">
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Chapter 4 · Timeless Wisdom &amp; Lessons for Today
            </h2>
            <div className="rounded-2xl bg-[#F3F6F4] p-6 dark:bg-[#192320]">
              <p className="text-base leading-[1.85] text-[#2D3B35] dark:text-[#EAF0EC]">
                {prophet.lessonEn}
              </p>
              <p dir="rtl" className="mt-4 text-right font-urdu text-xl leading-[2.2] text-[#2D3B35] dark:text-[#EAF0EC]">
                {prophet.lessonUr}
              </p>
            </div>
          </section>
        );
      case 5:
        return (
          <section className="space-y-4 py-7">
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Chapter 5 · Read Related Verses in the Quran
            </h2>
            <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">
              Tap any verse below to read full Arabic script, English translation, Urdu translation, audio, and Tafseer.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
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
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3.5 text-xs font-medium text-[#1D6A5F] hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#7AC6B9]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{ref.label} (English)</span>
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
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3.5 text-xs font-medium text-[#1D6A5F] hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#7AC6B9]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{ref.label} (Urdu)</span>
                  </button>
                </React.Fragment>
              ))}
            </div>
          </section>
        );
      case 6:
        return (
          <section className="space-y-5 py-7">
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Chapter 6 · Spiritual Legacy &amp; Related Topics
            </h2>
            <p className="text-sm leading-relaxed text-[#2D3B35] dark:text-[#CFD9D4]">
              In authentic Islamic tradition, approximately 124,000 Prophets were sent across all nations and eras — calling humanity to peace, mercy, and the Oneness of Allah. The Noble Quran mentions 25 Prophets by name, while authentic Tafseer and history preserve lessons from additional honored figures.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {prophet.searchKeys.map((ks) => {
                const topic = getHistoryKeyBySlug(ks);
                if (!topic) return null;
                return (
                  <button
                    key={ks}
                    type="button"
                    onClick={() => navigate({ page: 'history-key', keySlug: ks })}
                    className="rounded-lg bg-[#EEF2EF] px-3.5 py-2 text-xs font-medium text-[#17211D] hover:bg-[#1D6A5F] hover:text-white transition-colors cursor-pointer dark:bg-[#1D2824] dark:text-[#EAF0EC] dark:hover:bg-[#2A7F72]"
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <main className="mx-auto w-full max-w-4xl overflow-x-clip px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'history' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">History</button>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[#17211D] dark:text-[#EAF0EC]">{prophet.nameEn} · Page {currentChapter}/6</span>
      </nav>

      <article className="overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EDF1EE] pb-6 dark:border-[#222E2A]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
              Figure {prophet.order} of {ALL_PROPHETS.length} · {prophet.era}
            </p>
            <h1 className="mt-1.5 break-words font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              {prophet.nameEn}
            </h1>
            <p dir="rtl" className="mt-1 text-right font-urdu text-2xl text-[#52625B] sm:text-left dark:text-[#9AA9A2]">
              {prophet.nameUr}
            </p>
            <p className="mt-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
              {prophet.title}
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
                  ?.writeText(`${window.location.origin}/history/prophet/${prophet.slug}${currentChapter > 1 ? `/${currentChapter}` : ''}`)
                  .then(() => showToast('Page link copied'))
                  .catch(() => {})
              }
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 6 Dedicated Chapter Pages Strip */}
        <div className="mt-5 flex gap-1.5 overflow-x-auto pb-2">
          {CHAPTERS.map((ch) => {
            const active = ch.num === currentChapter;
            return (
              <button
                key={ch.num}
                type="button"
                onClick={() => navigate({ page: 'prophet-detail', slug: prophet.slug, chapter: ch.num })}
                className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white dark:border-[#55A99B] dark:bg-[#2A7F72]'
                    : 'border-[#E0E6E2] bg-[#F8F9F7] text-[#52625B] hover:text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#9AA9A2]'
                }`}
              >
                {ch.num}. {ch.titleEn}
              </button>
            );
          })}
        </div>

        {renderChapterBody()}

        {/* Chapter Prev/Next */}
        <div className="flex items-center justify-between gap-2 border-t border-[#EDF1EE] pt-5 dark:border-[#222E2A]">
          {currentChapter > 1 ? (
            <button
              type="button"
              onClick={() => navigate({ page: 'prophet-detail', slug: prophet.slug, chapter: currentChapter - 1 })}
              className="inline-flex min-h-[40px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Page {currentChapter - 1}</span>
            </button>
          ) : <span />}

          {currentChapter < 6 ? (
            <button
              type="button"
              onClick={() => navigate({ page: 'prophet-detail', slug: prophet.slug, chapter: currentChapter + 1 })}
              className="inline-flex min-h-[40px] min-w-0 max-w-[48%] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3 text-xs font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
            >
              <span className="truncate">Next Page ({currentChapter + 1}/6)</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </button>
          ) : <span />}
        </div>
      </article>

      {/* Prev / Next Prophet */}
      <div className="mt-8 flex items-center justify-between gap-3">
        {prev ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'prophet-detail', slug: prev.slug })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">{prev.nameEn}</span>
          </button>
        ) : <span />}

        {next ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'prophet-detail', slug: next.slug })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[48%] items-center gap-2 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
          >
            <span className="truncate">{next.nameEn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : <span />}
      </div>
    </main>
  );
};
