import React from 'react';
import { ArrowLeft, ArrowRight, Copy, Share2, Square, Volume2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { HADITH_DATA } from '../data/hadithData';
import type { ViewLang } from '../types';

interface HadithDetailPageProps {
  id: string;
  lang?: ViewLang;
}

const LANG_TABS: { id: ViewLang; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'arabic', label: 'Arabic Page' },
  { id: 'english', label: 'English Page' },
  { id: 'urdu', label: 'Urdu Page' },
];

export const HadithDetailPage: React.FC<HadithDetailPageProps> = ({ id, lang = 'all' }) => {
  const { navigate, showToast } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();
  const activeLang: ViewLang = lang ?? 'all';

  const index = HADITH_DATA.findIndex((h) => h.id === id);
  const hadith = index >= 0 ? HADITH_DATA[index] : null;
  const prev = index > 0 ? HADITH_DATA[index - 1] : null;
  const next = index >= 0 && index < HADITH_DATA.length - 1 ? HADITH_DATA[index + 1] : null;

  if (!hadith) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Hadith not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'hadith' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Back to Hadith
        </button>
      </main>
    );
  }

  const speaking = isSpeakingLabel === `hadith:${hadith.id}`;
  const langSuffix = activeLang === 'all' ? '' : `/${activeLang}`;
  const activePath = `/hadith/${hadith.id}${langSuffix}`;
  const langLabel =
    activeLang === 'arabic'
      ? 'Arabic'
      : activeLang === 'english'
      ? 'English'
      : activeLang === 'urdu'
      ? 'Urdu'
      : null;

  const copyHadith = () => {
    let body = `${hadith.titleEn}\n${hadith.titleUr}\n\n${hadith.arabic}\n\n${hadith.english}\n\n${hadith.urdu}`;
    if (activeLang === 'arabic') body = hadith.arabic;
    else if (activeLang === 'english') body = `${hadith.titleEn}\n\n${hadith.english}`;
    else if (activeLang === 'urdu') body = `${hadith.titleUr}\n\n${hadith.urdu}`;
    const text = `${body}\n\n— ${hadith.collection} ${hadith.number} (Noor)`;
    navigator.clipboard?.writeText(text).then(() => showToast('Hadith copied')).catch(() => {});
  };

  const shareLink = () => {
    navigator.clipboard
      ?.writeText(`${window.location.origin}${activePath}`)
      .then(() => showToast('Hadith link copied'))
      .catch(() => {});
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'hadith' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Hadith
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">
          {hadith.collection} {hadith.number}{langLabel ? ` · ${langLabel}` : ''}
        </span>
      </nav>

      {/* Separate Language Page Switcher */}
      <div
        role="tablist"
        aria-label="Hadith language page"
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
                  page: 'hadith-detail',
                  id: hadith.id,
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

      <article className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
        <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
          {hadith.collection} · {hadith.book} · Hadith {hadith.number} · {hadith.grade}
          {langLabel ? ` · ${langLabel} Edition` : ''}
        </p>

        {(activeLang === 'all' || activeLang === 'english' || activeLang === 'arabic') && (
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
            {hadith.titleEn}
          </h1>
        )}
        {(activeLang === 'all' || activeLang === 'urdu') && (
          <p
            dir="rtl"
            className={`mt-2 text-right font-urdu text-[#52625B] dark:text-[#9AA9A2] ${
              activeLang === 'urdu'
                ? 'text-3xl font-semibold text-[#17211D] dark:text-[#EAF0EC]'
                : 'text-2xl'
            }`}
          >
            {hadith.titleUr}
          </p>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#EDF1EE] py-4 dark:border-[#222E2A]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => speakArabicText(hadith.arabic, `hadith:${hadith.id}`)}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
            >
              {speaking ? <Square className="h-3.5 w-3.5 text-[#1D6A5F]" /> : <Volume2 className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />}
              <span>{speaking ? 'Stop Audio' : 'Listen (Arabic)'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'hadith-collection', collection: hadith.collectionSlug })}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#1D6A5F] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#55A99B] dark:hover:bg-[#1D2724]"
            >
              <span>Full {hadith.collection}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <BookmarkButton
              bookmarkKey={`hadith:${hadith.id}${langSuffix}`}
              type="hadith"
              title={`${hadith.titleEn}${langLabel ? ` (${langLabel})` : ''}`}
              subtitle={`${hadith.collection} ${hadith.number}`}
              arabicSnippet={hadith.arabic.slice(0, 55)}
              path={activePath}
              showLabel
              showNoteAction
            />
            <button
              type="button"
              onClick={copyHadith}
              aria-label="Copy Hadith"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-2.5 text-xs font-medium text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
            >
              <Copy className="h-3.5 w-3.5" />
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

        {/* Arabic Text (All and Arabic dedicated page) */}
        {(activeLang === 'all' || activeLang === 'arabic') && (
          <p
            dir="rtl"
            className={`text-right font-arabic text-[#17211D] dark:text-[#EAF0EC] ${
              activeLang === 'arabic'
                ? 'py-12 text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[2.35]'
                : 'py-8 text-[clamp(1.65rem,3.2vw,2.4rem)] leading-[2.2]'
            }`}
          >
            {hadith.arabic}
          </p>
        )}

        {/* English Translation (All and English dedicated page) */}
        {(activeLang === 'all' || activeLang === 'english') && (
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
              {hadith.english}
            </p>
            <p className="mt-3 text-xs text-[#52625B] dark:text-[#9AA9A2]">
              Narrated by {hadith.narratorEn}
            </p>
          </section>
        )}

        {/* Urdu Translation (All and Urdu dedicated page) */}
        {(activeLang === 'all' || activeLang === 'urdu') && (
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
              className={`mt-3 text-right font-urdu text-[#17211D] dark:text-[#EAF0EC] ${
                activeLang === 'urdu' ? 'text-2xl leading-[2.35] sm:text-3xl' : 'text-xl'
              }`}
            >
              {hadith.urdu}
            </p>
            <p dir="rtl" className="mt-2 text-right font-urdu text-sm text-[#52625B] dark:text-[#9AA9A2]">
              راوی: {hadith.narratorUr}
            </p>
          </section>
        )}

        {/* Practical Reflection */}
        <section className="mt-8 rounded-xl bg-[#F3F6F4] p-5 sm:p-6 dark:bg-[#192320]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">Reflection &amp; Practice</h2>
          {(activeLang === 'all' || activeLang === 'english' || activeLang === 'arabic') && (
            <p className="mt-2 text-sm leading-relaxed text-[#2D3B35] dark:text-[#CFD9D4]">
              {hadith.lessonEn}
            </p>
          )}
          {(activeLang === 'all' || activeLang === 'urdu') && (
            <p dir="rtl" className="mt-3 text-right font-urdu text-lg leading-[2.1] text-[#2D3B35] dark:text-[#CFD9D4]">
              {hadith.lessonUr}
            </p>
          )}
        </section>
      </article>

      {/* Prev / Next Hadith */}
      <div className="mt-8 flex items-stretch justify-between gap-2.5 sm:gap-4">
        {prev ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'hadith-detail',
                id: prev.id,
                lang: activeLang === 'all' ? undefined : activeLang,
              })
            }
            className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-left text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="break-words">{prev.titleEn}</span>
          </button>
        ) : (
          <span />
        )}

        {next ? (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'hadith-detail',
                id: next.id,
                lang: activeLang === 'all' ? undefined : activeLang,
              })
            }
            className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-2 rounded-lg bg-[#1D6A5F] px-3 py-2 text-right text-xs font-medium leading-snug text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
          >
            <span className="break-words">{next.titleEn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
};
