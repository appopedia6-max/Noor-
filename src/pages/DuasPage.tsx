import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  RotateCcw,
  Search,
  Square,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { DUA_CATEGORIES, DUAS_DATA } from '../data/duasData';
import { fetchHisnChapters, type HisnChapter } from '../lib/hisnService';

const PROPHETIC_DUA_BOOKS = [
  { collection: 'tirmidhi', section: 48, name: "Jami' at-Tirmidhi", title: 'Chapters on Supplication', urdu: 'کتاب الدعوات', count: '235+' },
  { collection: 'abudawud', section: 8, name: 'Sunan Abi Dawud', title: 'Witr & Qunut Duas', urdu: 'کتاب الوتر والدعا', count: '140+' },
  { collection: 'muslim', section: 48, name: 'Sahih Muslim', title: 'Dhikr, Dua & Istighfar', urdu: 'کتاب الذکر والدعاء', count: '132+' },
  { collection: 'nasai', section: 50, name: "Sunan an-Nasa'i", title: 'Seeking Refuge (Isti\'adhah)', urdu: 'کتاب الاستعاذہ', count: '112+' },
  { collection: 'bukhari', section: 80, name: 'Sahih al-Bukhari', title: 'Book of Invocations', urdu: 'کتاب الدعوات', count: '108+' },
  { collection: 'ibnmajah', section: 34, name: 'Sunan Ibn Majah', title: 'Book of Supplication', urdu: 'کتاب الدعاء', count: '66+' },
];

