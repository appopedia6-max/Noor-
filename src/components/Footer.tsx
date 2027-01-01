import React from 'react';
import { Bookmark, Moon, Sun, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import { PWAInstallButton } from './PWAInstallButton';

export const Footer: React.FC = () => {
  const { navigate, theme, toggleTheme, offlineSurahIds } = useApp();
  const { bookmarks } = useBookmarks();

  return (
    <footer className="mt-20 border-t border-[#E0E6E2] bg-[#F1F4F1] pb-24 md:pb-12 dark:border-[#273430] dark:bg-[#121916]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'home' });
              }}
              className="font-wordmark text-4xl font-semibold text-[#17211D] dark:text-[#EAF0EC]"
            >
              Noor
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
              A quiet digital library for reading the Quran verse-by-verse with audio recitation, authentic Urdu and English Hadith, Islamic history, Masnoon Duas, and Durood Shareef.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#17211D] transition-colors hover:bg-[#F8F9F7] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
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
              <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">Library</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">
                <li>
                  <button type="button" onClick={() => navigate({ page: 'quran' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    The Quran (114 Surahs)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'hadith' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    Hadith (Urdu &amp; English)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'history' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    Islamic History
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'learn-quran' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    Learn Quran (A–Z)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">Remembrance</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">
                <li>
                  <button type="button" onClick={() => navigate({ page: 'duas' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    Masnoon Duas
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'durood' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    Durood Shareef
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'kalmas' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    6 Kalmas
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'namaz' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    Namaz &amp; All Prayers
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'namaz-recitations' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    What Is Recited in Namaz
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'names' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    500+ Muslim Names
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'eids' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    Eids &amp; Blessed Days
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'tasbeeh' })} className="hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    Digital Tasbeeh Counter
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">Your Space</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#52625B] dark:text-[#9AA9A2]">
                <li>
                  <button type="button" onClick={() => navigate({ page: 'bookmarks' })} className="inline-flex items-center gap-1.5 hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    <Bookmark className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span className="tabular-nums">Bookmarks ({bookmarks.length})</span>
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate({ page: 'offline' })} className="inline-flex items-center gap-1.5 hover:text-[#1D6A5F] dark:hover:text-[#55A99B] cursor-pointer">
                    <WifiOff className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span className="tabular-nums">Offline ({offlineSurahIds.length + 6})</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E0E6E2] pt-6 text-xs text-[#52625B] sm:flex-row sm:items-center dark:border-[#273430] dark:text-[#9AA9A2]">
          <p>Noor — Read, listen, and reflect with peace.</p>
          <p>Arabic (Uthmani) · English (Sahih International) · Urdu (Jalandhari)</p>
        </div>
      </div>
    </footer>
  );
};
