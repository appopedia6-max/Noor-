import React from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Square, Volume2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { DUROOD_DATA } from '../data/duroodData';

export const DuroodIndexPage: React.FC = () => {
  const { navigate, counters } = useApp();

  const totalCount = DUROOD_DATA.reduce((sum, d) => sum + (counters[`durood:${d.id}`] ?? 0), 0);

  return (
    <main className="mx-auto w-full max-w-4xl overflow-x-clip px-4 py-10 sm:px-6">
      <header className="border-b border-[#E0E6E2] pb-7 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Salawat &amp; Greetings Upon the Prophet ﷺ
        </p>
        <div className="mt-1.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              Durood Shareef
            </h1>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              Select any Durood name below to open its dedicated page with Arabic text, transliteration, Urdu &amp; English translations, virtue, audio, and tasbeeh counter.
            </p>
          </div>
          <div className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-4 py-2 text-center shrink-0 dark:border-[#273430] dark:bg-[#141C19]">
            <p className="text-[11px] text-[#52625B] dark:text-[#9AA9A2]">Total Count</p>
            <p className="font-display text-2xl font-semibold leading-tight text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
              {totalCount}
            </p>
          </div>
        </div>
      </header>

      {/* Clean Durood Name List */}
      <div className="mt-6 divide-y divide-[#E0E6E2] rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] overflow-hidden dark:divide-[#24302C] dark:border-[#273430] dark:bg-[#141C19]">
        {DUROOD_DATA.map((item, idx) => {
          const count = counters[`durood:${item.id}`] ?? 0;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate({ page: 'durood-detail', id: item.id })}
              className="group flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[#F5F8F6] sm:px-5 cursor-pointer dark:hover:bg-[#19231F]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F0F4F1] text-[11px] font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="break-words font-display text-lg font-semibold leading-snug text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                    {item.titleEn}
                  </p>
                  <p className="mt-0.5 break-words text-[11px] leading-snug text-[#52625B] dark:text-[#9AA9A2]">
                    {item.source}{count > 0 ? ` · Read ${count}x` : ` · Target ${item.recommendedCount}`}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span dir="rtl" className="hidden font-urdu text-sm text-[#52625B] sm:inline dark:text-[#9AA9A2]">
                  {item.titleUr}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#8B9992] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D6A5F] dark:group-hover:text-[#55A99B]" />
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
};

export const DuroodDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const { navigate, counters, incrementCounter, resetCounter } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();
  const idx = DUROOD_DATA.findIndex((d) => d.id === id);
  const item = idx >= 0 ? DUROOD_DATA[idx] : null;
  const prev = idx > 0 ? DUROOD_DATA[idx - 1] : null;
  const next = idx >= 0 && idx < DUROOD_DATA.length - 1 ? DUROOD_DATA[idx + 1] : null;

  if (!item) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Durood not found.</p>
      </main>
    );
  }

  const count = counters[`durood:${item.id}`] ?? 0;
  const speaking = isSpeakingLabel === `durood:${item.id}`;

  return (
    <main className="mx-auto w-full max-w-4xl overflow-x-clip px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span>/</span>
        <button type="button" onClick={() => navigate({ page: 'durood' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Durood</button>
        <span>/</span>
        <span className="break-words text-[#17211D] dark:text-[#EAF0EC]">{item.titleEn}</span>
      </nav>

      <article className="overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
        <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">{item.source}</p>
        <h1 className="mt-2 break-words font-display text-3xl font-semibold text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
          {item.titleEn}
        </h1>
        <p className="mt-1 break-words text-right font-urdu text-2xl text-[#52625B] dark:text-[#9AA9A2]">
          {item.titleUr}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#EDF1EE] py-4 dark:border-[#222E2A]">
          <button
            type="button"
            onClick={() => speakArabicText(item.arabic, `durood:${item.id}`)}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
          >
            {speaking ? <Square className="h-3.5 w-3.5 text-[#1D6A5F]" /> : <Volume2 className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />}
            <span>{speaking ? 'Stop Audio' : 'Listen (Arabic)'}</span>
          </button>
          <BookmarkButton
            bookmarkKey={`durood:${item.id}`}
            type="durood"
            title={item.titleEn}
            subtitle={item.source}
            arabicSnippet={item.arabic.slice(0, 55)}
            path={`/durood/${item.id}`}
            showLabel
            showNoteAction
          />
        </div>

        <p dir="rtl" className="break-words py-8 text-right font-arabic text-[clamp(1.6rem,5.5vw,2.45rem)] leading-[2.3] text-[#17211D] dark:text-[#EAF0EC]">
          {item.arabic}
        </p>

        <p className="border-t border-[#EDF1EE] pt-5 text-sm italic leading-relaxed text-[#52625B] dark:border-[#222E2A] dark:text-[#9AA9A2]">
          {item.transliteration}
        </p>

        <div className="mt-6 border-t border-[#EDF1EE] pt-5 dark:border-[#222E2A]">
          <p className="text-base leading-relaxed text-[#17211D] dark:text-[#EAF0EC]">{item.english}</p>
          <p className="mt-5 text-right font-urdu text-xl text-[#17211D] dark:text-[#EAF0EC]">{item.urdu}</p>
        </div>

        <div className="mt-8 rounded-xl bg-[#F3F6F4] p-5 dark:bg-[#192320]">
          <p className="text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">Virtue &amp; Significance</p>
          <p className="mt-2 text-sm leading-relaxed text-[#2D3B35] dark:text-[#CFD9D4]">{item.virtueEn}</p>
          <p className="mt-3 text-right font-urdu text-base text-[#2D3B35] dark:text-[#CFD9D4]">{item.virtueUr}</p>
        </div>

        {/* Dedicated large tactile counter */}
        <div className="mt-8 flex flex-col items-center gap-3 border-t border-[#EDF1EE] pt-8 dark:border-[#222E2A]">
          <p className="font-display text-5xl font-semibold text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
            {count}
          </p>
          <p className="text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
            Daily target: {item.recommendedCount} recitations
          </p>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => incrementCounter(`durood:${item.id}`)}
              className="min-h-[48px] rounded-xl bg-[#1D6A5F] px-8 text-sm font-semibold text-white hover:bg-[#155249] active:scale-[0.98] transition-transform cursor-pointer dark:bg-[#2A7F72]"
            >
              Tap to Recite (+1)
            </button>
            <button
              type="button"
              onClick={() => resetCounter(`durood:${item.id}`)}
              aria-label="Reset counter"
              className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-xl border border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>

      <div className="mt-8 flex items-stretch justify-between gap-2.5 sm:gap-3">
        {prev ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'durood-detail', id: prev.id })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-left text-xs font-medium leading-snug text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="break-words">{prev.titleEn}</span>
          </button>
        ) : <span />}
        {next ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'durood-detail', id: next.id })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-2 rounded-lg bg-[#1D6A5F] px-3 py-2 text-right text-xs font-medium leading-snug text-white cursor-pointer dark:bg-[#2A7F72]"
          >
            <span className="break-words">{next.titleEn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : <span />}
      </div>
    </main>
  );
};
