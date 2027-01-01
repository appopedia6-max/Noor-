import React from 'react';
import { ArrowLeft, ArrowRight, Copy, Share2, Square, Volume2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { KALMAS_DATA } from '../data/kalmasData';

export const KalmasIndexPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">6 Kalmas</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Six Declarations of Faith · کلماتِ اسلام
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          The 6 Kalmas
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52625B] dark:text-[#9AA9A2]">
          Every Kalma has its own dedicated page with Arabic text, pronunciation, Urdu &amp; English translation, meaning, audio recitation, and bookmark support. Works offline.
        </p>
      </header>

      <section aria-label="Six Kalmas list" className="mt-8">
        <div className="divide-y divide-[#E0E6E2] overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:divide-[#273430] dark:border-[#273430] dark:bg-[#141C19]">
          {KALMAS_DATA.map((kalma) => (
            <button
              key={kalma.id}
              type="button"
              onClick={() => navigate({ page: 'kalma-detail', id: kalma.id })}
              className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F3F6F4] sm:px-6 cursor-pointer dark:hover:bg-[#192320]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F4F1] font-display text-xl font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                  {kalma.id}
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-[#17211D] group-hover:text-[#1D6A5F] sm:text-lg dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                    {kalma.titleEn}
                  </h2>
                  <p className="mt-0.5 truncate text-xs text-[#52625B] dark:text-[#9AA9A2]">
                    {kalma.subtitleEn}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span dir="rtl" className="hidden font-urdu text-base text-[#2D3D36] sm:inline dark:text-[#C8D4CE]">
                  {kalma.titleUr}
                </span>
                <ArrowRight className="h-4 w-4 text-[#8A9891] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D6A5F] dark:group-hover:text-[#55A99B]" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};

interface KalmaDetailPageProps {
  id: number;
}

export const KalmaDetailPage: React.FC<KalmaDetailPageProps> = ({ id }) => {
  const { navigate, showToast } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();

  const index = KALMAS_DATA.findIndex((k) => k.id === id);
  const kalma = index >= 0 ? KALMAS_DATA[index] : null;
  const prevKalma = index > 0 ? KALMAS_DATA[index - 1] : null;
  const nextKalma = index >= 0 && index < KALMAS_DATA.length - 1 ? KALMAS_DATA[index + 1] : null;

  if (!kalma) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-base text-[#52625B] dark:text-[#9AA9A2]">Kalma not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'kalmas' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Back to 6 Kalmas
        </button>
      </main>
    );
  }

  const audioLabel = `kalma-${kalma.id}`;
  const isSpeaking = isSpeakingLabel === audioLabel;

  const handleCopy = () => {
    const text = `${kalma.titleEn} (${kalma.titleUr})\n\n${kalma.arabic}\n\n${kalma.transliteration}\n\n${kalma.urdu}\n\n${kalma.english}\n\n— Noor`;
    navigator.clipboard?.writeText(text).then(() => showToast(`${kalma.titleEn} copied`)).catch(() => {});
  };

  const handleShare = () => {
    const url = `${window.location.origin}/kalmas/${kalma.id}`;
    if (navigator.share) {
      navigator.share({ title: kalma.titleEn, text: kalma.english, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url).then(() => showToast('Link copied')).catch(() => {});
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'kalmas' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          6 Kalmas
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Kalma {kalma.id}</span>
      </nav>

      {/* Header */}
      <header className="border-b border-[#E0E6E2] pb-6 text-center dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
          Kalma {kalma.id} of 6 · {kalma.subtitleEn}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          {kalma.titleEn}
        </h1>
        <p dir="rtl" className="mt-2 font-urdu text-2xl text-[#2D3D36] dark:text-[#C8D4CE]">
          {kalma.titleUr}
        </p>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => speakArabicText(kalma.arabic, audioLabel)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72] dark:hover:bg-[#349284]"
          >
            {isSpeaking ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" />
                <span>Stop Audio</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                <span>Listen Arabic</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Copy</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share</span>
          </button>

          <BookmarkButton
            bookmarkKey={`kalma:${kalma.id}`}
            type="kalma"
            title={kalma.titleEn}
            subtitle={kalma.subtitleEn}
            arabicSnippet={kalma.arabic.slice(0, 64)}
            path={`/kalmas/${kalma.id}`}
            showLabel
          />
        </div>
      </header>

      {/* Main Content Card */}
      <article className="mt-8 space-y-8 rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
        {/* Arabic */}
        <section>
          <p className="text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">Arabic</p>
          <p
            dir="rtl"
            className="mt-4 text-right font-arabic text-3xl leading-[2.3] text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]"
          >
            {kalma.arabic}
          </p>
        </section>

        {/* Transliteration */}
        <section className="border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]">
          <p className="text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">Transliteration</p>
          <p className="mt-2 text-base italic leading-relaxed text-[#35463E] sm:text-lg dark:text-[#C4D1CB]">
            {kalma.transliteration}
          </p>
        </section>

        {/* Urdu */}
        <section className="border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]">
          <p className="text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">Urdu Translation</p>
          <p
            dir="rtl"
            className="mt-3 text-right font-urdu text-xl leading-[2.2] text-[#17211D] sm:text-2xl dark:text-[#EAF0EC]"
          >
            {kalma.urdu}
          </p>
        </section>

        {/* English */}
        <section className="border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]">
          <p className="text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">English Translation</p>
          <p className="mt-2 text-base leading-relaxed text-[#24322C] sm:text-lg dark:text-[#D3DDD8]">
            {kalma.english}
          </p>
        </section>

        {/* Significance */}
        <section className="border-t border-[#EDF1EE] pt-6 dark:border-[#222E2A]">
          <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">
            Significance &amp; Meaning · اہمیت
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">
            {kalma.significanceEn}
          </p>
          <p dir="rtl" className="mt-3 text-right font-urdu text-lg leading-[2.1] text-[#24322C] dark:text-[#D3DDD8]">
            {kalma.significanceUr}
          </p>
        </section>
      </article>

      {/* Prev / Next Navigation */}
      <nav aria-label="Kalma navigation" className="mt-8 flex items-center justify-between gap-2 border-t border-[#E0E6E2] pt-6 sm:gap-4 dark:border-[#273430]">
        {prevKalma ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'kalma-detail', id: prevKalma.id })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[42%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-left text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">Kalma {prevKalma.id}</span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => navigate({ page: 'kalmas' })}
          className="shrink-0 whitespace-nowrap text-xs font-medium text-[#52625B] hover:text-[#1D6A5F] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#55A99B]"
        >
          All 6
        </button>

        {nextKalma ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'kalma-detail', id: nextKalma.id })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[42%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-right text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            <span className="truncate">Kalma {nextKalma.id}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
};