export const DuasIndexPage: React.FC = () => {
  const { navigate, counters } = useApp();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [hisnChapters, setHisnChapters] = useState<HisnChapter[]>([]);
  const [hisnLoading, setHisnLoading] = useState(true);
  const [hisnError, setHisnError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchHisnChapters()
      .then((list) => {
        if (!cancelled) {
          setHisnChapters(list);
          setHisnLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setHisnLoading(false);
          setHisnError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredCurated = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DUAS_DATA.filter((d) => {
      if (category !== 'All' && d.category !== category) return false;
      if (!q) return true;
      return (
        d.titleEn.toLowerCase().includes(q) ||
        d.titleUr.includes(q) ||
        d.english.toLowerCase().includes(q) ||
        d.urdu.includes(q) ||
        d.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const filteredHisn = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return hisnChapters;
    return hisnChapters.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.duas.some((d) => d.english.toLowerCase().includes(q) || d.arabic.includes(q))
    );
  }, [hisnChapters, query]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="border-b border-[#E0E6E2] pb-7 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          1,000+ Authentic Prophetic &amp; Quranic Supplications
        </p>
        <div className="mt-1.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              Duas &amp; Supplications
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              Includes Duas for Noor of the face &amp; heart, mirror beauty &amp; character, protection from evil eye, healing, complete <em>Hisn al-Muslim</em> (267 duas), and all 6 canonical Books of Supplications (790+ prophetic narrations in Arabic, Urdu &amp; English).
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'durood' })}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span>Durood List</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search face, noor, sleep, travel, Urdu..."
              className="h-10 w-full rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-9 text-xs text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            />
          </div>
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
            {DUA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                    : 'bg-[#EEF2EF] text-[#52625B] hover:text-[#17211D] dark:bg-[#18211E] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Curated Masnoon Duas Compact List (Incl. Noor & Beauty / Chahre ke Noor ki Dua) */}
      <section className="py-8">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
              Essential Masnoon &amp; Noor Duas
            </h2>
            <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">
              Tap any Dua name to open its full dedicated page with Urdu, English, Arabic, audio, and tasbeeh counter.
            </p>
          </div>
        </div>

        {filteredCurated.length === 0 ? (
          <p className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 text-center text-xs text-[#52625B] dark:border-[#273430] dark:bg-[#141C19] dark:text-[#9AA9A2]">
            No curated Dua matched &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {filteredCurated.map((dua) => {
              const count = counters[`dua:${dua.id}`] ?? 0;
              return (
                <button
                  key={dua.id}
                  type="button"
                  onClick={() => navigate({ page: 'dua-detail', id: dua.id })}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 py-2.5 text-left transition-colors hover:border-[#1D6A5F]/45 hover:bg-[#F9FBF9] cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/45 dark:hover:bg-[#18221E]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-display text-[17px] font-semibold leading-snug text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                      {dua.titleEn}
                    </p>
                    <p className="truncate text-[11px] text-[#52625B] dark:text-[#9AA9A2]">
                      {dua.category} · {dua.source}{count > 0 ? ` · ${count}x` : ''}
                    </p>
                  </div>
                  <span dir="rtl" className="shrink-0 max-w-[120px] truncate font-urdu text-xs text-[#52625B] dark:text-[#9AA9A2]">
                    {dua.titleUr}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Prophetic Books of Supplications (790+ AR/UR/EN Hadiths of Dua) */}
      <section className="border-t border-[#E0E6E2] py-8 dark:border-[#273430]">
        <div className="mb-4">
          <h2 className="font-display text-2xl font-semibold text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
            Books of Prophetic Supplications (790+ Duas)
          </h2>
          <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">
            Complete canonical chapters of Dua in Arabic, Urdu, and English from Sahih al-Bukhari, Muslim, Tirmidhi, Abu Dawud, Nasa&apos;i, and Ibn Majah.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {PROPHETIC_DUA_BOOKS.map((b) => (
            <button
              key={`${b.collection}-${b.section}`}
              type="button"
              onClick={() =>
                navigate({
                  page: 'hadith-section',
                  collection: b.collection,
                  section: b.section,
                })
              }
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 py-3 text-left transition-colors hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/45"
            >
              <div className="min-w-0">
                <p className="truncate font-display text-[17px] font-semibold leading-tight text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                  {b.title}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                  {b.name} · {b.count} Duas
                </p>
              </div>
              <span dir="rtl" className="shrink-0 font-urdu text-xs text-[#1D6A5F] dark:text-[#55A99B]">
                {b.urdu}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Complete Hisn al-Muslim (132 Chapters, 267 Duas) */}
      <section className="border-t border-[#E0E6E2] pt-8 dark:border-[#273430]">
        <div className="mb-4">
          <h2 className="font-display text-2xl font-semibold text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
            Hisn al-Muslim (Fortress of the Muslim)
          </h2>
          <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">
            All 132 authentic daily chapters (267 supplications &amp; adhkar) for every moment of life — waking, prayer, travel, worry, health, and night.
          </p>
        </div>

        {hisnLoading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-xs text-[#52625B] dark:text-[#9AA9A2]">
            <Loader2 className="h-4 w-4 animate-spin text-[#1D6A5F]" />
            <span>Loading Hisn al-Muslim chapters…</span>
          </div>
        ) : hisnError ? (
          <div className="rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-8 text-center text-xs text-[#52625B] dark:border-[#273430] dark:bg-[#141C19] dark:text-[#9AA9A2]">
            <WifiOff className="mx-auto mb-2 h-5 w-5 text-[#9A7D43] dark:text-[#CFAF6E]" />
            Connect to the internet once to cache all 132 chapters of Hisn al-Muslim.
          </div>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHisn.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => navigate({ page: 'dua-hisn', chapterId: ch.id })}
                className="group flex items-center justify-between gap-2.5 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2.5 text-left transition-colors hover:border-[#1D6A5F]/45 cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/45"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F0F4F1] text-[10px] font-semibold text-[#1D6A5F] tabular-nums dark:bg-[#1D2824] dark:text-[#55A99B]">
                    {idx + 1}
                  </span>
                  <span className="truncate text-xs font-medium text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                    {ch.title}
                  </span>
                </div>
                <span className="shrink-0 text-[10px] text-[#6B7B74] tabular-nums dark:text-[#869790]">
                  {ch.duas.length}
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export const HisnChapterPage: React.FC<{ chapterId: number }> = ({ chapterId }) => {
  const { navigate, counters, incrementCounter, resetCounter } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();
  const [chapters, setChapters] = useState<HisnChapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchHisnChapters()
      .then((list) => {
        if (!cancelled) {
          setChapters(list);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoading(false);
          setError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const idx = chapters.findIndex((c) => c.id === chapterId);
  const chapter = idx >= 0 ? chapters[idx] : null;
  const prev = idx > 0 ? chapters[idx - 1] : null;
  const next = idx >= 0 && idx < chapters.length - 1 ? chapters[idx + 1] : null;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span>/</span>
        <button type="button" onClick={() => navigate({ page: 'duas' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Duas</button>
        <span>/</span>
        <span className="truncate text-[#17211D] dark:text-[#EAF0EC]">{chapter?.title ?? 'Hisn al-Muslim'}</span>
      </nav>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-20 text-sm text-[#52625B] dark:text-[#9AA9A2]">
          <Loader2 className="h-5 w-5 animate-spin text-[#1D6A5F]" />
          <span>Loading chapter…</span>
        </div>
      ) : error || !chapter ? (
        <div className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-10 text-center text-sm text-[#52625B] dark:border-[#273430] dark:bg-[#141C19] dark:text-[#9AA9A2]">
          Chapter not available offline right now.
        </div>
      ) : (
        <>
          <header className="mb-6 border-b border-[#E0E6E2] pb-5 dark:border-[#273430]">
            <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
              Hisn al-Muslim · Fortress of the Muslim
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
              {chapter.title}
            </h1>
            <p className="mt-1 text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
              {chapter.duas.length} authentic {chapter.duas.length === 1 ? 'supplication' : 'supplications'}
            </p>
          </header>

          <div className="space-y-5">
            {chapter.duas.map((d, i) => {
              const key = `hisn:${chapter.id}:${d.id}`;
              const count = counters[key] ?? 0;
              const speaking = isSpeakingLabel === key;
              return (
                <article
                  key={d.id}
                  className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 sm:p-7 dark:border-[#273430] dark:bg-[#141C19]"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#EDF1EE] pb-3 dark:border-[#222E2A]">
                    <span className="text-xs font-semibold text-[#1D6A5F] tabular-nums dark:text-[#55A99B]">
                      Dua {i + 1} · Repeat {d.repeat}x
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakArabicText(d.arabic, key)}
                        aria-label="Listen"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
                      >
                        {speaking ? <Square className="h-3.5 w-3.5 text-[#1D6A5F]" /> : <Volume2 className="h-3.5 w-3.5" />}
                      </button>
                      <BookmarkButton
                        bookmarkKey={key}
                        type="dua"
                        title={`${chapter.title} (#${i + 1})`}
                        subtitle={d.english.slice(0, 90)}
                        arabicSnippet={d.arabic.slice(0, 55)}
                        path={`/duas/hisn/${chapter.id}`}
                      />
                    </div>
                  </div>

                  <p dir="rtl" className="mt-5 text-right font-arabic text-2xl leading-[2.25] text-[#17211D] sm:text-[27px] dark:text-[#EAF0EC]">
                    {d.arabic}
                  </p>
                  {d.transliteration && (
                    <p className="mt-3 text-xs italic leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                      {d.transliteration}
                    </p>
                  )}
                  {d.english && (
                    <p className="mt-3 border-t border-[#EDF1EE] pt-3 text-sm leading-relaxed text-[#24322C] dark:border-[#222E2A] dark:text-[#CFD9D4]">
                      {d.english}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => incrementCounter(key)}
                      className="min-h-[36px] rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white tabular-nums cursor-pointer dark:bg-[#2A7F72]"
                    >
                      Count: {count} / {d.repeat}
                    </button>
                    {count > 0 && (
                      <button
                        type="button"
                        onClick={() => resetCounter(key)}
                        aria-label="Reset counter"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            {prev ? (
              <button
                type="button"
                onClick={() => navigate({ page: 'dua-hisn', chapterId: prev.id })}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="max-w-[160px] truncate">{prev.title}</span>
              </button>
            ) : <span />}
            {next ? (
              <button
                type="button"
                onClick={() => navigate({ page: 'dua-hisn', chapterId: next.id })}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
              >
                <span className="max-w-[160px] truncate">{next.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            ) : <span />}
          </div>
        </>
      )}
    </main>
  );
};

export const DuaDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const { navigate, counters, incrementCounter, resetCounter } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();
  const idx = DUAS_DATA.findIndex((d) => d.id === id);
  const dua = idx >= 0 ? DUAS_DATA[idx] : null;
  const prev = idx > 0 ? DUAS_DATA[idx - 1] : null;
  const next = idx >= 0 && idx < DUAS_DATA.length - 1 ? DUAS_DATA[idx + 1] : null;

  if (!dua) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">Dua not found.</p>
      </main>
    );
  }

  const count = counters[`dua:${dua.id}`] ?? 0;
  const speaking = isSpeakingLabel === `dua:${dua.id}`;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Home</button>
        <span>/</span>
        <button type="button" onClick={() => navigate({ page: 'duas' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">Duas</button>
        <span>/</span>
        <span className="truncate text-[#17211D] dark:text-[#EAF0EC]">{dua.titleEn}</span>
      </nav>

      <article className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          {dua.category} · {dua.source}
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
          {dua.titleEn}
        </h1>
        <p dir="rtl" className="mt-1.5 text-right font-urdu text-2xl text-[#52625B] dark:text-[#9AA9A2]">
          {dua.titleUr}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#EDF1EE] py-4 dark:border-[#222E2A]">
          <button
            type="button"
            onClick={() => speakArabicText(dua.arabic, `dua:${dua.id}`)}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
          >
            {speaking ? <Square className="h-3.5 w-3.5 text-[#1D6A5F]" /> : <Volume2 className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />}
            <span>{speaking ? 'Stop Audio' : 'Listen (Arabic)'}</span>
          </button>
          <BookmarkButton
            bookmarkKey={`dua:${dua.id}`}
            type="dua"
            title={dua.titleEn}
            subtitle={dua.source}
            arabicSnippet={dua.arabic.slice(0, 55)}
            path={`/duas/${dua.id}`}
            showLabel
            showNoteAction
          />
        </div>

        <p dir="rtl" className="py-9 text-right font-arabic text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[2.3] text-[#17211D] dark:text-[#EAF0EC]">
          {dua.arabic}
        </p>

        <p className="border-t border-[#EDF1EE] pt-5 text-sm italic leading-relaxed text-[#52625B] dark:border-[#222E2A] dark:text-[#9AA9A2]">
          {dua.transliteration}
        </p>

        <div className="mt-6 border-t border-[#EDF1EE] pt-5 dark:border-[#222E2A]">
          <p className="text-base leading-relaxed text-[#17211D] dark:text-[#EAF0EC]">{dua.english}</p>
          <p dir="rtl" className="mt-5 text-right font-urdu text-xl text-[#17211D] dark:text-[#EAF0EC]">{dua.urdu}</p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl bg-[#F3F6F4] p-5 sm:flex-row dark:bg-[#192320]">
          <p className="text-xs text-[#52625B] dark:text-[#9AA9A2]">{dua.whenToRead}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => incrementCounter(`dua:${dua.id}`)}
              className="min-h-[44px] rounded-xl bg-[#1D6A5F] px-6 text-sm font-semibold text-white tabular-nums active:scale-[0.98] transition-transform cursor-pointer dark:bg-[#2A7F72]"
            >
              Tap to Count: {count} / {dua.repetitions}
            </button>
            <button
              type="button"
              onClick={() => resetCounter(`dua:${dua.id}`)}
              aria-label="Reset counter"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] text-[#52625B] cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:text-[#9AA9A2]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>

      <div className="mt-8 flex items-center justify-between gap-4">
        {prev ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'dua-detail', id: prev.id })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="max-w-[160px] truncate">{prev.titleEn}</span>
          </button>
        ) : <span />}
        {next ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'dua-detail', id: next.id })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
          >
            <span className="max-w-[160px] truncate">{next.titleEn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : <span />}
      </div>
    </main>
  );
};
