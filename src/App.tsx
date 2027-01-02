/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState } from 'react';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MobileDrawer } from './components/MobileDrawer';
import { OfflineBanner } from './components/OfflineBanner';
import { SearchModal } from './components/SearchModal';
import { SplashAnimation } from './components/SplashAnimation';
import { AppProvider, useApp } from './context/AppContext';
import { AudioProvider, useAudio } from './context/AudioContext';
import { BookmarksProvider } from './context/BookmarksContext';
import { useSEO } from './hooks/useSEO';
import { ArticleDetailPage, ArticlesIndexPage } from './pages/ArticlesPage';
import { AyahPage } from './pages/AyahPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { DuaDetailPage, DuasIndexPage, HisnChapterPage } from './pages/DuasPage';
import { DuroodDetailPage, DuroodIndexPage } from './pages/DuroodPage';
import { EidDetailPage, EidsIndexPage } from './pages/EidsPage';
import { HadithCollectionPage } from './pages/HadithCollectionPage';
import { HadithDetailPage } from './pages/HadithDetailPage';
import { HadithIndexPage } from './pages/HadithIndexPage';
import { HadithNumberPage } from './pages/HadithNumberPage';
import { HadithSectionPage } from './pages/HadithSectionPage';
import { HistoryDetailPage } from './pages/HistoryDetailPage';
import { HistoryIndexPage } from './pages/HistoryIndexPage';
import { HistoryKeyPage } from './pages/HistoryKeyPage';
import { HomePage } from './pages/HomePage';
const Studio3DPage = lazy(() =>
  import('./pages/Studio3DPage').then((m) => ({ default: m.Studio3DPage }))
);
import { KalmaDetailPage, KalmasIndexPage } from './pages/KalmasPage';
import { LearnLessonPage, LearnQuranIndexPage } from './pages/LearnQuranPage';
import { NameDetailPage, NamesIndexPage } from './pages/NamesPage';
import { NamazDetailPage, NamazIndexPage, NamazMethodPage } from './pages/NamazPage';
import { NamazRecitationsPage } from './pages/NamazRecitationsPage';
import { OfflineLibraryPage } from './pages/OfflineLibraryPage';
import { ProphetDetailPage } from './pages/ProphetDetailPage';
import { QuranIndexPage } from './pages/QuranIndexPage';
import { SurahCinemaPage } from './pages/SurahCinemaPage';
import { SurahPage } from './pages/SurahPage';
import { TafseerPage } from './pages/TafseerPage';
import { TasbeehPage } from './pages/TasbeehPage';
import { YouTubeAIPage } from './pages/YouTubeAIPage';

const AppShell: React.FC = () => {
  const { route, toast } = useApp();
  const { track } = useAudio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatActive, setChatActive] = useState(false);

  useSEO(route);

  const isStudio = route.page === 'studio';
  const isImmersiveChat =
    route.page === 'youtube-ai' || isStudio || (route.page === 'home' && chatActive);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage onActiveChatChange={setChatActive} />;
      case 'quran':
        return <QuranIndexPage />;
      case 'surah':
        return <SurahPage surahId={route.surahId} />;
      case 'ayah':
        return <AyahPage surahId={route.surahId} ayahNumber={route.ayahNumber} lang={route.lang} />;
      case 'tafseer':
        return (
          <TafseerPage
            surahId={route.surahId}
            ayahNumber={route.ayahNumber}
            lang={route.lang}
          />
        );
      case 'hadith':
        return <HadithIndexPage />;
      case 'hadith-collection':
        return <HadithCollectionPage collection={route.collection} />;
      case 'hadith-section':
        return <HadithSectionPage collection={route.collection} section={route.section} />;
      case 'hadith-number':
        return (
          <HadithNumberPage
            collection={route.collection}
            number={route.number}
            lang={route.lang}
          />
        );
      case 'hadith-detail':
        return <HadithDetailPage id={route.id} lang={route.lang} />;
      case 'history':
        return <HistoryIndexPage />;
      case 'history-detail':
        return <HistoryDetailPage slug={route.slug} />;
      case 'prophet-detail':
        return <ProphetDetailPage slug={route.slug} chapter={route.chapter} />;
      case 'history-key':
        return <HistoryKeyPage keySlug={route.keySlug} />;
      case 'history-search':
        return <HistoryKeyPage query={route.query} />;
      case 'duas':
        return <DuasIndexPage />;
      case 'dua-hisn':
        return <HisnChapterPage chapterId={route.chapterId} />;
      case 'dua-detail':
        return <DuaDetailPage id={route.id} />;
      case 'durood':
        return <DuroodIndexPage />;
      case 'durood-detail':
        return <DuroodDetailPage id={route.id} />;
      case 'kalmas':
        return <KalmasIndexPage />;
      case 'kalma-detail':
        return <KalmaDetailPage id={route.id} />;
      case 'namaz':
        return <NamazIndexPage />;
      case 'namaz-method':
        return <NamazMethodPage />;
      case 'namaz-recitations':
        return <NamazRecitationsPage />;
      case 'namaz-detail':
        return <NamazDetailPage slug={route.slug} />;
      case 'learn-quran':
        return <LearnQuranIndexPage />;
      case 'learn-lesson':
        return <LearnLessonPage slug={route.slug} />;
      case 'names':
        return <NamesIndexPage />;
      case 'name-detail':
        return <NameDetailPage slug={route.slug} />;
      case 'eids':
        return <EidsIndexPage />;
      case 'eid-detail':
        return <EidDetailPage slug={route.slug} />;
      case 'tasbeeh':
        return <TasbeehPage />;
      case 'articles':
        return <ArticlesIndexPage />;
      case 'article-detail':
        return <ArticleDetailPage slug={route.slug} lang={route.lang} />;
      case 'youtube-ai':
        return <YouTubeAIPage />;
      case 'cinema':
        return <SurahCinemaPage surahId={route.surahId} />;
      case 'studio':
        return (
          <Suspense
            fallback={
              <div className="flex h-[100dvh] items-center justify-center bg-[#0B0F0E] text-sm text-[#9FC9BE]">
                Opening 3D Studio…
              </div>
            }
          >
            <Studio3DPage />
          </Suspense>
        );
      case 'bookmarks':
        return <BookmarksPage />;
      case 'offline':
        return <OfflineLibraryPage />;
    }
  };

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#FAF9F6] text-[#17211D] dark:bg-[#0D1311] dark:text-[#EAF0EC]">
      <SplashAnimation />
      {!isStudio && <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />}
      {!isStudio && <OfflineBanner />}

      <div className={`flex-1 ${track && !isStudio ? 'pb-20' : ''}`}>
        {renderPage()}
      </div>

      {!isImmersiveChat && <Footer />}
      {!isStudio && <AudioPlayerBar />}
      {!isStudio && <MobileBottomNav onOpenMore={() => setMobileMenuOpen(true)} />}
      <MobileDrawer open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <SearchModal />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-[#1D6A5F]/20 bg-[#17211D] px-4 py-2 text-xs font-medium text-[#EAF0EC] shadow-lg dark:border-[#55A99B]/30 dark:bg-[#22302B]"
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BookmarksProvider>
        <AudioProvider>
          <AppShell />
        </AudioProvider>
      </BookmarksProvider>
    </AppProvider>
  );
}
