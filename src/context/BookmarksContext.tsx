import React, { createContext, useCallback, useContext, useState } from 'react';
import type { BookmarkEntry } from '../types';

const STORAGE_KEY = 'noor-bookmarks';

interface BookmarksContextValue {
  bookmarks: BookmarkEntry[];
  isBookmarked: (key: string) => boolean;
  getBookmark: (key: string) => BookmarkEntry | undefined;
  toggleBookmark: (entry: Omit<BookmarkEntry, 'createdAt'>) => boolean;
  updateNote: (key: string, note: string) => void;
  removeBookmark: (key: string) => void;
  clearAllBookmarks: () => void;
}

const BookmarksContext = createContext<BookmarksContextValue | null>(null);

export const BookmarksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as BookmarkEntry[];
    } catch {}
    return [];
  });

  const persist = useCallback((next: BookmarkEntry[]) => {
    setBookmarks(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const isBookmarked = useCallback(
    (key: string) => bookmarks.some((b) => b.key === key),
    [bookmarks]
  );

  const getBookmark = useCallback(
    (key: string) => bookmarks.find((b) => b.key === key),
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    (entry: Omit<BookmarkEntry, 'createdAt'>) => {
      const exists = bookmarks.some((b) => b.key === entry.key);
      if (exists) {
        persist(bookmarks.filter((b) => b.key !== entry.key));
        return false;
      }
      persist([{ ...entry, createdAt: Date.now() }, ...bookmarks]);
      return true;
    },
    [bookmarks, persist]
  );

  const updateNote = useCallback(
    (key: string, note: string) => {
      persist(bookmarks.map((b) => (b.key === key ? { ...b, note } : b)));
    },
    [bookmarks, persist]
  );

  const removeBookmark = useCallback(
    (key: string) => {
      persist(bookmarks.filter((b) => b.key !== key));
    },
    [bookmarks, persist]
  );

  const clearAllBookmarks = useCallback(() => {
    persist([]);
  }, [persist]);

  return (
    <BookmarksContext.Provider
      value={{
        bookmarks,
        isBookmarked,
        getBookmark,
        toggleBookmark,
        updateNote,
        removeBookmark,
        clearAllBookmarks,
      }}
    >
      {children}
    </BookmarksContext.Provider>
  );
};

export function useBookmarks() {
  const ctx = useContext(BookmarksContext);
  if (!ctx) throw new Error('useBookmarks must be used inside BookmarksProvider');
  return ctx;
}
