import type { Route, ViewLang } from '../types';

function parseLang(segment?: string): ViewLang | undefined {
  if (!segment) return undefined;
  const s = segment.toLowerCase();
  if (s === 'arabic' || s === 'ar') return 'arabic';
  if (s === 'english' || s === 'en') return 'english';
  if (s === 'urdu' || s === 'ur') return 'urdu';
  return undefined;
}

const KNOWN_HADITH_COLLECTIONS = [
  'bukhari',
  'muslim',
  'tirmidhi',
  'abudawud',
  'nasai',
  'ibnmajah',
  'malik',
  'nawawi',
  'qudsi',
];

export function parseRoute(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) return { page: 'home' };

  if (parts[0] === 'quran') {
    if (parts.length === 1) return { page: 'quran' };
    const surahId = Number(parts[1]);
    if (Number.isInteger(surahId) && surahId >= 1 && surahId <= 114) {
      if (parts.length >= 3) {
        const ayahNumber = Number(parts[2]);
        if (Number.isInteger(ayahNumber) && ayahNumber >= 1) {
          if (parts[3]?.toLowerCase() === 'tafseer' || parts[3]?.toLowerCase() === 'tafsir') {
            const sub = parts[4]?.toLowerCase();
            const lang = sub === 'english' || sub === 'en' ? 'english' : sub === 'urdu' || sub === 'ur' ? 'urdu' : 'both';
            return { page: 'tafseer', surahId, ayahNumber, lang };
          }
          const lang = parseLang(parts[3]);
          return { page: 'ayah', surahId, ayahNumber, lang };
        }
      }
      return { page: 'surah', surahId };
    }
    return { page: 'quran' };
  }

  if (parts[0] === 'hadith') {
    if (parts.length === 1) return { page: 'hadith' };
    const col = decodeURIComponent(parts[1]).toLowerCase();
    if (KNOWN_HADITH_COLLECTIONS.includes(col)) {
      if (parts.length === 2) {
        return { page: 'hadith-collection', collection: col };
      }
      if (parts[2] === 'book' && parts.length >= 4) {
        const sec = Number(parts[3]);
        if (Number.isInteger(sec) && sec >= 0) {
          return { page: 'hadith-section', collection: col, section: sec };
        }
      }
      const num = Number(parts[2]);
      if (Number.isInteger(num) && num >= 1) {
        const lang = parseLang(parts[3]);
        return { page: 'hadith-number', collection: col, number: num, lang };
      }
      return { page: 'hadith-collection', collection: col };
    }
    const lang = parseLang(parts[2]);
    return { page: 'hadith-detail', id: decodeURIComponent(parts[1]), lang };
  }

  if (parts[0] === 'history') {
    if (parts.length === 1) return { page: 'history' };
    if (parts[1] === 'prophet' && parts.length >= 3) {
      const ch = parts[3] ? Number(parts[3]) : undefined;
      return {
        page: 'prophet-detail',
        slug: decodeURIComponent(parts[2]),
        chapter: ch && Number.isInteger(ch) && ch >= 1 && ch <= 6 ? ch : undefined,
      };
    }
    if (parts[1] === 'key' && parts.length >= 3) {
      return { page: 'history-key', keySlug: decodeURIComponent(parts[2]) };
    }
    if (parts[1] === 'search' && parts.length >= 3) {
      return { page: 'history-search', query: decodeURIComponent(parts.slice(2).join(' ')) };
    }
    return { page: 'history-detail', slug: decodeURIComponent(parts[1]) };
  }

  if (parts[0] === 'duas') {
    if (parts[1] === 'hisn' && parts.length >= 3) {
      const ch = Number(parts[2]);
      if (Number.isInteger(ch) && ch >= 1) {
        return { page: 'dua-hisn', chapterId: ch };
      }
    }
    if (parts.length >= 2) return { page: 'dua-detail', id: decodeURIComponent(parts[1]) };
    return { page: 'duas' };
  }

  if (parts[0] === 'durood') {
    if (parts.length >= 2) return { page: 'durood-detail', id: decodeURIComponent(parts[1]) };
    return { page: 'durood' };
  }

  if (parts[0] === 'kalmas' || parts[0] === 'kalma') {
    if (parts.length >= 2) {
      const id = Number(parts[1]);
      if (Number.isInteger(id) && id >= 1 && id <= 6) {
        return { page: 'kalma-detail', id };
      }
    }
    return { page: 'kalmas' };
  }

  if (parts[0] === 'namaz' || parts[0] === 'salah') {
    if (parts.length >= 2) {
      const sub = decodeURIComponent(parts[1]).toLowerCase();
      if (sub === 'method' || sub === 'tareeqa' || sub === 'tariqa') {
        return { page: 'namaz-method' };
      }
      if (sub === 'recitations' || sub === 'recite' || sub === 'duas' || sub === 'zikr') {
        return { page: 'namaz-recitations' };
      }
      return { page: 'namaz-detail', slug: sub };
    }
    return { page: 'namaz' };
  }

  if (parts[0] === 'tracker' || parts[0] === 'ibadat' || parts[0] === 'habits') {
    return { page: 'tracker' };
  }

  if (parts[0] === 'prayer-times' || parts[0] === 'prayers' || parts[0] === 'timings' || parts[0] === 'namaz-times' || parts[0] === 'adhan') {
    return { page: 'prayer-times' };
  }

  if (parts[0] === 'zakat' || parts[0] === 'fitra' || parts[0] === 'charity') {
    return { page: 'zakat' };
  }

  if (parts[0] === 'ramadan' || parts[0] === 'calendar' || parts[0] === 'hijri' || parts[0] === 'khatm') {
    return { page: 'ramadan' };
  }

  if (parts[0] === 'asma-ul-husna' || parts[0] === 'asma' || parts[0] === '99-names' || parts[0] === 'allah-names') {
    return { page: 'asma' };
  }

  if (parts[0] === 'masjid-finder' || parts[0] === 'masjid' || parts[0] === 'mosque' || parts[0] === 'halal') {
    return { page: 'masjid-finder' };
  }

  if (parts[0] === 'hajj-umrah' || parts[0] === 'hajj' || parts[0] === 'umrah' || parts[0] === 'tawaf') {
    return { page: 'hajj-umrah' };
  }

  if (parts[0] === 'names' || parts[0] === 'muslim-names') {
    if (parts.length >= 2) {
      return { page: 'name-detail', slug: decodeURIComponent(parts[1]).toLowerCase() };
    }
    return { page: 'names' };
  }

  if (parts[0] === 'eids' || parts[0] === 'eid' || parts[0] === 'festivals') {
    if (parts.length >= 2) {
      return { page: 'eid-detail', slug: decodeURIComponent(parts[1]).toLowerCase() };
    }
    return { page: 'eids' };
  }

  if (parts[0] === 'tasbeeh' || parts[0] === 'tasbih' || parts[0] === 'zikr' || parts[0] === 'dhikr') {
    return { page: 'tasbeeh' };
  }

  if (parts[0] === 'articles' || parts[0] === 'article') {
    if (parts.length >= 2) {
      const slug = decodeURIComponent(parts[1]).toLowerCase();
      const rawLang = parts[2]?.toLowerCase();
      const lang: 'en' | 'ur' = rawLang === 'ur' || rawLang === 'urdu' ? 'ur' : 'en';
      return { page: 'article-detail', slug, lang };
    }
    return { page: 'articles' };
  }

  if (
    parts[0] === 'youtube-ai' ||
    parts[0] === 'yt-ai' ||
    parts[0] === 'script-ai' ||
    parts[0] === 'ask-ai' ||
    parts[0] === 'ai' ||
    parts[0] === 'chat'
  ) {
    return { page: 'youtube-ai' };
  }

  if (parts[0] === 'cinema' || parts[0] === 'video-mode' || parts[0] === 'surah-video') {
    const surahId = Number(parts[1]);
    if (Number.isInteger(surahId) && surahId >= 1 && surahId <= 114) {
      return { page: 'cinema', surahId };
    }
    return { page: 'cinema', surahId: 1 };
  }

  if (parts[0] === 'bookmarks') return { page: 'bookmarks' };
  if (parts[0] === 'offline') return { page: 'offline' };

  return { page: 'home' };
}

