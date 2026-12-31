import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Download, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import { parseRoute } from '../lib/router';
import type { BookmarkType } from '../types';

export const BookmarksPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const { bookmarks, removeBookmark, clearAllBookmarks } = useBookmarks();
  const [filter, setFilter] = useState<'all' | BookmarkType>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookmarks.filter((b) => {
      if (filter !== 'all' && b.type !== filter) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.subtitle.toLowerCase().includes(q) ||
        (b.note ?? '').toLowerCase().includes(q)
      );
    });
  }, [bookmarks, filter, query]);

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(bookmarks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'noor-bookmarks.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Bookmarks exported');
  };

  const TABS: { id: 'all' | BookmarkType; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'ayah', label: 'Ayats' },
    { id: 'surah', label: 'Surahs' },
    { id: 'hadith', label: 'Hadith' },
    { id: 'history', label: 'History' },
    { id: 'dua', label: 'Duas' },
    { id: 'durood', label: 'Durood' },
    { id: 'kalma', label: 'Kalmas' },
    { id: 'namaz', label: 'Namaz' },
    { id: 'lesson', label: 'Lessons' },
    { id: 'name', label: 'Names' },
    { id: 'eid', label: 'Eids' },
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="border-b border-[#E0E6E2] pb-8 dark:border-[#273430]">
        <p className="text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">
          Saved Privately on Your Device · Works Offline
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
              Bookmarks &amp; Notes
            </h1>
            <p className="mt-2 text-sm text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
              {bookmarks.length} saved item{bookmarks.length === 1 ? '' : 's'}
            </p>
          </div>
          {bookmarks.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={exportJSON}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAllBookmarks();
                  showToast('All bookmarks cleared');
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#7A3B3B] hover:bg-[#FBF3F3] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#E29A9A]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="my-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === t.id
                  ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                  : 'bg-[#EEF2EF] text-[#52625B] hover:text-[#17211D] dark:bg-[#18211E] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter saved items..."
            className="h-10 w-full rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-9 text-xs text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-14 text-center dark:border-[#273430] dark:bg-[#141C19]">
          <Bookmark className="mx-auto h-8 w-8 text-[#9AA9A2]" strokeWidth={1.4} />
          <p className="mt-3 font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            No bookmarks yet
          </p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-[#52625B] dark:text-[#9AA9A2]">
            Tap the bookmark icon on any Quran verse, Surah, Hadith, History topic, Dua, or Durood to save it here with optional personal notes.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'quran' })}
            className="mt-5 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
          >
            Explore the Quran
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#E0E6E2] rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] dark:divide-[#273430] dark:border-[#273430] dark:bg-[#141C19]">
          {filtered.map((item) => (
            <div key={item.key} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => navigate(parseRoute(item.path))}
                className="min-w-0 flex-1 text-left cursor-pointer"
              >
                <p className="text-xs text-[#1D6A5F] capitalize dark:text-[#55A99B]">
                  {item.type} · {new Date(item.createdAt).toLocaleDateString()}
                </p>
                <h2 className="mt-0.5 font-display text-xl font-semibold text-[#17211D] hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:hover:text-[#55A99B]">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs text-[#52625B] dark:text-[#9AA9A2]">{item.subtitle}</p>
                {item.arabicSnippet && (
                  <p className="mt-2 truncate text-right font-arabic text-lg text-[#36443E] sm:text-left dark:text-[#C5D1CC]">
                    {item.arabicSnippet}
                  </p>
                )}
                {item.note && (
                  <p className="mt-2 rounded-lg bg-[#F3F6F4] px-3 py-2 text-xs text-[#2D3B35] dark:bg-[#1A2421] dark:text-[#CFD9D4]">
                    Note: {item.note}
                  </p>
                )}
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate(parseRoute(item.path))}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#E0E6E2] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
                >
                  <span>Open</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    removeBookmark(item.key);
                    showToast('Bookmark removed');
                  }}
                  aria-label="Remove bookmark"
                  className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-[#E0E6E2] text-[#52625B] hover:text-[#7A3B3B] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};
