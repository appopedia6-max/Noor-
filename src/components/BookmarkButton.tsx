import React, { useState } from 'react';
import { Bookmark, Check, MessageSquarePlus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import type { BookmarkType } from '../types';

interface BookmarkButtonProps {
  bookmarkKey: string;
  type: BookmarkType;
  title: string;
  subtitle: string;
  arabicSnippet?: string;
  path: string;
  showLabel?: boolean;
  showNoteAction?: boolean;
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  bookmarkKey,
  type,
  title,
  subtitle,
  arabicSnippet,
  path,
  showLabel = false,
  showNoteAction = false,
}) => {
  const { isBookmarked, getBookmark, toggleBookmark, updateNote } = useBookmarks();
  const { showToast } = useApp();
  const [noteOpen, setNoteOpen] = useState(false);
  const existing = getBookmark(bookmarkKey);
  const saved = isBookmarked(bookmarkKey);
  const [draft, setDraft] = useState(existing?.note ?? '');

  const handleToggle = () => {
    const added = toggleBookmark({
      key: bookmarkKey,
      type,
      title,
      subtitle,
      arabicSnippet,
      path,
    });
    showToast(added ? 'Saved to Bookmarks' : 'Removed from Bookmarks');
  };

  const openNote = () => {
    setDraft(existing?.note ?? '');
    setNoteOpen(true);
  };

  const saveNote = () => {
    if (!saved) {
      toggleBookmark({
        key: bookmarkKey,
        type,
        title,
        subtitle,
        arabicSnippet,
        path,
        note: draft.trim(),
      });
    } else {
      updateNote(bookmarkKey, draft.trim());
    }
    setNoteOpen(false);
    showToast('Reflection note saved');
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={handleToggle}
        aria-label={saved ? 'Remove bookmark' : 'Save bookmark'}
        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          saved
            ? 'border-[#1D6A5F]/35 bg-[#1D6A5F]/10 text-[#1D6A5F] dark:border-[#55A99B]/40 dark:bg-[#55A99B]/15 dark:text-[#7AC6B9]'
            : 'border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] hover:text-[#17211D] dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724] dark:hover:text-[#EAF0EC]'
        }`}
      >
        <Bookmark
          className="h-3.5 w-3.5"
          strokeWidth={1.8}
          fill={saved ? 'currentColor' : 'none'}
        />
        {showLabel && <span>{saved ? 'Bookmarked' : 'Bookmark'}</span>}
      </button>

      {showNoteAction && (
        <button
          type="button"
          onClick={openNote}
          aria-label="Add or edit reflection note"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] px-2.5 text-xs font-medium text-[#52625B] transition-colors hover:bg-[#F0F3F0] hover:text-[#17211D] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724] dark:hover:text-[#EAF0EC]"
        >
          <MessageSquarePlus className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span className="hidden sm:inline">{existing?.note ? 'Edit Note' : 'Add Note'}</span>
        </button>
      )}

      {noteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 shadow-2xl dark:border-[#273430] dark:bg-[#161E1B]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                  Reflection Note
                </h3>
                <p className="mt-0.5 text-xs text-[#52625B] dark:text-[#9AA9A2]">{title}</p>
              </div>
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#52625B] hover:bg-[#F0F3F0] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={4}
              placeholder="Write a personal reflection, reminder, or study note (stored privately on your device)..."
              className="mt-4 w-full rounded-xl border border-[#E0E6E2] bg-[#F8F9F7] p-3 text-sm text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#101715] dark:text-[#EAF0EC] dark:focus:border-[#55A99B]"
            />

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                className="rounded-lg border border-[#E0E6E2] px-4 py-2 text-xs font-medium text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveNote}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
              >
                <Check className="h-3.5 w-3.5" />
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
