import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Copy, Square, Volume2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { NAMAZ_RECITATIONS, RAKAT_FLOW_GUIDE, type NamazRecitationItem } from '../data/namazRecitationsData';

type GroupFilter = 'All' | NamazRecitationItem['group'];

const GROUPS: GroupFilter[] = ['All', 'Core Recitations', 'Short Surahs', 'Special Prayers', 'After Namaz'];

export const NamazRecitationsPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();
  const [group, setGroup] = useState<GroupFilter>('All');

  const items = group === 'All' ? NAMAZ_RECITATIONS : NAMAZ_RECITATIONS.filter((r) => r.group === group);

  const handleCopy = (item: NamazRecitationItem) => {
    const text = `${item.titleEn} (${item.titleUr})\n\n${item.arabic}\n\n${item.transliteration}\n\n${item.urdu}\n\n${item.english}\n\n— Noor`;
    navigator.clipboard?.writeText(text).then(() => showToast(`${item.titleEn} copied`)).catch(() => {});
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'namaz' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Namaz
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">What Is Recited</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-6 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Every Dua, Surah &amp; Tasbeeh · نماز میں کیا پڑھا جاتا ہے
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          What Is Recited in Namaz
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52625B] dark:text-[#9AA9A2]">
          Every word spoken from Takbeer to Salam — including Thana, Surah Al-Fatihah, Ruku &amp; Sajdah Tasbeeh, At-Tahiyyat, Durood Ibrahim, Dua Masura, Dua al-Qunut, Janazah Dua, and short Surahs with tap-to-hear audio.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <BookmarkButton
            bookmarkKey="namaz:recitations"
            type="namaz"
            title="What Is Recited in Namaz"
            subtitle="Thana, Fatihah, Tasbeeh, Tashahhud, Durood, Qunut & Duas"
            path="/namaz/recitations"
            showLabel
          />
          <button
            type="button"
            onClick={() => navigate({ page: 'namaz-method' })}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span>Step-by-Step Method</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="my-6 flex items-center gap-1.5 overflow-x-auto pb-1">
        {GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              group === g
                ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                : 'bg-[#EEF2EF] text-[#52625B] hover:text-[#17211D] dark:bg-[#18211E] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Recitation Cards */}
      <div className="space-y-5">
        {items.map((item) => {
          const audioLabel = `rec-${item.id}`;
          const speaking = isSpeakingLabel === audioLabel;
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#65BBA9]">
                    {item.group}
                    {item.repetitions ? ` · ${item.repetitions}` : ''}
                  </p>
                  <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    {item.titleEn}
                  </h2>
                  <p dir="rtl" className="text-right font-urdu text-lg text-[#2D3D36] sm:text-left dark:text-[#C8D4CE]">
                    {item.titleUr}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakArabicText(item.arabic, audioLabel)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#1D6A5F] hover:bg-[#F0F4F1] cursor-pointer dark:border-[#273430] dark:text-[#65BBA9] dark:hover:bg-[#1D2824]"
                  >
                    {speaking ? <Square className="h-3 w-3 fill-current" /> : <Volume2 className="h-3.5 w-3.5" />}
                    <span>{speaking ? 'Stop' : 'Listen'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    aria-label={`Copy ${item.titleEn}`}
                    className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p className="mt-3 text-xs text-[#52625B] dark:text-[#9AA9A2]">
                <strong>When to recite:</strong> {item.whenEn}
              </p>

              <p
                dir="rtl"
                className="mt-5 text-right font-arabic text-3xl leading-[2.3] text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]"
              >
                {item.arabic}
              </p>

              <p className="mt-4 text-sm italic leading-relaxed text-[#465750] dark:text-[#B4C2BC]">
                {item.transliteration}
              </p>

              <p dir="rtl" className="mt-4 text-right font-urdu text-xl leading-[2.15] text-[#17211D] dark:text-[#EAF0EC]">
                {item.urdu}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#2D3D36] dark:text-[#CFD9D4]">
                {item.english}
              </p>
            </article>
          );
        })}
      </div>

      {/* 2, 3, and 4 Rakat Complete Order */}
      <section className="mt-12 border-t border-[#E0E6E2] pt-8 dark:border-[#273430]">
        <h2 className="font-display text-3xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
          Order of 2, 3 &amp; 4 Rakat Prayers
        </h2>
        <p className="mt-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
          Quick reminder of what is read in each Rakat.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {RAKAT_FLOW_GUIDE.map((f) => (
            <div
              key={f.titleEn}
              className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 dark:border-[#273430] dark:bg-[#141C19]"
            >
              <h3 className="font-display text-xl font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">
                {f.titleEn}
              </h3>
              <p dir="rtl" className="mt-0.5 text-right font-urdu text-base text-[#2D3D36] dark:text-[#C8D4CE]">
                {f.titleUr}
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">
                {f.steps.map((st, idx) => (
                  <li key={idx}>{st}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 flex items-center justify-between border-t border-[#E0E6E2] pt-6 dark:border-[#273430]">
        <button
          type="button"
          onClick={() => navigate({ page: 'namaz' })}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All Prayers</span>
        </button>
        <button
          type="button"
          onClick={() => navigate({ page: 'namaz-method' })}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
        >
          <span>Step-by-Step Method</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
};
