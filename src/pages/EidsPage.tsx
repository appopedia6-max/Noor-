import React from 'react';
import { ArrowLeft, ArrowRight, Copy, Share2, Square, Volume2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { EIDS_DATA } from '../data/eidsData';

export const EidsIndexPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Eids &amp; Blessed Days</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Festivals, Origins &amp; Sunnah Acts · عیدین اور بابرکت دن
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          Islamic Eids &amp; Blessed Days
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52625B] dark:text-[#9AA9A2]">
          Learn the true meaning of each Eid and sacred day, how it began in Islamic history, what Sunnah acts to perform, what to avoid, and the special Takbeers &amp; Duas.
        </p>
      </header>

      <section className="mt-8 divide-y divide-[#E0E6E2] overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:divide-[#273430] dark:border-[#273430] dark:bg-[#141C19]">
        {EIDS_DATA.map((eid) => (
          <button
            key={eid.slug}
            type="button"
            onClick={() => navigate({ page: 'eid-detail', slug: eid.slug })}
            className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F3F6F4] sm:px-6 cursor-pointer dark:hover:bg-[#192320]"
          >
            <div className="min-w-0 flex-1">
              <p className="text-xs text-[#1D6A5F] dark:text-[#65BBA9]">
                {eid.category} · {eid.dateLabel}
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                {eid.nameEn}
              </h2>
              <p className="mt-0.5 line-clamp-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
                {eid.meaningEn}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span dir="rtl" className="hidden font-urdu text-lg text-[#2D3D36] sm:inline dark:text-[#C8D4CE]">
                {eid.nameUr}
              </span>
              <ArrowRight className="h-4 w-4 text-[#8A9891] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D6A5F] dark:group-hover:text-[#55A99B]" />
            </div>
          </button>
        ))}
      </section>
    </main>
  );
};

interface EidDetailPageProps {
  slug: string;
}

