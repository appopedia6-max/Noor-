import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookmarkCheck, BookOpen, Flag, Pause, Play, Square, Volume2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { BUNDLED_SURAHS } from '../data/bundledQuran';
import {
  ARABIC_ALPHABET,
  HARAKAAT_EXAMPLES,
  LEARN_LESSONS,
  SHADDAH_MADD_GROUPS,
  TAJWEED_RULES,
  TANWEEN_SUKOON_GROUPS,
  type ArabicLetter,
  type SoundExample,
} from '../data/learnQuranData';

// Speak full classical Arabic letter names instead of raw single letters, which browser TTS often mispronounces.
const ARABIC_LETTER_SPEECH_MAP: Record<string, string> = {
  'ا': 'أَلِف',
  'ب': 'بَاء',
  'ت': 'تَاء',
  'ث': 'ثَاء',
  'ج': 'جِيم',
  'ح': 'حَاء',
  'خ': 'خَاء',
  'د': 'دَال',
  'ذ': 'ذَال',
  'ر': 'رَاء',
  'ز': 'زَاي',
  'س': 'سِين',
  'ش': 'شِين',
  'ص': 'صَاد',
  'ض': 'ضَاد',
  'ط': 'طَاء',
  'ظ': 'ظَاء',
  'ع': 'عَيْن',
  'غ': 'غَيْن',
  'ف': 'فَاء',
  'ق': 'قَاف',
  'ك': 'كَاف',
  'ل': 'لَام',
  'م': 'مِيم',
  'ن': 'نُون',
  'و': 'وَاو',
  'ه': 'هَاء',
  'ء': 'هَمْزَة',
  'ي': 'يَاء',
};

const SOUND_EXAMPLE_SPEECH_MAP: Record<string, string> = {
  'بَ': 'بَاء فَتْحَة بَ',
  'تَ': 'تَاء فَتْحَة تَ',
  'بِ': 'بَاء كَسْرَة بِ',
  'تِ': 'تَاء كَسْرَة تِ',
  'بُ': 'بَاء ضَمَّة بُ',
  'تُ': 'تَاء ضَمَّة تُ',
  'بً': 'بَنْ',
  'بٍ': 'بِنْ',
  'بٌ': 'بُنْ',
  'أَبْ': 'أَبْ',
  'مَا': 'مَا',
  'فِي': 'فِي',
  'نُو': 'نُو',
};

function getSpeakableQaidaLetter(letter: string, fallbackName: string): string {
  return ARABIC_LETTER_SPEECH_MAP[letter] || fallbackName;
}

function getSpeakableExample(arabic: string): string {
  return SOUND_EXAMPLE_SPEECH_MAP[arabic] || arabic;
}

