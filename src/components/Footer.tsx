import React from 'react';
import { Bookmark, Moon, Sun, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import { PWAInstallButton } from './PWAInstallButton';

export const Footer: React.FC = () => {
  const { navigate, theme, toggleTheme, offlineSurahIds } = useApp();
  const { bookmarks } = useBookmarks();

  return (
    <footer className="border-t border-[#E2E7E3] bg-[#F2F3EE] pb-20 md:pb-10 dark:border-[#1E2A26] dark:bg-[#0A0F0E]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'home' });
              }}
              className="font-wordmark text-4xl font-semibold bg-gradient-to-r from-[#0F766E] to-[#1D4ED8] bg-clip-text text-transparent dark:from-[#5EEAD4] dark:to-[#93C5FD]"
            >
              Noor
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              An Islamic and scientific digital library pairing thoughtful AI answers with the Quran, authentic Hadith, essays, history, and daily remembrance.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#DCE3DE] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#17211D] transition-colors hover:bg-[#F7F9F7] cursor-pointer dark:border-[#24322D] dark:bg-[#141D1A] dark:text-[#EAF0EC] dark:hover:bg-[#1B2622]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
              <PWAInstallButton compact />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">World Essentials</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">
                <li>
                  <button type="button" onClick={() => navigate({ page: 'prayer-times' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Prayer Times
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'zakat' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Zakat &amp; Fitra
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'ramadan' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Ramadan &amp; Hijri
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'asma' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    99 Names of Allah
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'masjid-finder' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Masjid &amp; Halal
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'hajj-umrah' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Hajj &amp; Umrah
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">Worship</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">
                <li>
                  <button type="button" onClick={() => navigate({ page: 'quran' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    The Quran
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'hadith' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Hadith Books
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'duas' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Masnoon Duas
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'durood' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Durood Shareef
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'namaz' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Namaz Guide
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'kalmas' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    6 Kalmas
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">More &amp; Saved</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">
                <li>
                  <button type="button" onClick={() => navigate({ page: 'youtube-ai' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Ask Noor AI
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'tracker' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Ibadat Tracker
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'history' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    History &amp; Prophets
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'articles' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Daily Articles
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'names' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Muslim Names
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'tasbeeh' })} className="hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    Digital Tasbeeh
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'bookmarks' })} className="inline-flex items-center gap-1.5 hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    <Bookmark className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span className="tabular-nums">Bookmarks ({bookmarks.length})</span>
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'offline' })} className="inline-flex items-center gap-1.5 hover:text-[#1D6A5F] dark:hover:text-[#6CC0B1] cursor-pointer">
                    <WifiOff className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span className="tabular-nums">Offline ({offlineSurahIds.length + 6})</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#DFE5E0] pt-6 text-xs text-[#60716A] sm:flex-row sm:items-center dark:border-[#1E2A26] dark:text-[#8E9F98]">
          <p>Noor — Read, ask, and reflect with clarity.</p>
          <p>Arabic (Uthmani) · English (Sahih International) · Urdu (Jalandhari)</p>
        </div>
      </div>
    </footer>
  );
};
