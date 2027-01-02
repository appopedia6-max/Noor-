export type ViewLang = 'all' | 'arabic' | 'english' | 'urdu';
export type AudioMode = 'arabic' | 'urdu' | 'both';
export type TafsirLang = 'both' | 'english' | 'urdu';

export type Route =
  | { page: 'home' }
  | { page: 'quran' }
  | { page: 'surah'; surahId: number }
  | { page: 'ayah'; surahId: number; ayahNumber: number; lang?: ViewLang }
  | { page: 'tafseer'; surahId: number; ayahNumber: number; lang: TafsirLang }
  | { page: 'hadith' }
  | { page: 'hadith-collection'; collection: string }
  | { page: 'hadith-section'; collection: string; section: number }
  | { page: 'hadith-number'; collection: string; number: number; lang?: ViewLang }
  | { page: 'hadith-detail'; id: string; lang?: ViewLang }
  | { page: 'history' }
  | { page: 'history-detail'; slug: string }
  | { page: 'prophet-detail'; slug: string; chapter?: number }
  | { page: 'history-key'; keySlug: string }
  | { page: 'history-search'; query: string }
  | { page: 'duas' }
  | { page: 'dua-hisn'; chapterId: number }
  | { page: 'dua-detail'; id: string }
  | { page: 'durood' }
  | { page: 'durood-detail'; id: string }
  | { page: 'kalmas' }
  | { page: 'kalma-detail'; id: number }
  | { page: 'namaz' }
  | { page: 'namaz-method' }
  | { page: 'namaz-recitations' }
  | { page: 'namaz-detail'; slug: string }
  | { page: 'tracker' }
  | { page: 'prayer-times' }
  | { page: 'zakat' }
  | { page: 'ramadan' }
  | { page: 'asma' }
  | { page: 'masjid-finder' }
  | { page: 'hajj-umrah' }
  | { page: 'names' }
  | { page: 'name-detail'; slug: string }
  | { page: 'eids' }
  | { page: 'eid-detail'; slug: string }
  | { page: 'tasbeeh' }
  | { page: 'articles' }
  | { page: 'article-detail'; slug: string; lang: 'en' | 'ur' }
  | { page: 'youtube-ai' }
  | { page: 'cinema'; surahId: number }
  | { page: 'bookmarks' }
  | { page: 'offline' };

export interface SurahMeta {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  urduName: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
  firstGlobalAyah: number;
  juz: number;
}

export interface AyahData {
  number: number; // global ayah number 1..6236
  numberInSurah: number;
  arabic: string;
  english: string;
  urdu: string;
  transliteration: string;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda?: boolean;
  reflection?: {
    en: string;
    ur: string;
  };
}

export interface SurahContent {
  meta: SurahMeta;
  ayahs: AyahData[];
  savedAt?: number;
  source: 'bundled' | 'offline' | 'network';
}

export interface HadithItem {
  id: string;
  collection: string;
  collectionSlug: string;
  book: string;
  number: string;
  grade: string;
  narratorEn: string;
  narratorUr: string;
  titleEn: string;
  titleUr: string;
  arabic: string;
  english: string;
  urdu: string;
  lessonEn: string;
  lessonUr: string;
  topic: string;
}

export interface HistorySection {
  heading: string;
  paragraphs: string[];
}

export interface HistoryTopic {
  slug: string;
  index: string;
  title: string;
  arabicTitle: string;
  subtitle: string;
  era: 'Prophetic Era' | 'Rightly Guided Caliphate' | 'Golden Age' | 'Heritage & Architecture';
  period: string;
  hijriDate: string;
  location: string;
  readTime: string;
  image: string;
  keyFigures: string[];
  summary: string;
  pullQuote: {
    text: string;
    attribution: string;
  };
  sections: HistorySection[];
  timeline: { year: string; event: string }[];
  takeaways: string[];
  relatedAyah?: { surahId: number; ayahNumber: number; label: string };
  relatedHadithId?: string;
}

export interface DuaItem {
  id: string;
  category: string;
  titleEn: string;
  titleUr: string;
  arabic: string;
  transliteration: string;
  english: string;
  urdu: string;
  source: string;
  repetitions: number;
  whenToRead: string;
}

export interface DuroodItem {
  id: string;
  titleEn: string;
  titleUr: string;
  arabic: string;
  transliteration: string;
  english: string;
  urdu: string;
  source: string;
  virtueEn: string;
  virtueUr: string;
  recommendedCount: number;
}

export type BookmarkType =
  | 'ayah'
  | 'surah'
  | 'hadith'
  | 'history'
  | 'dua'
  | 'durood'
  | 'kalma'
  | 'namaz'
  | 'lesson'
  | 'name'
  | 'eid'
  | 'article';

export interface BookmarkEntry {
  key: string; // e.g. ayah:2:255
  type: BookmarkType;
  title: string;
  subtitle: string;
  arabicSnippet?: string;
  path: string;
  note?: string;
  createdAt: number;
}

export interface Reciter {
  id: string;
  name: string;
  style: string;
  cdnFolder: string;
}

export interface AudioTrack {
  surahId: number;
  surahName: string;
  ayahNumber: number;
  globalAyah: number;
  totalAyahs: number;
  continuous: boolean;
  playingLang?: 'arabic' | 'urdu';
}

export interface ReaderSettings {
  showArabic: boolean;
  showTranslationEn: boolean;
  showTranslationUr: boolean;
  showTransliteration: boolean;
  arabicFontSize: number; // px 24..44
  translationFontSize: number; // px 14..22
  reciterId: string;
  audioMode: AudioMode;
  playbackRate: number;
  repeatMode: 'off' | 'ayah' | 'surah';
}
