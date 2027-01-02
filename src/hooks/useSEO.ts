import { useEffect } from 'react';
import { getArticleBySlug } from '../data/articlesData';
import { DUROOD_DATA } from '../data/duroodData';
import { EIDS_DATA } from '../data/eidsData';
import { HISTORY_DATA } from '../data/historyData';
import { KALMAS_DATA } from '../data/kalmasData';
import { ALL_MUSLIM_NAMES } from '../data/muslimNamesData';
import { PRAYERS_DATA } from '../data/namazData';
import { EXTRA_PROPHETS_DATA } from '../data/extraProphetsData';
import { getProphetBySlug } from '../data/prophetsData';
import { getSurahMeta } from '../data/surahs';
import { getHadithBook } from '../lib/hadithService';
import type { Route } from '../types';

interface PageMeta {
  title: string;
  description: string;
}

const DEFAULT_TITLE = 'Noor — Quran, Hadith, Namaz, Duas, Kalmas & History';
const DEFAULT_DESCRIPTION =
  'Read the Holy Quran with Arabic, Urdu & English translation, Tafseer, audio, 9 Hadith books, 6 Kalmas, Namaz guide, Duas, 563 Muslim names & more.';

function setMetaTag(selector: string, attr: 'content' | 'href', value: string, createFn?: () => HTMLElement) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el && createFn) {
    el = createFn();
    document.head.appendChild(el);
  }
  if (el) {
    el.setAttribute(attr, value);
  }
}

