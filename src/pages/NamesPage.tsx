import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Copy, Search, Share2, Square, Volume2 } from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { ALL_MUSLIM_NAMES, BOY_NAMES, GIRL_NAMES, TOTAL_NAMES_COUNT } from '../data/muslimNamesData';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const PAGE_SIZE = 60;

export const NamesIndexPage: React.FC = () => {
  const { navigate } = useApp();
  const [gender, setGender] = useState<'all' | 'boy' | 'girl'>('all');
  const [letter, setLetter] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = gender === 'all' ? ALL_MUSLIM_NAMES : gender === 'boy' ? BOY_NAMES : GIRL_NAMES;
    return pool.filter((n) => {
      if (letter !== 'ALL' && n.letter !== letter) return false;
      if (!q) return true;
      return (
        n.nameEn.toLowerCase().includes(q) ||
        n.nameUr.includes(q) ||
        n.arabic.includes(q) ||
        n.meaningEn.toLowerCase().includes(q) ||
        n.meaningUr.includes(q) ||
        n.category.toLowerCase().includes(q)
      );
    });
  }, [gender, letter, query]);

  const displayed = filtered.slice(0, visibleCount);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Muslim Names</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          {TOTAL_NAMES_COUNT}+ Authentic Islamic Names · مسلمانوں کے خوبصورت نام
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          Muslim Boy &amp; Girl Names
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
          {BOY_NAMES.length} Boy names &amp; {GIRL_NAMES.length} Girl names — each with its own dedicated page showing Arabic calligraphy, Urdu script, English spelling, and authentic meanings.
        </p>
      </header>

      {/* Controls */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1.5">
          {([
            ['all', `All (${TOTAL_NAMES_COUNT})`],
            ['boy', `Boys (${BOY_NAMES.length})`],
            ['girl', `Girls (${GIRL_NAMES.length})`],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setGender(id);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gender === id
                  ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                  : 'bg-[#EEF2EF] text-[#52625B] hover:text-[#17211D] dark:bg-[#18211E] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search name, meaning, or Urdu..."
            className="h-10 w-full rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-9 text-xs text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          />
        </div>
      </div>

      {/* A-Z Letter Bar */}
      <div className="mt-4 flex items-center gap-1 overflow-x-auto pb-1.5">
        <button
          type="button"
          onClick={() => {
            setLetter('ALL');
            setVisibleCount(PAGE_SIZE);
          }}
          className={`min-w-[36px] rounded-md px-2 py-1 text-[11px] font-medium cursor-pointer ${
            letter === 'ALL'
              ? 'bg-[#1D6A5F]/15 text-[#1D6A5F] dark:bg-[#55A99B]/20 dark:text-[#7AC6B9]'
              : 'text-[#52625B] hover:bg-[#EDF2EE] dark:text-[#9AA9A2] dark:hover:bg-[#1C2622]'
          }`}
        >
          All
        </button>
        {ALPHABET.map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => {
              setLetter(ch);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`min-w-[30px] rounded-md py-1 text-[11px] font-medium cursor-pointer ${
              letter === ch
                ? 'bg-[#1D6A5F]/15 text-[#1D6A5F] dark:bg-[#55A99B]/20 dark:text-[#7AC6B9]'
                : 'text-[#52625B] hover:bg-[#EDF2EE] dark:text-[#9AA9A2] dark:hover:bg-[#1C2622]'
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      {/* Compact List */}
      <p className="mt-4 text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
        Showing {displayed.length} of {filtered.length} matching names
      </p>

      {displayed.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-12 text-center dark:border-[#273430] dark:bg-[#141C19]">
          <p className="text-sm text-[#52625B] dark:text-[#9AA9A2]">
            No names matched your search. Try clearing filters.
          </p>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => navigate({ page: 'name-detail', slug: item.slug })}
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-4 py-3 text-left transition-colors hover:bg-[#F3F6F4] cursor-pointer dark:border-[#273430] dark:bg-[#141C19] dark:hover:bg-[#192320]"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#55A99B]">
                  {item.nameEn}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#52625B] dark:text-[#9AA9A2]">
                  {item.gender === 'boy' ? 'Boy' : 'Girl'} · {item.meaningEn}
                </p>
              </div>
              <span dir="rtl" className="shrink-0 font-urdu text-lg text-[#2D3D36] dark:text-[#C8D4CE]">
                {item.nameUr}
              </span>
            </button>
          ))}
        </div>
      )}

      {displayed.length < filtered.length && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-6 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            Load More ({filtered.length - displayed.length} remaining)
          </button>
        </div>
      )}
    </main>
  );
};

interface NameDetailPageProps {
  slug: string;
}

export const NameDetailPage: React.FC<NameDetailPageProps> = ({ slug }) => {
  const { navigate, showToast } = useApp();
  const { speakArabicText, isSpeakingLabel } = useAudio();

  const index = ALL_MUSLIM_NAMES.findIndex((n) => n.slug === slug);
  const item = index >= 0 ? ALL_MUSLIM_NAMES[index] : null;
  const prevItem = index > 0 ? ALL_MUSLIM_NAMES[index - 1] : null;
  const nextItem = index >= 0 && index < ALL_MUSLIM_NAMES.length - 1 ? ALL_MUSLIM_NAMES[index + 1] : null;

  if (!item) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-base text-[#52625B] dark:text-[#9AA9A2]">Name not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'names' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Browse All Names
        </button>
      </main>
    );
  }

  const audioLabel = `name-${item.slug}`;
  const speaking = isSpeakingLabel === audioLabel;

  const handleCopy = () => {
    const text = `${item.nameEn} (${item.nameUr} / ${item.arabic})\n${item.gender === 'boy' ? 'Muslim Boy Name' : 'Muslim Girl Name'} · ${item.category}\nMeaning: ${item.meaningEn}\nمعنی: ${item.meaningUr}\n— Noor`;
    navigator.clipboard?.writeText(text).then(() => showToast(`${item.nameEn} copied`)).catch(() => {});
  };

  const handleShare = () => {
    const url = `${window.location.origin}/names/${item.slug}`;
    if (navigator.share) {
      navigator.share({ title: `${item.nameEn} — Muslim Name Meaning`, text: item.meaningEn, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url).then(() => showToast('Link copied')).catch(() => {});
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'names' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Muslim Names
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">{item.nameEn}</span>
      </nav>

      <article className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-7 text-center sm:p-12 dark:border-[#273430] dark:bg-[#141C19]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          {item.gender === 'boy' ? 'Muslim Boy Name' : 'Muslim Girl Name'} · {item.category}
        </p>

        <p dir="rtl" className="mt-5 font-arabic text-5xl text-[#17211D] sm:text-6xl dark:text-[#EAF0EC]">
          {item.arabic}
        </p>

        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          {item.nameEn}
        </h1>

        <p dir="rtl" className="mt-2 font-urdu text-2xl text-[#2D3D36] dark:text-[#C8D4CE]">
          {item.nameUr}
        </p>

        <div className="mx-auto mt-8 max-w-lg space-y-4 border-t border-[#EDF1EE] pt-7 text-left dark:border-[#222E2A]">
          <div>
            <p className="text-xs font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">English Meaning</p>
            <p className="mt-1 text-base leading-relaxed text-[#24322C] dark:text-[#D3DDD8]">{item.meaningEn}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1D6A5F] dark:text-[#65BBA9]">اردو معنی</p>
            <p dir="rtl" className="mt-1 text-right font-urdu text-xl leading-[2.1] text-[#17211D] dark:text-[#EAF0EC]">
              {item.meaningUr}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => speakArabicText(item.arabic, audioLabel)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
          >
            {speaking ? <Square className="h-3.5 w-3.5 fill-current" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span>{speaking ? 'Stop' : 'Pronounce'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Copy</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share</span>
          </button>
          <BookmarkButton
            bookmarkKey={`name:${item.slug}`}
            type="name"
            title={`${item.nameEn} (${item.nameUr})`}
            subtitle={`${item.gender === 'boy' ? 'Boy' : 'Girl'} · ${item.meaningEn}`}
            arabicSnippet={item.arabic}
            path={`/names/${item.slug}`}
            showLabel
          />
        </div>
      </article>

      <nav aria-label="Name navigation" className="mt-8 flex items-center justify-between gap-4 border-t border-[#E0E6E2] pt-6 dark:border-[#273430]">
        {prevItem ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'name-detail', slug: prevItem.slug })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">{prevItem.nameEn}</span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => navigate({ page: 'names' })}
          className="text-xs font-medium text-[#52625B] hover:text-[#1D6A5F] cursor-pointer dark:text-[#9AA9A2]"
        >
          All Names
        </button>

        {nextItem ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'name-detail', slug: nextItem.slug })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span className="truncate">{nextItem.nameEn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
};
