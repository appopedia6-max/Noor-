import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { listOfflineSurahs } from '../lib/offlineStore';
import { parseRoute, routeToPath } from '../lib/router';
import type { ReaderSettings, Route } from '../types';

export interface LastRead {
  surahId: number;
  ayahNumber: number;
  surahName: string;
  timestamp: number;
}

const DEFAULT_SETTINGS: ReaderSettings = {
  showArabic: true,
  showTranslationEn: true,
  showTranslationUr: true,
  showTransliteration: false,
  arabicFontSize: 32,
  translationFontSize: 16,
  reciterId: 'ar.alafasy',
  audioMode: 'arabic',
  playbackRate: 1,
  repeatMode: 'off',
};

interface AppContextValue {
  route: Route;
  navigate: (route: Route) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  settings: ReaderSettings;
  updateSettings: (patch: Partial<ReaderSettings>) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  lastRead: LastRead | null;
  setLastRead: (entry: LastRead) => void;
  surahMarkers: Record<number, number>;
  setSurahMarker: (surahId: number, ayahNumber: number, surahName: string) => void;
  clearSurahMarker: (surahId: number) => void;
  offlineSurahIds: number[];
  refreshOfflineList: () => Promise<void>;
  counters: Record<string, number>;
  incrementCounter: (key: string) => void;
  resetCounter: (key: string) => void;
  toast: string | null;
  showToast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('noor-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<Route>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { page: 'home' }
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [settings, setSettings] = useState<ReaderSettings>(() => {
    try {
      const saved = localStorage.getItem('noor-reader-settings');
      if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch {}
    return DEFAULT_SETTINGS;
  });
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [lastRead, setLastReadState] = useState<LastRead | null>(() => {
    try {
      const saved = localStorage.getItem('noor-last-read');
      return saved ? (JSON.parse(saved) as LastRead) : null;
    } catch {
      return null;
    }
  });
  const [surahMarkers, setSurahMarkers] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem('noor-surah-markers');
      return saved ? (JSON.parse(saved) as Record<number, number>) : {};
    } catch {
      return {};
    }
  });
  const [offlineSurahIds, setOfflineSurahIds] = useState<number[]>([]);
  const [counters, setCounters] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('noor-counters');
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Sync theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('noor-theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const updateSettings = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem('noor-reader-settings', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const setLastRead = useCallback((entry: LastRead) => {
    setLastReadState(entry);
    try {
      localStorage.setItem('noor-last-read', JSON.stringify(entry));
    } catch {}
  }, []);

  const setSurahMarker = useCallback(
    (surahId: number, ayahNumber: number, surahName: string) => {
      setSurahMarkers((prev) => {
        const next = { ...prev, [surahId]: ayahNumber };
        try {
          localStorage.setItem('noor-surah-markers', JSON.stringify(next));
        } catch {}
        return next;
      });
      setLastRead({ surahId, ayahNumber, surahName, timestamp: Date.now() });
    },
    [setLastRead]
  );

  const clearSurahMarker = useCallback((surahId: number) => {
    setSurahMarkers((prev) => {
      const next = { ...prev };
      delete next[surahId];
      try {
        localStorage.setItem('noor-surah-markers', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const refreshOfflineList = useCallback(async () => {
    const list = await listOfflineSurahs();
    setOfflineSurahIds(list.map((s) => s.meta.number).sort((a, b) => a - b));
  }, []);

  useEffect(() => {
    void refreshOfflineList();
  }, [refreshOfflineList]);

  const navigate = useCallback((next: Route) => {
    const targetPath = routeToPath(next);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onPop = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Global keyboard shortcut for search (Cmd/Ctrl+K or /)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (!inInput && e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && isSearchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen]);

  const incrementCounter = useCallback((key: string) => {
    setCounters((prev) => {
      const next = { ...prev, [key]: (prev[key] ?? 0) + 1 };
      try {
        localStorage.setItem('noor-counters', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const resetCounter = useCallback((key: string) => {
    setCounters((prev) => {
      const next = { ...prev, [key]: 0 };
      try {
        localStorage.setItem('noor-counters', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        theme,
        toggleTheme,
        settings,
        updateSettings,
        isSearchOpen,
        setSearchOpen,
        lastRead,
        setLastRead,
        surahMarkers,
        setSurahMarker,
        clearSurahMarker,
        offlineSurahIds,
        refreshOfflineList,
        counters,
        incrementCounter,
        resetCounter,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