function getPageMeta(route: Route): PageMeta {
  switch (route.page) {
    case 'home':
      return {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
      };
    case 'quran':
      return {
        title: 'Holy Quran — 114 Surahs in Arabic, Urdu & English | Noor',
        description:
          'Browse and listen to all 114 Surahs of the Holy Quran with Arabic script, Urdu & English translation, Tafseer, and offline reading support.',
      };
    case 'surah': {
      const s = getSurahMeta(route.surahId);
      if (!s) {
        return {
          title: `Surah ${route.surahId} — Quran | Noor`,
          description: DEFAULT_DESCRIPTION,
        };
      }
      return {
        title: `Surah ${s.englishName} (${s.urduName}) — Read & Listen | Noor`,
        description: `Read Surah ${s.englishName} (${s.englishNameTranslation}) — ${s.numberOfAyahs} ayats, ${s.revelationType}. Arabic text, Urdu & English translation, audio recitation & Tafseer.`,
      };
    }
    case 'ayah': {
      const s = getSurahMeta(route.surahId);
      const surahLabel = s ? `Surah ${s.englishName}` : `Surah ${route.surahId}`;
      return {
        title: `${surahLabel} Ayat ${route.ayahNumber} — AR, UR & EN | Noor`,
        description: `Read ${surahLabel} (${route.surahId}:${route.ayahNumber}) with Arabic text, Urdu & English translation, transliteration, audio recitation, and Tafseer.`,
      };
    }
    case 'tafseer': {
      const s = getSurahMeta(route.surahId);
      const surahLabel = s ? `Surah ${s.englishName}` : `Surah ${route.surahId}`;
      return {
        title: `Tafseer ${surahLabel} ${route.surahId}:${route.ayahNumber} | Noor`,
        description: `Read authentic Urdu and English Tafseer for ${surahLabel} Ayat ${route.ayahNumber} (${route.surahId}:${route.ayahNumber}) on Noor.`,
      };
    }
    case 'hadith':
      return {
        title: 'Hadith Collections — 9 Authentic Books (36,000+) | Noor',
        description:
          'Explore Sahih al-Bukhari, Sahih Muslim, Tirmidhi, Abu Dawud, Nasai, Ibn Majah, Muwatta Malik, Nawawi 40 & Hadith Qudsi in Arabic, Urdu & English.',
      };
    case 'hadith-collection': {
      const book = getHadithBook(route.collection);
      const label = book ? book.name : route.collection;
      return {
        title: `${label} — Read in Arabic, Urdu & English | Noor`,
        description: book
          ? `${book.description} Browse ${book.totalHadiths.toLocaleString()} authentic hadiths from ${book.name}.`
          : `Browse authentic hadiths from ${label} in Arabic, Urdu, and English on Noor.`,
      };
    }
    case 'hadith-section': {
      const book = getHadithBook(route.collection);
      const label = book ? book.shortName : route.collection;
      return {
        title: `${label} Book ${route.section} — Hadiths | Noor`,
        description: `Read Book ${route.section} of ${book?.name ?? route.collection} with Arabic, Urdu & English translations on Noor.`,
      };
    }
    case 'hadith-number': {
      const book = getHadithBook(route.collection);
      const label = book ? book.name : route.collection;
      return {
        title: `${label} Hadith ${route.number} | Noor`,
        description: `Read ${label} Hadith #${route.number} in Arabic, Urdu, and English translation with reference and sharing on Noor.`,
      };
    }
    case 'hadith-detail':
      return {
        title: `Hadith Details — Noor Islamic Library`,
        description: 'Read authentic prophetic hadith with Arabic text, Urdu & English translation, and lesson on Noor.',
      };
    case 'history':
      return {
        title: 'Islamic History & 35 Prophets & Honored Figures | Noor',
        description:
          'Read multi-page life stories of the 25 Quranic Prophets and 10 honored figures from authentic Tafseer alongside key milestones of Islamic civilization.',
      };
    case 'history-detail': {
      const topic = HISTORY_DATA.find((t) => t.slug === route.slug);
      return {
        title: topic ? `${topic.title} — Islamic History | Noor` : 'Islamic History | Noor',
        description: topic
          ? topic.summary
          : 'Explore pivotal events and scholarly heritage in Islamic history on Noor.',
      };
    }
    case 'prophet-detail': {
      const prophet =
        getProphetBySlug(route.slug) ||
        EXTRA_PROPHETS_DATA.find((p) => p.slug === route.slug);
      const chapterSuffix = route.chapter && route.chapter > 1 ? ` (Page ${route.chapter}/6)` : '';
      return {
        title: prophet ? `${prophet.nameEn}${chapterSuffix} — Story & Lessons | Noor` : 'Prophet Story | Noor',
        description: prophet
          ? prophet.summaryEn
          : 'Read authentic stories and Quranic lessons from the lives of the Prophets (AS) on Noor.',
      };
    }
    case 'history-key':
      return {
        title: `${route.keySlug.replace(/-/g, ' ')} — Islamic History | Noor`,
        description: `Explore history notes, Quranic connections, and prophets associated with ${route.keySlug.replace(/-/g, ' ')} on Noor.`,
      };
    case 'history-search':
      return {
        title: `History Search: ${route.query} | Noor`,
        description: `Search results across Islamic history and the stories of the 25 Prophets for "${route.query}" on Noor.`,
      };
    case 'duas':
      return {
        title: 'Duas & Hisn al-Muslim — 1,000+ Daily Supplications | Noor',
        description:
          'Read daily Masnoon Duas, Hisn al-Muslim chapters, morning & evening adhkar, healing prayers, and supplications in Arabic, Urdu & English.',
      };
    case 'dua-hisn':
      return {
        title: `Hisn al-Muslim Chapter ${route.chapterId} — Duas | Noor`,
        description: `Read authentic supplications from Hisn al-Muslim Chapter ${route.chapterId} with Arabic text, transliteration, Urdu & English translations.`,
      };
    case 'dua-detail':
      return {
        title: 'Masnoon Dua — Arabic, Urdu & English | Noor',
        description: 'Read authentic daily Dua with Arabic text, transliteration, Urdu & English translation, and repetition guidance on Noor.',
      };
    case 'durood':
      return {
        title: 'Durood & Salawat — 24 Authentic & Classical Blessings | Noor',
        description:
          'Read Durood Ibrahim, Durood Taj, Durood Tunajjina, and 21 more authentic and classical Salawat upon Prophet Muhammad ﷺ with Arabic, Urdu, English & counter.',
      };
    case 'durood-detail': {
      const d = DUROOD_DATA.find((item) => item.id === route.id);
      return {
        title: d ? `${d.titleEn} — Durood & Salawat | Noor` : 'Durood Shareef | Noor',
        description: d
          ? `${d.virtueEn} Read with Arabic, transliteration, Urdu & English translation.`
          : 'Read authentic Durood Shareef with Urdu and English translation on Noor.',
      };
    }
    case 'kalmas':
      return {
        title: '6 Kalmas of Islam — Audio, Urdu & English | Noor',
        description:
          'Learn all 6 Kalmas of Islam (Tayyabah, Shahadat, Tamjeed, Tawheed, Istighfar, Radd-e-Kufr) with Arabic audio, Urdu & English translations.',
      };
    case 'kalma-detail': {
      const k = KALMAS_DATA.find((item) => item.id === route.id);
      return {
        title: k ? `${k.titleEn} (${k.titleUr}) | Noor` : `Kalma ${route.id} | Noor`,
        description: k
          ? `${k.significanceEn} Arabic, transliteration, audio, Urdu & English translation.`
          : 'Read and listen to the 6 Kalmas of Islam with Urdu and English translation on Noor.',
      };
    }
    case 'namaz':
      return {
        title: 'Namaz Guide — 14 Prayers, Method & Recitations | Noor',
        description:
          'Complete Salah guide covering Farz, Wajib, Sunnah, Nafl & Janazah prayers, 9-step Namaz method, rakat tables, and full Arabic recitations.',
      };
    case 'namaz-method':
      return {
        title: 'How to Pray Namaz — 9-Step Method & Rakats | Noor',
        description:
          'Step-by-step Namaz (Salah) guide with 9 clear postures, 2/3/4 Rakat flows, Arabic text, transliteration, Urdu & English instructions.',
      };
    case 'namaz-recitations':
      return {
        title: 'Namaz Recitations — Thana, Tashahhud, Qunut & Duas | Noor',
        description:
          'Complete collection of Namaz recitations including Thana, Surah Fatihah, Tasbeeh, At-Tahiyyat, Durood Ibrahim, Dua Masura, Qunut & Janazah Dua.',
      };
    case 'namaz-detail': {
      const p = PRAYERS_DATA.find((item) => item.slug === route.slug);
      return {
        title: p ? `${p.nameEn} (${p.nameUr}) — Namaz Guide | Noor` : 'Prayer Guide | Noor',
        description: p
          ? `${p.purposeEn} Learn ${p.nameEn} (${p.obligation}) rakat breakdown, timings, method, and virtues.`
          : 'Learn how to perform daily and special Islamic prayers step by step on Noor.',
      };
    }
    case 'tracker':
      return {
        title: 'Daily Ibadat & Habit Tracker — Namaz, Quran & Azkar | Noor',
        description:
          'Track your 5 daily prayers, Quran reading goal, morning/evening Azkar, Tasbeeh, and custom Islamic habits with streaks and 7-day history.',
      };
    case 'prayer-times':
      return {
        title: 'Live Prayer Times Worldwide — Asia, Europe & Global | Noor',
        description:
          'Accurate city-wise Fajr, Dhuhr, Asr, Maghrib, and Isha timings worldwide with countdown timer, Hanafi/Shafi options, and major calculation methods.',
      };
    case 'zakat':
      return {
        title: 'Zakat & Fitra Calculator — PKR, INR, EUR, GBP, USD | Noor',
        description:
          'Calculate annual Zakat (2.5%) and Fitra accurately with Gold/Silver Nisab and multi-currency support for Asia, Europe, and worldwide.',
      };
    case 'ramadan':
      return {
        title: 'Ramadan & Hijri Calendar — Khatm-e-Quran & Sunnah Fasts | Noor',
        description:
          'Hijri calendar with moon-sighting adjustment, Ramadan countdown, Monday/Thursday & Ayyam-e-Beed fasting reminders, Sehri/Iftar duas, and 30-Juz plan.',
      };
    case 'asma':
      return {
        title: '99 Names of Allah (Asma-ul-Husna) — Meanings & Audio | Noor',
        description:
          'Read, search, listen, and reflect on all 99 beautiful Names of Allah with Arabic calligraphy, transliteration, English & Urdu meanings.',
      };
    case 'masjid-finder':
      return {
        title: 'Nearby Masjid & Halal Food Finder Worldwide | Noor',
        description:
          'Discover nearby mosques and halal restaurants across Asia, Europe, and worldwide with instant distance sorting and map directions.',
      };
    case 'hajj-umrah':
      return {
        title: 'Hajj & Umrah Step-by-Step Guide & Tawaf Counter | Noor',
        description:
          'Complete Umrah and 5-day Hajj guide with Ihram checklist, interactive 7-round Tawaf & Sa’i counter, and authentic duas.',
      };
    case 'names':
      return {
        title: '563 Muslim Baby Names — Boy & Girl Meanings | Noor',
        description:
          'Browse 296 Muslim boy names and 267 girl names with Arabic script, Urdu & English meanings, pronunciation audio, A–Z filter, and search.',
      };
    case 'name-detail': {
      const n = ALL_MUSLIM_NAMES.find((item) => item.slug === route.slug);
      return {
        title: n ? `${n.nameEn} (${n.nameUr}) Meaning — Muslim Name | Noor` : 'Muslim Name Meaning | Noor',
        description: n
          ? `${n.nameEn} (${n.arabic}) is a Muslim ${n.gender} name meaning "${n.meaningEn}". Urdu meaning: ${n.meaningUr}.`
          : 'Discover the Arabic script, Urdu & English meanings of Muslim baby names on Noor.',
      };
    }
    case 'eids':
      return {
        title: 'Eids & Blessed Islamic Days — Guide & Sunnahs | Noor',
        description:
          'Learn about Eid al-Fitr, Eid al-Adha, Jumuah, Laylatul Qadr, Shab-e-Barat, Shab-e-Meraj, Eid Milad-un-Nabi & Ashura with duas and virtues.',
      };
    case 'eid-detail': {
      const e = EIDS_DATA.find((item) => item.slug === route.slug);
      return {
        title: e ? `${e.nameEn} (${e.nameUr}) — Guide & Duas | Noor` : 'Blessed Islamic Day | Noor',
        description: e ? e.meaningEn : 'Learn significance, history, Sunnah practices, and duas for blessed Islamic occasions on Noor.',
      };
    }
    case 'tasbeeh':
      return {
        title: 'Digital Tasbeeh Counter — Zikr & Daily Totals | Noor',
        description:
          'Count SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah & Durood Shareef with circular progress ring, vibration, undo & saved daily totals.',
      };
    case 'articles':
      return {
        title: 'Islamic Science & Reflection Articles (English & اردو) | Noor',
        description:
          'Permanent bilingual archive of daily Islamic articles covering the Quran, Hadith, universe, human hormones, sleep, fasting, healing, and oceans in separate English and Urdu pages.',
      };
    case 'article-detail': {
      const art = getArticleBySlug(route.slug);
      if (!art) {
        return {
          title: 'Islamic Article | Noor',
          description: DEFAULT_DESCRIPTION,
        };
      }
      const v = art[route.lang];
      return {
        title: v.seoTitle,
        description: v.seoDescription,
      };
    }
    case 'youtube-ai':
      return {
        title: 'Islamic YouTube Script AI Studio — A-to-Z Generator | Noor',
        description:
          'Generate complete A-to-Z Islamic YouTube scripts from title and word count: hooks, B-roll cues, thumbnails, SEO titles, descriptions, tags, and follow-up chat.',
      };
    case 'cinema': {
      const s = getSurahMeta(route.surahId);
      const label = s ? `Surah ${s.englishName}` : `Surah ${route.surahId}`;
      return {
        title: `${label} Video Recording Mode (16:9 & Shorts) | Noor`,
        description: `Record peaceful ${label} recitation videos with synced Arabic, Urdu, and English subtitles in 16:9 YouTube or 9:16 Shorts format.`,
      };
    }
    case 'bookmarks':
      return {
        title: 'My Bookmarks & Saved Notes | Noor',
        description: 'Access your bookmarked Surahs, Ayats, Hadiths, Duas, Kalmas, Namaz guides, and Muslim names saved locally on your device.',
      };
    case 'offline':
      return {
        title: 'Offline Library — Downloaded Surahs & Audio | Noor',
        description: 'Manage your offline Quran Surahs and cached Islamic reading content for uninterrupted access without internet.',
      };
  }
}

export function useSEO(route: Route) {
  useEffect(() => {
    const meta = getPageMeta(route);
    document.title = meta.title;

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    setMetaTag('meta[name="description"]', 'content', meta.description, () => {
      const el = document.createElement('meta');
      el.name = 'description';
      return el;
    });
    setMetaTag('meta[property="og:title"]', 'content', meta.title, () => {
      const el = document.createElement('meta');
      el.setAttribute('property', 'og:title');
      return el;
    });
    setMetaTag('meta[property="og:description"]', 'content', meta.description, () => {
      const el = document.createElement('meta');
      el.setAttribute('property', 'og:description');
      return el;
    });
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl, () => {
      const el = document.createElement('meta');
      el.setAttribute('property', 'og:url');
      return el;
    });
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title, () => {
      const el = document.createElement('meta');
      el.name = 'twitter:title';
      return el;
    });
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description, () => {
      const el = document.createElement('meta');
      el.name = 'twitter:description';
      return el;
    });
    setMetaTag('link[rel="canonical"]', 'href', canonicalUrl, () => {
      const el = document.createElement('link');
      el.rel = 'canonical';
      return el;
    });
  }, [route]);
}
