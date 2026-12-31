import React from 'react';
import { Bookmark, BookOpen, CalendarHeart, GraduationCap, Heart, Layers, Moon, Palette, ShieldCheck, Sparkles, Sun, Users, WifiOff, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import { PWAInstallButton } from './PWAInstallButton';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ open, onClose }) => {
  const { navigate, theme, toggleTheme, offlineSurahIds } = useApp();
  const { bookmarks } = useBookmarks();

  if (!open) return null;

  const go = (fn: () => void) => {
    fn();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
      />
      <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-[#E0E6E2] bg-[#F8F9F7] px-5 pt-3 pb-safe shadow-2xl dark:border-[#273430] dark:bg-[#131B18]">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#C8D1CC] dark:bg-[#35443E]" />
        <div className="flex items-center justify-between pb-3">
          <span className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Explore Noor
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#52625B] hover:bg-[#E9EEEB] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="divide-y divide-[#E0E6E2] dark:divide-[#273430]">
          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'duas' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <Heart className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Masnoon Duas
            </span>
            <span className="text-xs text-[#52625B] dark:text-[#9AA9A2]">Daily Supplications</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'durood' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <Sparkles className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Durood Shareef
            </span>
            <span className="text-xs text-[#52625B] dark:text-[#9AA9A2]">Salawat &amp; Counter</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'kalmas' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <ShieldCheck className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              6 Kalmas
            </span>
            <span className="text-xs text-[#52625B] dark:text-[#9AA9A2]">Dedicated Pages</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'namaz' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <Layers className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Namaz &amp; All Prayers
            </span>
            <span className="text-xs text-[#52625B] dark:text-[#9AA9A2]">Method &amp; Farz/Nafl</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'learn-quran' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <GraduationCap className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Learn Quran (A–Z)
            </span>
            <span className="text-xs text-[#52625B] dark:text-[#9AA9A2]">Audio &amp; Structure</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'names' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <Users className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Muslim Names (500+)
            </span>
            <span className="text-xs text-[#52625B] dark:text-[#9AA9A2]">Boys &amp; Girls</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'eids' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <CalendarHeart className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Eids &amp; Blessed Days
            </span>
            <span className="text-xs text-[#52625B] dark:text-[#9AA9A2]">Origins &amp; Sunnah</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'studio' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <Palette className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              3D Islamic Art Studio
            </span>
            <span className="text-xs text-[#52625B] dark:text-[#9AA9A2]">56 Edit Options</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'bookmarks' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <Bookmark className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Bookmarks &amp; Notes
            </span>
            <span className="text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">{bookmarks.length} saved</span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'offline' }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <WifiOff className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Offline Library
            </span>
            <span className="text-xs text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
              {offlineSurahIds.length + 6} Surahs ready
            </span>
          </button>

          <button
            type="button"
            onClick={() => go(() => navigate({ page: 'ayah', surahId: 2, ayahNumber: 255 }))}
            className="flex min-h-[52px] w-full items-center justify-between text-left text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]"
          >
            <span className="flex items-center gap-3">
              <BookOpen className="h-4.5 w-4.5 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.8} />
              Ayat al-Kursi
            </span>
            <span className="font-arabic text-base text-[#52625B] dark:text-[#9AA9A2]">آية الكرسي</span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E6E2] pt-4 pb-3 dark:border-[#273430]">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" strokeWidth={1.8} />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" strokeWidth={1.8} />
                <span>Dark Mode</span>
              </>
            )}
          </button>
          <PWAInstallButton />
        </div>
      </div>
    </div>
  );
};