export const LearnQuranIndexPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Learn Quran</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Complete Qaida, Audio A–Z &amp; Surah Reading Structure · قرآن سیکھنے کا مکمل طریقہ
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          Learn Quran (A to Z)
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52625B] dark:text-[#9AA9A2]">
          Start from the first Arabic letter (Alif to Ya) with tap-to-hear pronunciation, master vowels and Tajweed rules, and follow the proper structure for reciting any Surah.
        </p>
      </header>

      {/* Highlighted Full Surah Reader Shortcut */}
      <section className="mt-8">
        <button
          type="button"
          onClick={() => navigate({ page: 'learn-lesson', slug: 'surah-structure' })}
          className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-[#1D6A5F]/25 bg-[#F1F7F4] p-5 text-left transition-colors hover:bg-[#E7F2ED] sm:p-6 cursor-pointer dark:border-[#55A99B]/30 dark:bg-[#14221E] dark:hover:bg-[#192B26]"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1D6A5F] text-white dark:bg-[#2A7F72]">
              <BookOpen className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#7AC6B9]">
                Read Complete Surahs · Audio &amp; Reading Mark (نشان)
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
                Read Full Surahs &amp; Mark Your Spot
              </h2>
              <p dir="rtl" className="mt-0.5 font-urdu text-base text-[#35463E] sm:text-lg dark:text-[#C5D2CC]">
                مکمل سورتیں پڑھیں، آڈیو سنیں اور جہاں روکیں وہاں نشان لگائیں
              </p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-[#1D6A5F] transition-transform group-hover:translate-x-0.5 dark:text-[#7AC6B9]" />
        </button>
      </section>

      {/* All 6 Lessons */}
      <section aria-label="Lessons list" className="mt-8">
        <h2 className="mb-3 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
          Step-by-Step Lessons
        </h2>
        <div className="divide-y divide-[#E0E6E2] overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:divide-[#273430] dark:border-[#273430] dark:bg-[#141C19]">
          {LEARN_LESSONS.map((lesson) => (
            <button
              key={lesson.slug}
              type="button"
              onClick={() => navigate({ page: 'learn-lesson', slug: lesson.slug })}
              className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F3F6F4] sm:px-6 cursor-pointer dark:hover:bg-[#192320]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F4F1] font-display text-xl font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                  {lesson.order}
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                    {lesson.titleEn}
                  </h3>
                  <p className="mt-0.5 break-words text-xs leading-snug text-[#52625B] dark:text-[#9AA9A2]">
                    {lesson.subtitleEn}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span dir="rtl" className="hidden font-urdu text-base text-[#2D3D36] sm:inline dark:text-[#C8D4CE]">
                  {lesson.titleUr}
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

const ExampleGroupSection: React.FC<{
  groups: { title: string; urdu: string; descEn: string; descUr: string; examples: SoundExample[] }[];
  prefix: string;
}> = ({ groups, prefix }) => {
  const { speakArabicText, isSpeakingLabel } = useAudio();

  return (
    <div className="space-y-6">
      {groups.map((g, gi) => (
        <section
          key={g.title}
          className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              {g.title}
            </h2>
            <span dir="rtl" className="font-urdu text-xl text-[#2D3D36] dark:text-[#C8D4CE]">
              {g.urdu}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">{g.descEn}</p>
          <p dir="rtl" className="mt-1.5 text-right font-urdu text-lg leading-[2] text-[#24322C] dark:text-[#D3DDD8]">
            {g.descUr}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {g.examples.map((ex, ei) => {
              const label = `${prefix}-${gi}-${ei}`;
              const active = isSpeakingLabel === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => speakArabicText(getSpeakableExample(ex.arabic), label, { rate: 0.66 })}
                  className={`flex flex-col items-center rounded-xl border p-4 text-center transition-colors cursor-pointer ${
                    active
                      ? 'border-[#1D6A5F] bg-[#1D6A5F]/10 dark:border-[#55A99B] dark:bg-[#55A99B]/15'
                      : 'border-[#E0E6E2] bg-[#F8FAF8] hover:bg-[#EEF4F0] dark:border-[#273430] dark:bg-[#101816] dark:hover:bg-[#182420]'
                  }`}
                >
                  <span dir="rtl" className="font-arabic text-3xl text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
                    {ex.arabic}
                  </span>
                  <span className="mt-2 text-xs font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">
                    {ex.translit}
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#52625B] dark:text-[#9AA9A2]">
                    {ex.note}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#52625B] dark:text-[#9AA9A2]">
                    {active ? <Square className="h-2.5 w-2.5 fill-current text-[#1D6A5F]" /> : <Volume2 className="h-3 w-3" />}
                    <span>{active ? 'Playing' : 'Listen'}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

interface LearnLessonPageProps {
  slug: string;
}

export const LearnLessonPage: React.FC<LearnLessonPageProps> = ({ slug }) => {
  const { navigate, surahMarkers, setSurahMarker, showToast } = useApp();
  const { speakArabicText, isSpeakingLabel, playAyah, track, isPlaying } = useAudio();
  const [selectedLetter, setSelectedLetter] = useState<ArabicLetter>(ARABIC_ALPHABET[0]);

  const index = LEARN_LESSONS.findIndex((l) => l.slug === slug);
  const lesson = index >= 0 ? LEARN_LESSONS[index] : null;
  const prevLesson = index > 0 ? LEARN_LESSONS[index - 1] : null;
  const nextLesson = index >= 0 && index < LEARN_LESSONS.length - 1 ? LEARN_LESSONS[index + 1] : null;

  if (!lesson) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-base text-[#52625B] dark:text-[#9AA9A2]">Lesson not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'learn-quran' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Back to Learn Quran
        </button>
      </main>
    );
  }

  const handleSelectLetter = (letter: ArabicLetter) => {
    setSelectedLetter(letter);
    speakArabicText(getSpeakableQaidaLetter(letter.letter, letter.nameEn), `letter-${letter.order}`, { rate: 0.66 });
  };

  const renderBody = () => {
    if (lesson.slug === 'alphabet') {
      const selAudioLabel = `letter-${selectedLetter.order}`;
      const selSpeaking = isSpeakingLabel === selAudioLabel;
      return (
        <div className="space-y-6">
          {/* Active Letter Inspector */}
          <section className="rounded-2xl border border-[#1D6A5F]/25 bg-[#F1F7F4] p-6 dark:border-[#55A99B]/30 dark:bg-[#14221E]">
            <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
              <div className="flex items-center gap-5">
                <span
                  dir="rtl"
                  className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#1D6A5F]/20 bg-[#FFFFFF] font-arabic text-6xl text-[#17211D] dark:border-[#55A99B]/25 dark:bg-[#0F1715] dark:text-[#EAF0EC]"
                >
                  {selectedLetter.letter}
                </span>
                <div>
                  <p className="text-xs font-medium text-[#1D6A5F] tabular-nums dark:text-[#7AC6B9]">
                    Letter {selectedLetter.order} of 29 · Sound: {selectedLetter.soundHint}
                  </p>
                  <h2 className="mt-0.5 font-display text-3xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    {selectedLetter.nameEn}{' '}
                    <span dir="rtl" className="font-urdu text-2xl text-[#2D3D36] dark:text-[#C8D4CE]">
                      ({selectedLetter.nameUr})
                    </span>
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#35463E] sm:text-sm dark:text-[#C4D1CB]">
                    <strong>Makhraj:</strong> {selectedLetter.makhrajEn}
                  </p>
                  <p dir="rtl" className="mt-1 text-right font-urdu text-base text-[#24322C] sm:text-left dark:text-[#D3DDD8]">
                    {selectedLetter.makhrajUr}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  speakArabicText(
                    getSpeakableQaidaLetter(selectedLetter.letter, selectedLetter.nameEn),
                    selAudioLabel,
                    { rate: 0.66 }
                  )
                }
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#1D6A5F] px-5 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
              >
                {selSpeaking ? <Square className="h-3.5 w-3.5 fill-current" /> : <Volume2 className="h-4 w-4" />}
                <span>{selSpeaking ? 'Playing' : 'Hear Letter'}</span>
              </button>
            </div>

            {/* 4 Joined Shapes */}
            <div className="mt-6 grid grid-cols-4 gap-2.5 border-t border-[#1D6A5F]/15 pt-5 text-center dark:border-[#55A99B]/20">
              {([
                ['Isolated', selectedLetter.forms.isolated],
                ['Initial', selectedLetter.forms.initial],
                ['Medial', selectedLetter.forms.medial],
                ['Final', selectedLetter.forms.final],
              ] as const).map(([label, glyph]) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] py-3 dark:border-[#273430] dark:bg-[#101816]"
                >
                  <p dir="rtl" className="font-arabic text-3xl text-[#17211D] dark:text-[#EAF0EC]">
                    {glyph}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#52625B] dark:text-[#9AA9A2]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 29-Letter Tap-to-Hear Grid (RTL Order: Alif on right on larger screens or logical order) */}
          <section className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-6 dark:border-[#273430] dark:bg-[#141C19]">
            <p className="mb-4 text-xs text-[#52625B] dark:text-[#9AA9A2]">
              Tap any letter below to hear its pronunciation and inspect its Makhraj and joined forms.
            </p>
            <div dir="rtl" className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 md:grid-cols-8">
              {ARABIC_ALPHABET.map((item) => {
                const isSelected = selectedLetter.order === item.order;
                return (
                  <button
                    key={item.order}
                    type="button"
                    onClick={() => handleSelectLetter(item)}
                    className={`flex flex-col items-center rounded-xl border px-2 py-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white dark:border-[#55A99B] dark:bg-[#2A7F72]'
                        : 'border-[#E0E6E2] bg-[#F8FAF8] text-[#17211D] hover:bg-[#EEF4F0] dark:border-[#273430] dark:bg-[#101816] dark:text-[#EAF0EC] dark:hover:bg-[#182420]'
                    }`}
                  >
                    <span className="font-arabic text-3xl leading-none">{item.letter}</span>
                    <span
                      dir="ltr"
                      className={`mt-1.5 text-[11px] font-medium ${
                        isSelected ? 'text-white/90' : 'text-[#52625B] dark:text-[#9AA9A2]'
                      }`}
                    >
                      {item.nameEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      );
    }

    if (lesson.slug === 'harakaat') {
      return <ExampleGroupSection groups={HARAKAAT_EXAMPLES} prefix="harakaat" />;
    }

    if (lesson.slug === 'tanween-sukoon') {
      return <ExampleGroupSection groups={TANWEEN_SUKOON_GROUPS} prefix="tanween" />;
    }

    if (lesson.slug === 'shaddah-madd') {
      return <ExampleGroupSection groups={SHADDAH_MADD_GROUPS} prefix="shaddah" />;
    }

    if (lesson.slug === 'tajweed') {
      return (
        <div className="space-y-4">
          {TAJWEED_RULES.map((rule, i) => {
            const label = `tajweed-${i}`;
            const speaking = isSpeakingLabel === label;
            return (
              <section
                key={rule.title}
                className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-6 dark:border-[#273430] dark:bg-[#141C19]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    {rule.title}
                  </h2>
                  <span dir="rtl" className="font-urdu text-xl text-[#1D6A5F] dark:text-[#65BBA9]">
                    {rule.urdu}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#35463E] dark:text-[#C4D1CB]">
                  {rule.descEn}
                </p>
                <p dir="rtl" className="mt-1.5 text-right font-urdu text-lg leading-[2] text-[#24322C] dark:text-[#D3DDD8]">
                  {rule.descUr}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F5F8F6] px-4 py-3 dark:bg-[#101816]">
                  <div>
                    <p dir="rtl" className="font-arabic text-2xl text-[#17211D] dark:text-[#EAF0EC]">
                      {rule.example.arabic}
                    </p>
                    <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">
                      {rule.example.translit} · {rule.example.note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakArabicText(rule.example.arabic, label, { rate: 0.68 })}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#1D6A5F] hover:bg-[#EEF4F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#65BBA9]"
                  >
                    {speaking ? <Square className="h-3 w-3 fill-current" /> : <Volume2 className="h-3.5 w-3.5" />}
                    <span>{speaking ? 'Stop' : 'Listen'}</span>
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      );
    }

    // Full readable Surahs with one-tap reading marker (Nishan)
    const fullSurahIds = [1, 103, 108, 112, 113, 114];
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1D6A5F]/25 bg-[#F1F7F4] p-5 dark:border-[#55A99B]/30 dark:bg-[#14221E]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Read Complete Surahs &amp; Save Your Spot (نشان)
            </h2>
            <p className="mt-1 text-xs text-[#35463E] dark:text-[#C4D1CB]">
              Recite complete Surahs right here. Whenever you stop, tap <strong>Mark Here</strong> on any Ayat to save your exact spot!
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'quran' })}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
          >
            <span>Open All 114 Surahs</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {fullSurahIds.map((sid) => {
          const surah = BUNDLED_SURAHS[sid];
          if (!surah) return null;
          const isThisPlaying = isPlaying && track?.surahId === sid;
          const markedAyah = surahMarkers[sid] ?? null;

          return (
            <section
              key={sid}
              className="overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:border-[#273430] dark:bg-[#141C19]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EE] bg-[#F8FAF8] px-5 py-4 dark:border-[#222E2A] dark:bg-[#101816]">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    Surah {surah.meta.englishName} ({surah.meta.number})
                  </h3>
                  <p className="text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                    {surah.meta.englishNameTranslation} · {surah.meta.numberOfAyahs} verses
                    {markedAyah ? ` · Marked at Ayat ${markedAyah}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => playAyah(sid, 1, true, 'arabic')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
                  >
                    {isThisPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isThisPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'surah', surahId: sid })}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
                  >
                    <span>Full Page</span>
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#EDF1EE] px-5 dark:divide-[#222E2A]">
                {surah.ayahs.map((ayah) => {
                  const isMarked = markedAyah === ayah.numberInSurah;
                  return (
                    <div
                      key={ayah.numberInSurah}
                      className={`py-5 ${
                        isMarked
                          ? '-mx-5 border border-[#9A7D43]/40 bg-[#FBF6EA]/75 px-5 dark:border-[#D4B36A]/35 dark:bg-[#231F16]/80'
                          : ''
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1D6A5F] tabular-nums dark:text-[#65BBA9]">
                          {sid}:{ayah.numberInSurah}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSurahMarker(sid, ayah.numberInSurah, surah.meta.englishName);
                            showToast(`Nishan saved at ${surah.meta.englishName} Ayat ${ayah.numberInSurah}`);
                          }}
                          className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-medium cursor-pointer ${
                            isMarked
                              ? 'border-[#9A7D43] bg-[#9A7D43] text-white'
                              : 'border-[#E0E6E2] text-[#52625B] hover:border-[#9A7D43]/60 dark:border-[#273430] dark:text-[#9AA9A2]'
                          }`}
                        >
                          {isMarked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Flag className="h-3.5 w-3.5" />}
                          <span>{isMarked ? 'Marked' : 'Mark Here'}</span>
                        </button>
                      </div>
                      <p dir="rtl" className="break-words text-right font-arabic text-3xl leading-[2.2] text-[#17211D] dark:text-[#EAF0EC]">
                        {ayah.arabic}
                      </p>
                      <p dir="rtl" className="mt-2 text-right font-urdu text-base text-[#24322C] dark:text-[#D3DDD8]">
                        {ayah.urdu}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                        {ayah.english}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    );
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'learn-quran' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Learn Quran
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Lesson {lesson.order}</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-6 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
          Lesson {lesson.order} of {LEARN_LESSONS.length}
        </p>
        <div className="mt-1 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              {lesson.titleEn}
            </h1>
            <p dir="rtl" className="mt-1 text-right font-urdu text-xl text-[#2D3D36] sm:text-left dark:text-[#C8D4CE]">
              {lesson.titleUr}
            </p>
          </div>

          <BookmarkButton
            bookmarkKey={`lesson:${lesson.slug}`}
            type="lesson"
            title={lesson.titleEn}
            subtitle={lesson.subtitleEn}
            path={`/learn-quran/${lesson.slug}`}
            showLabel
          />
        </div>
      </header>

      <div className="mt-8">{renderBody()}</div>

      <nav aria-label="Lesson navigation" className="mt-10 flex items-center justify-between gap-2 border-t border-[#E0E6E2] pt-6 dark:border-[#273430]">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'learn-lesson', slug: prevLesson.slug })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[44%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-left text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">{prevLesson.titleEn}</span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => navigate({ page: 'learn-quran' })}
          className="hidden text-xs font-medium text-[#52625B] hover:text-[#1D6A5F] sm:inline cursor-pointer dark:text-[#9AA9A2]"
        >
          All Lessons
        </button>

        {nextLesson ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'learn-lesson', slug: nextLesson.slug })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[44%] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-right text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span className="truncate">{nextLesson.titleEn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
};
