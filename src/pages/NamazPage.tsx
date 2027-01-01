import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Copy, Share2, Square, Volume2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { NAMAZ_STEPS, PRAYERS_DATA, type PrayerInfo, type PrayerObligation } from '../data/namazData';
import { RAKAT_FLOW_GUIDE } from '../data/namazRecitationsData';

const OBLIGATION_GROUPS: {
  titleEn: string;
  titleUr: string;
  descEn: string;
  filter: (o: PrayerObligation) => boolean;
}[] = [
  {
    titleEn: 'Farz (Obligatory Prayers)',
    titleUr: 'فرض نمازیں',
    descEn: 'The five daily prayers and Jumu\'ah — obligatory for every adult Muslim.',
    filter: (o) => o === 'Farz',
  },
  {
    titleEn: 'Wajib & Communal Prayers',
    titleUr: 'واجب اور فرضِ کفایہ نمازیں',
    descEn: 'Witr, Eid prayers, and the Funeral prayer (Janazah).',
    filter: (o) => o === 'Wajib' || o === 'Farz Kifayah',
  },
  {
    titleEn: 'Sunnah & Nafl (Voluntary Prayers)',
    titleUr: 'سنت اور نفل نمازیں',
    descEn: 'Prayers of peace, gratitude, guidance, repentance, and Ramadan nights.',
    filter: (o) => o === 'Sunnah' || o === 'Nafl',
  },
];

function obligationTextClass(ob: PrayerObligation): string {
  switch (ob) {
    case 'Farz':
      return 'text-[#1D6A5F] dark:text-[#65BBA9] font-semibold';
    case 'Wajib':
    case 'Farz Kifayah':
      return 'text-[#8C6D2E] dark:text-[#CFAF6E] font-semibold';
    default:
      return 'text-[#52625B] dark:text-[#9AA9A2] font-medium';
  }
}