export function routeToPath(route: Route): string {
  const langSuffix = (lang?: ViewLang) => (lang && lang !== 'all' ? `/${lang}` : '');

  switch (route.page) {
    case 'home':
      return '/';
    case 'quran':
      return '/quran';
    case 'surah':
      return `/quran/${route.surahId}`;
    case 'ayah':
      return `/quran/${route.surahId}/${route.ayahNumber}${langSuffix(route.lang)}`;
    case 'tafseer':
      return `/quran/${route.surahId}/${route.ayahNumber}/tafseer${
        route.lang === 'both' ? '' : `/${route.lang}`
      }`;
    case 'hadith':
      return '/hadith';
    case 'hadith-collection':
      return `/hadith/${encodeURIComponent(route.collection)}`;
    case 'hadith-section':
      return `/hadith/${encodeURIComponent(route.collection)}/book/${route.section}`;
    case 'hadith-number':
      return `/hadith/${encodeURIComponent(route.collection)}/${route.number}${langSuffix(route.lang)}`;
    case 'hadith-detail':
      return `/hadith/${encodeURIComponent(route.id)}${langSuffix(route.lang)}`;
    case 'history':
      return '/history';
    case 'history-detail':
      return `/history/${encodeURIComponent(route.slug)}`;
    case 'prophet-detail':
      return `/history/prophet/${encodeURIComponent(route.slug)}${route.chapter && route.chapter > 1 ? `/${route.chapter}` : ''}`;
    case 'history-key':
      return `/history/key/${encodeURIComponent(route.keySlug)}`;
    case 'history-search':
      return `/history/search/${encodeURIComponent(route.query)}`;
    case 'duas':
      return '/duas';
    case 'dua-hisn':
      return `/duas/hisn/${route.chapterId}`;
    case 'dua-detail':
      return `/duas/${encodeURIComponent(route.id)}`;
    case 'durood':
      return '/durood';
    case 'durood-detail':
      return `/durood/${encodeURIComponent(route.id)}`;
    case 'kalmas':
      return '/kalmas';
    case 'kalma-detail':
      return `/kalmas/${route.id}`;
    case 'namaz':
      return '/namaz';
    case 'namaz-method':
      return '/namaz/method';
    case 'namaz-recitations':
      return '/namaz/recitations';
    case 'namaz-detail':
      return `/namaz/${encodeURIComponent(route.slug)}`;
    case 'tracker':
      return '/tracker';
    case 'prayer-times':
      return '/prayer-times';
    case 'zakat':
      return '/zakat';
    case 'ramadan':
      return '/ramadan';
    case 'asma':
      return '/asma-ul-husna';
    case 'masjid-finder':
      return '/masjid-finder';
    case 'hajj-umrah':
      return '/hajj-umrah';
    case 'names':
      return '/names';
    case 'name-detail':
      return `/names/${encodeURIComponent(route.slug)}`;
    case 'eids':
      return '/eids';
    case 'eid-detail':
      return `/eids/${encodeURIComponent(route.slug)}`;
    case 'tasbeeh':
      return '/tasbeeh';
    case 'articles':
      return '/articles';
    case 'article-detail':
      return `/articles/${encodeURIComponent(route.slug)}/${route.lang}`;
    case 'youtube-ai':
      return '/youtube-ai';
    case 'cinema':
      return `/cinema/${route.surahId}`;
    case 'bookmarks':
      return '/bookmarks';
    case 'offline':
      return '/offline';
  }
}