export const EidDetailPage: React.FC<EidDetailPageProps> = ({ slug }) => {
  const { navigate, showToast } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();

  const index = EIDS_DATA.findIndex((e) => e.slug === slug);
  const eid = index >= 0 ? EIDS_DATA[index] : null;
  const prevEid = index > 0 ? EIDS_DATA[index - 1] : null;
  const nextEid = index >= 0 && index < EIDS_DATA.length - 1 ? EIDS_DATA[index + 1] : null;

  if (!eid) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-base text-[#52625B] dark:text-[#9AA9A2]">Occasion not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'eids' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Back to Eids
        </button>
      </main>
    );
  }

  const audioLabel = `eid-${eid.slug}`;
  const speaking = isSpeakingLabel === audioLabel;

  const handleCopy = () => {
    const text = `${eid.nameEn} (${eid.nameUr})\n${eid.dateLabel}\n\nMeaning: ${eid.meaningEn}\n\nHistory: ${eid.howItBeganEn}\n\n— Noor`;
    navigator.clipboard?.writeText(text).then(() => showToast(`${eid.nameEn} guide copied`)).catch(() => {});
  };

  const handleShare = () => {
    const url = `${window.location.origin}/eids/${eid.slug}`;
    if (navigator.share) {
      navigator.share({ title: eid.nameEn, text: eid.meaningEn, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url).then(() => showToast('Link copied')).catch(() => {});
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'eids' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Eids &amp; Blessed Days
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">{eid.nameEn}</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-6 text-center dark:border-[#273430]">
        <p dir="rtl" className="font-arabic text-3xl text-[#1D6A5F] sm:text-4xl dark:text-[#55A99B]">
          {eid.arabicName}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          {eid.nameEn}
        </h1>
        <p className="mt-1.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          {eid.category} · {eid.dateLabel}
        </p>
        <p dir="rtl" className="mt-1 font-urdu text-xl text-[#2D3D36] dark:text-[#C8D4CE]">
          {eid.nameUr}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Copy</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share</span>
          </button>
          <BookmarkButton
            bookmarkKey={`eid:${eid.slug}`}
            type="eid"
            title={eid.nameEn}
            subtitle={eid.dateLabel}
            arabicSnippet={eid.arabicName}
            path={`/eids/${eid.slug}`}
            showLabel
          />
        </div>
      </header>

      <div className="mt-8 space-y-6">
        {/* Meaning */}
        <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">
            Meaning · مطلب
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[#24322C] dark:text-[#D3DDD8]">{eid.meaningEn}</p>
          <p dir="rtl" className="mt-3 text-right font-urdu text-xl leading-[2.15] text-[#17211D] dark:text-[#EAF0EC]">
            {eid.meaningUr}
          </p>
        </section>

        {/* How It Began */}
        <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">
            How It Began · یہ عید/دن کیسے شروع ہوا
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#35463E] sm:text-base dark:text-[#C4D1CB]">
            {eid.howItBeganEn}
          </p>
          <p dir="rtl" className="mt-3 text-right font-urdu text-xl leading-[2.15] text-[#17211D] dark:text-[#EAF0EC]">
            {eid.howItBeganUr}
          </p>
        </section>

        {/* Takbeer / Special Dua */}
        {eid.takbeerOrDua && (
          <section className="rounded-2xl border border-[#1D6A5F]/25 bg-[#F1F7F4] p-6 sm:p-7 dark:border-[#55A99B]/30 dark:bg-[#14221E]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#7AC6B9]">
                {eid.takbeerOrDua.label}
              </h2>
              <button
                type="button"
                onClick={() => speakArabicText(eid.takbeerOrDua!.arabic, audioLabel)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#1D6A5F]/30 bg-[#FFFFFF] px-3 text-xs font-medium text-[#1D6A5F] cursor-pointer dark:border-[#55A99B]/35 dark:bg-[#101816] dark:text-[#7AC6B9]"
              >
                {speaking ? <Square className="h-3 w-3 fill-current" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{speaking ? 'Stop' : 'Listen'}</span>
              </button>
            </div>
            <p dir="rtl" className="mt-4 text-right font-arabic text-3xl leading-[2.25] text-[#17211D] dark:text-[#EAF0EC]">
              {eid.takbeerOrDua.arabic}
            </p>
            <p className="mt-3 text-sm italic text-[#465750] dark:text-[#B4C2BC]">
              {eid.takbeerOrDua.transliteration}
            </p>
            <p dir="rtl" className="mt-3 text-right font-urdu text-lg leading-[2.1] text-[#17211D] dark:text-[#EAF0EC]">
              {eid.takbeerOrDua.urdu}
            </p>
            <p className="mt-2 text-sm text-[#2D3D36] dark:text-[#CFD9D4]">{eid.takbeerOrDua.english}</p>
          </section>
        )}

        {/* What to Do */}
        <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">
            What to Do (Sunnah Acts) · اس دن کیا کرنا چاہیے
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">
            {eid.whatToDoEn.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
          <ul dir="rtl" className="mt-5 space-y-2 border-t border-[#EDF1EE] pt-4 text-right font-urdu text-lg leading-[2.1] text-[#24322C] dark:border-[#222E2A] dark:text-[#D3DDD8]">
            {eid.whatToDoUr.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        {/* What to Avoid */}
        <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <h2 className="text-xs font-semibold text-[#8C5B35] dark:text-[#D4A682]">
            What to Avoid · کن باتوں سے بچیں
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">
            {eid.whatToAvoidEn.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          {eid.greeting && (
            <p className="mt-4 border-t border-[#EDF1EE] pt-4 text-sm italic text-[#1D6A5F] dark:border-[#222E2A] dark:text-[#65BBA9]">
              Greeting: {eid.greeting}
            </p>
          )}
        </section>
      </div>

      {/* Prev / Next */}
      <nav aria-label="Occasion navigation" className="mt-8 flex items-stretch justify-between gap-2 border-t border-[#E0E6E2] pt-6 sm:gap-4 dark:border-[#273430]">
        {prevEid ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'eid-detail', slug: prevEid.slug })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[41%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-left text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="break-words">{prevEid.nameEn}</span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => navigate({ page: 'eids' })}
          className="shrink-0 self-center whitespace-nowrap text-xs font-medium text-[#52625B] hover:text-[#1D6A5F] cursor-pointer dark:text-[#9AA9A2]"
        >
          All Eids
        </button>

        {nextEid ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'eid-detail', slug: nextEid.slug })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[41%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-right text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span className="break-words">{nextEid.nameEn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
};