export const NamazIndexPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Namaz</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Prayer Guide &amp; All Prayers · نماز کا مکمل طریقہ اور اقسام
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          Namaz (Salah)
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52625B] dark:text-[#9AA9A2]">
          Learn the complete step-by-step method of praying, see clearly which prayers are Farz, Wajib, Sunnah, or Nafl, and open a dedicated page for what each prayer is for.
        </p>
      </header>

      {/* Step-by-Step Method + What Is Recited Cards */}
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => navigate({ page: 'namaz-method' })}
          className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-[#1D6A5F]/25 bg-[#F1F7F4] p-5 text-left transition-colors hover:bg-[#E7F2ED] cursor-pointer dark:border-[#55A99B]/30 dark:bg-[#14221E] dark:hover:bg-[#192B26]"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1D6A5F] text-white dark:bg-[#2A7F72]">
              <BookOpen className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#7AC6B9]">
                9 Steps · Audio Included
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                Namaz Method
              </h2>
              <p dir="rtl" className="font-urdu text-base text-[#35463E] dark:text-[#C5D2CC]">
                نماز پڑھنے کا مکمل طریقہ
              </p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-[#1D6A5F] transition-transform group-hover:translate-x-0.5 dark:text-[#7AC6B9]" />
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'namaz-recitations' })}
          className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-[#9A7D43]/25 bg-[#FAF6EE] p-5 text-left transition-colors hover:bg-[#F3EDE0] cursor-pointer dark:border-[#CFAF6E]/25 dark:bg-[#1E1B14] dark:hover:bg-[#262219]"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9A7D43] text-white dark:bg-[#B29050]">
              <Volume2 className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#8C6D2E] dark:text-[#CFAF6E]">
                Thana, Fatihah, Qunut &amp; Surahs
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                What Is Recited
              </h2>
              <p dir="rtl" className="font-urdu text-base text-[#35463E] dark:text-[#C5D2CC]">
                نماز میں کیا پڑھا جاتا ہے
              </p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-[#8C6D2E] transition-transform group-hover:translate-x-0.5 dark:text-[#CFAF6E]" />
        </button>
      </section>

      {/* Quick Obligation Guide */}
      <section className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 dark:border-[#273430] dark:bg-[#141C19]">
          <p className="text-xs font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">Farz · فرض</p>
          <p className="mt-1 text-xs leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
            Obligatory prayers every adult Muslim must offer daily (Fajr, Dhuhr, Asr, Maghrib, Isha &amp; Jumu&apos;ah).
          </p>
        </div>
        <div className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 dark:border-[#273430] dark:bg-[#141C19]">
          <p className="text-xs font-semibold text-[#8C6D2E] dark:text-[#CFAF6E]">Wajib · واجب</p>
          <p className="mt-1 text-xs leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
            Strongly required prayers including Witr and both Eid prayers; Janazah is Farz Kifayah for the community.
          </p>
        </div>
        <div className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 dark:border-[#273430] dark:bg-[#141C19]">
          <p className="text-xs font-semibold text-[#3B4C45] dark:text-[#C4D1CB]">Sunnah &amp; Nafl · سنت و نفل</p>
          <p className="mt-1 text-xs leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
            Prophetic and voluntary prayers that bring closeness, guidance, forgiveness, and added reward.
          </p>
        </div>
      </section>

      {/* Categorized Prayers */}
      <div className="mt-10 space-y-10">
        {OBLIGATION_GROUPS.map((group) => {
          const items = PRAYERS_DATA.filter((p) => group.filter(p.obligation));
          return (
            <section key={group.titleEn}>
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
                    {group.titleEn}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#52625B] dark:text-[#9AA9A2]">{group.descEn}</p>
                </div>
                <span dir="rtl" className="font-urdu text-lg text-[#35463E] dark:text-[#C4D1CB]">
                  {group.titleUr}
                </span>
              </div>

              <div className="divide-y divide-[#E0E6E2] overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:divide-[#273430] dark:border-[#273430] dark:bg-[#141C19]">
                {items.map((prayer: PrayerInfo) => (
                  <button
                    key={prayer.slug}
                    type="button"
                    onClick={() => navigate({ page: 'namaz-detail', slug: prayer.slug })}
                    className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F3F6F4] sm:px-6 cursor-pointer dark:hover:bg-[#192320]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="text-base font-semibold text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                          {prayer.nameEn}
                        </h3>
                        <span className={`text-xs ${obligationTextClass(prayer.obligation)}`}>
                          {prayer.obligation}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
                        {prayer.totalSummary} · {prayer.purposeEn}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span dir="rtl" className="hidden font-urdu text-base text-[#2D3D36] sm:inline dark:text-[#C8D4CE]">
                        {prayer.nameUr}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#8A9891] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D6A5F] dark:group-hover:text-[#55A99B]" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
};

export const NamazMethodPage: React.FC = () => {
  const { navigate } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();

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
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Step-by-Step Method</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-6 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Complete Prayer Guide · نماز کا مکمل طریقہ
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          How to Perform Namaz
        </h1>
        <p className="mt-2 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          Follow these 9 calm steps from Wudu and intention through Ruku, Sajdah, Tashahhud, and Salam. Tap Listen on any Arabic recitation to hear its pronunciation.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <BookmarkButton
            bookmarkKey="namaz:method"
            type="namaz"
            title="Step-by-Step Namaz Method"
            subtitle="9 steps from Wudu to Salam with Arabic & Urdu"
            path="/namaz/method"
            showLabel
          />
          <button
            type="button"
            onClick={() => navigate({ page: 'durood-detail', id: 'durood-ibrahim' })}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span>Open Durood Ibrahim</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'surah', surahId: 1 })}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span>Surah Al-Fatihah</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <ol className="mt-8 space-y-5">
        {NAMAZ_STEPS.map((s) => {
          const audioLabel = `namaz-step-${s.step}`;
          const speaking = isSpeakingLabel === audioLabel;
          return (
            <li
              key={s.step}
              className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F4F1] font-display text-xl font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                    {s.step}
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-semibold leading-tight text-[#17211D] dark:text-[#EAF0EC]">
                      {s.titleEn}
                    </h2>
                    <p dir="rtl" className="mt-0.5 text-right font-urdu text-lg text-[#2D3D36] sm:text-left dark:text-[#C8D4CE]">
                      {s.titleUr}
                    </p>
                  </div>
                </div>

                {s.arabic && (
                  <button
                    type="button"
                    onClick={() => speakArabicText(s.arabic!, audioLabel)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#1D6A5F] hover:bg-[#F0F4F1] cursor-pointer dark:border-[#273430] dark:text-[#65BBA9] dark:hover:bg-[#1D2824]"
                  >
                    {speaking ? (
                      <>
                        <Square className="h-3 w-3 fill-current" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Listen</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">
                {s.instructionEn}
              </p>
              <p dir="rtl" className="mt-2 text-right font-urdu text-lg leading-[2.1] text-[#24322C] dark:text-[#D3DDD8]">
                {s.instructionUr}
              </p>

              {s.arabic && (
                <div className="mt-5 rounded-xl bg-[#F5F8F6] p-4 sm:p-5 dark:bg-[#101816]">
                  <p dir="rtl" className="text-right font-arabic text-2xl leading-[2.2] text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
                    {s.arabic}
                  </p>
                  {s.transliteration && (
                    <p className="mt-2.5 text-xs italic leading-relaxed text-[#52625B] sm:text-sm dark:text-[#9AA9A2]">
                      {s.transliteration}
                    </p>
                  )}
                  {s.translationEn && (
                    <p className="mt-2 text-xs leading-relaxed text-[#2D3D36] sm:text-sm dark:text-[#CBD6D1]">
                      {s.translationEn}
                    </p>
                  )}
                  {s.translationUr && (
                    <p dir="rtl" className="mt-2 text-right font-urdu text-base leading-[2] text-[#2D3D36] dark:text-[#CBD6D1]">
                      {s.translationUr}
                    </p>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* 2, 3, and 4 Rakat Complete Order */}
      <section className="mt-10 border-t border-[#E0E6E2] pt-8 dark:border-[#273430]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
            2, 3 &amp; 4 Rakat Complete Flow
          </h2>
          <button
            type="button"
            onClick={() => navigate({ page: 'namaz-recitations' })}
            className="text-xs font-medium text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#65BBA9]"
          >
            Open all recitations →
          </button>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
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
                {f.stepsUr.map((st, idx) => (
                  <li key={idx} dir="rtl" className="text-right font-urdu text-sm leading-[1.95]">
                    {st}
                  </li>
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
          onClick={() => navigate({ page: 'namaz-recitations' })}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
        >
          <span>What Is Recited in Namaz</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
};

interface NamazDetailPageProps {
  slug: string;
}

export const NamazDetailPage: React.FC<NamazDetailPageProps> = ({ slug }) => {
  const { navigate, showToast } = useApp();

  const index = PRAYERS_DATA.findIndex((p) => p.slug === slug);
  const prayer = index >= 0 ? PRAYERS_DATA[index] : null;
  const prevPrayer = index > 0 ? PRAYERS_DATA[index - 1] : null;
  const nextPrayer = index >= 0 && index < PRAYERS_DATA.length - 1 ? PRAYERS_DATA[index + 1] : null;

  if (!prayer) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-base text-[#52625B] dark:text-[#9AA9A2]">Prayer page not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'namaz' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Back to Namaz
        </button>
      </main>
    );
  }

  const handleCopy = () => {
    const rakatLines = prayer.rakats.map((r) => `- ${r.count} ${r.label} (${r.type})`).join('\n');
    const text = `${prayer.nameEn} (${prayer.nameUr}) — ${prayer.obligation}\n\nTime: ${prayer.timeEn}\nPurpose: ${prayer.purposeEn}\n\nRakats:\n${rakatLines}\n\n— Noor`;
    navigator.clipboard?.writeText(text).then(() => showToast(`${prayer.nameEn} guide copied`)).catch(() => {});
  };

  const handleShare = () => {
    const url = `${window.location.origin}/namaz/${prayer.slug}`;
    if (navigator.share) {
      navigator.share({ title: `${prayer.nameEn} — Noor`, text: prayer.purposeEn, url }).catch(() => {});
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
        <button type="button" onClick={() => navigate({ page: 'namaz' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Namaz
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">{prayer.nameEn}</span>
      </nav>

      {/* Header */}
      <header className="border-b border-[#E0E6E2] pb-6 text-center dark:border-[#273430]">
        <p dir="rtl" className="font-arabic text-3xl text-[#1D6A5F] sm:text-4xl dark:text-[#55A99B]">
          {prayer.arabicName}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          {prayer.nameEn}
        </h1>
        <p className="mt-1.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          <span className={obligationTextClass(prayer.obligation)}>{prayer.obligation}</span>
          {' · '}
          {prayer.totalSummary}
        </p>
        <p dir="rtl" className="mt-1 font-urdu text-xl text-[#2D3D36] dark:text-[#C8D4CE]">
          {prayer.nameUr}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => navigate({ page: 'namaz-method' })}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Step-by-Step Method</span>
          </button>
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
            bookmarkKey={`namaz:${prayer.slug}`}
            type="namaz"
            title={`${prayer.nameEn} (${prayer.obligation})`}
            subtitle={prayer.totalSummary}
            arabicSnippet={prayer.arabicName}
            path={`/namaz/${prayer.slug}`}
            showLabel
          />
        </div>
      </header>

      <div className="mt-8 space-y-6">
        {/* Purpose */}
        <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
            What This Prayer Is For · یہ نماز کس لیے ہے
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[#24322C] dark:text-[#D3DDD8]">
            {prayer.purposeEn}
          </p>
          <p dir="rtl" className="mt-3 text-right font-urdu text-xl leading-[2.1] text-[#17211D] dark:text-[#EAF0EC]">
            {prayer.purposeUr}
          </p>
        </section>

        {/* Timing */}
        <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
            When to Pray · نماز کا وقت
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">
            {prayer.timeEn}
          </p>
          <p dir="rtl" className="mt-2 text-right font-urdu text-lg leading-[2.1] text-[#24322C] dark:text-[#D3DDD8]">
            {prayer.timeUr}
          </p>
        </section>

        {/* Rakat Breakdown */}
        <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
            Rakat Breakdown · رکعتوں کی تفصیل
          </h2>
          <div className="mt-4 divide-y divide-[#EDF1EE] dark:divide-[#222E2A]">
            {prayer.rakats.map((r, i) => (
              <div key={i} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]">{r.label}</p>
                  <p className={`text-xs ${obligationTextClass(r.type)}`}>{r.type}</p>
                </div>
                <span className="font-display text-2xl font-semibold text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
                  {r.count}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* How to Perform */}
        <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
            How to Perform · ادائیگی کا طریقہ
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">
            {prayer.howToPerformEn.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
          <ul dir="rtl" className="mt-5 space-y-2 border-t border-[#EDF1EE] pt-4 text-right font-urdu text-lg leading-[2.1] text-[#24322C] dark:border-[#222E2A] dark:text-[#D3DDD8]">
            {prayer.howToPerformUr.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ul>
        </section>

        {/* Virtue */}
        <section className="rounded-2xl border border-[#1D6A5F]/20 bg-[#F3F8F5] p-6 sm:p-7 dark:border-[#55A99B]/25 dark:bg-[#13201C]">
          <h2 className="text-xs font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">
            Virtue &amp; Blessing · فضیلت
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#24322C] dark:text-[#D3DDD8]">
            {prayer.virtueEn}
          </p>
          <p dir="rtl" className="mt-2.5 text-right font-urdu text-lg leading-[2.1] text-[#17211D] dark:text-[#EAF0EC]">
            {prayer.virtueUr}
          </p>
        </section>
      </div>

      {/* Prev / Next */}
      <nav aria-label="Prayer navigation" className="mt-8 flex items-stretch justify-between gap-2 border-t border-[#E0E6E2] pt-6 sm:gap-4 dark:border-[#273430]">
        {prevPrayer ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'namaz-detail', slug: prevPrayer.slug })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[41%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-left text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="break-words">{prevPrayer.nameEn}</span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => navigate({ page: 'namaz' })}
          className="shrink-0 self-center whitespace-nowrap text-xs font-medium text-[#52625B] hover:text-[#1D6A5F] cursor-pointer dark:text-[#9AA9A2]"
        >
          All Prayers
        </button>

        {nextPrayer ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'namaz-detail', slug: nextPrayer.slug })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[41%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-right text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer sm:gap-2 sm:px-4 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span className="break-words">{nextPrayer.nameEn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
};
