import { HADITH_DATA } from '../data/hadithData';

const BASE = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1';
const DB_NAME = 'noor-hadith-offline';
const STORE_SECTIONS = 'sections';
const STORE_INFO = 'info';
const DB_VERSION = 1;

export interface HadithBookMeta {
  slug: string;
  name: string;
  shortName: string;
  arabicName: string;
  urduName: string;
  compiler: string;
  totalHadiths: number;
  totalSections: number;
  hasUrdu: boolean;
  description: string;
}

export const HADITH_BOOKS: HadithBookMeta[] = [
  {
    slug: 'bukhari',
    name: 'Sahih al-Bukhari',
    shortName: 'Bukhari',
    arabicName: 'صحيح البخاري',
    urduName: 'صحیح بخاری',
    compiler: 'Imam Muhammad al-Bukhari',
    totalHadiths: 7563,
    totalSections: 97,
    hasUrdu: true,
    description: 'The most authentic collection of prophetic traditions compiled across 97 books.',
  },
  {
    slug: 'muslim',
    name: 'Sahih Muslim',
    shortName: 'Muslim',
    arabicName: 'صحيح مسلم',
    urduName: 'صحیح مسلم',
    compiler: 'Imam Muslim ibn al-Hajjaj',
    totalHadiths: 7563,
    totalSections: 56,
    hasUrdu: true,
    description: 'Renowned for meticulous chains of transmission and well-organized chapters.',
  },
  {
    slug: 'tirmidhi',
    name: 'Jami\' at-Tirmidhi',
    shortName: 'Tirmidhi',
    arabicName: 'جامع الترمذي',
    urduName: 'جامع ترمذی',
    compiler: 'Imam Abu Isa at-Tirmidhi',
    totalHadiths: 3956,
    totalSections: 49,
    hasUrdu: true,
    description: 'Distinguished by scholarly commentary, grading, and character-focused chapters.',
  },
  {
    slug: 'abudawud',
    name: 'Sunan Abi Dawud',
    shortName: 'Abu Dawud',
    arabicName: 'سنن أبي داود',
    urduName: 'سنن ابو داؤد',
    compiler: 'Imam Abu Dawud al-Sijistani',
    totalHadiths: 5274,
    totalSections: 43,
    hasUrdu: true,
    description: 'A foundational collection focusing on daily rulings, worship, and manners.',
  },
  {
    slug: 'nasai',
    name: 'Sunan an-Nasa\'i',
    shortName: 'Nasa\'i',
    arabicName: 'سنن النسائي',
    urduName: 'سنن نسائی',
    compiler: 'Imam Ahmad an-Nasa\'i',
    totalHadiths: 5758,
    totalSections: 51,
    hasUrdu: true,
    description: 'Praised for strict authentication standards across rituals and jurisprudence.',
  },
  {
    slug: 'ibnmajah',
    name: 'Sunan Ibn Majah',
    shortName: 'Ibn Majah',
    arabicName: 'سنن ابن ماجه',
    urduName: 'سنن ابن ماجہ',
    compiler: 'Imam Ibn Majah al-Qazwini',
    totalHadiths: 4341,
    totalSections: 37,
    hasUrdu: true,
    description: 'The sixth canonical book (Kutub as-Sittah), rich in practical daily wisdom.',
  },
  {
    slug: 'malik',
    name: 'Muwatta Malik',
    shortName: 'Muwatta',
    arabicName: 'موطأ مالك',
    urduName: 'مؤطا امام مالک',
    compiler: 'Imam Malik ibn Anas',
    totalHadiths: 1858,
    totalSections: 61,
    hasUrdu: true,
    description: 'One of the earliest compilations of Hadith and the lived practice of Madinah.',
  },
  {
    slug: 'nawawi',
    name: '40 Hadith Nawawi',
    shortName: 'Nawawi',
    arabicName: 'الأربعون النووية',
    urduName: 'اربعین نووی',
    compiler: 'Imam Yahya an-Nawawi',
    totalHadiths: 42,
    totalSections: 1,
    hasUrdu: false,
    description: 'Essential 42 narrations summarizing the core foundations of Islamic faith.',
  },
  {
    slug: 'qudsi',
    name: '40 Hadith Qudsi',
    shortName: 'Qudsi',
    arabicName: 'الأحاديث القدسية',
    urduName: 'احادیث قدسیہ',
    compiler: 'Sacred Narrations',
    totalHadiths: 40,
    totalSections: 1,
    hasUrdu: false,
    description: 'Sacred traditions where the meaning comes from Allah conveyed by the Prophet ﷺ.',
  },
];

export const TOTAL_HADITH_COUNT = HADITH_BOOKS.reduce((sum, b) => sum + b.totalHadiths, 0);

export function getHadithBook(slug: string): HadithBookMeta | undefined {
  return HADITH_BOOKS.find((b) => b.slug === slug);
}

export interface HadithSectionSummary {
  sectionNumber: number;
  title: string;
  firstHadith: number;
  lastHadith: number;
  count: number;
}

export interface RemoteHadithEntry {
  collection: string;
  collectionName: string;
  hadithNumber: number;
  arabicNumber?: number;
  sectionNumber?: number;
  sectionTitle?: string;
  arabic: string;
  english: string;
  urdu: string;
  grades: { name: string; grade: string }[];
  bookRef?: number;
  hadithRef?: number;
}

export interface CachedSectionPayload {
  key: string; // `${collection}:${section}`
  collection: string;
  section: number;
  title: string;
  hadiths: RemoteHadithEntry[];
  savedAt: number;
}

interface RawApiHadith {
  hadithnumber: number;
  arabicnumber?: number;
  text?: string;
  grades?: { name: string; grade: string }[];
  reference?: { book?: number; hadith?: number };
}

interface RawApiResponse {
  metadata?: {
    name?: string;
    section?: Record<string, string>;
    section_detail?: Record<string, { hadithnumber_first: number; hadithnumber_last: number }>;
  };
  hadiths?: RawApiHadith[];
}

interface RawInfoJson {
  [collection: string]: {
    metadata?: {
      last_hadithnumber?: number;
      sections?: Record<string, string>;
      section_details?: Record<string, { hadithnumber_first: number; hadithnumber_last: number }>;
    };
  };
}

let cachedInfoMap: RawInfoJson | null = null;
const sectionMemCache = new Map<string, CachedSectionPayload>();
const singleMemCache = new Map<string, RemoteHadithEntry>();

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_SECTIONS)) {
        db.createObjectStore(STORE_SECTIONS, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_INFO)) {
        db.createObjectStore(STORE_INFO, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGetSection(key: string): Promise<CachedSectionPayload | null> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SECTIONS, 'readonly');
      const req = tx.objectStore(STORE_SECTIONS).get(key);
      req.onsuccess = () => resolve((req.result as CachedSectionPayload) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function idbPutSection(payload: CachedSectionPayload): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SECTIONS, 'readwrite');
      tx.objectStore(STORE_SECTIONS).put(payload);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore IDB errors
  }
}

export async function deleteOfflineHadithSection(collection: string, section: number): Promise<void> {
  try {
    const key = `${collection}:${section}`;
    sectionMemCache.delete(key);
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SECTIONS, 'readwrite');
      tx.objectStore(STORE_SECTIONS).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export async function listOfflineHadithSections(): Promise<CachedSectionPayload[]> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SECTIONS, 'readonly');
      const req = tx.objectStore(STORE_SECTIONS).getAll();
      req.onsuccess = () => resolve((req.result as CachedSectionPayload[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function loadAllInfo(): Promise<RawInfoJson> {
  if (cachedInfoMap) return cachedInfoMap;

  try {
    const db = await openDB();
    const stored = await new Promise<{ id: string; data: RawInfoJson } | undefined>((resolve) => {
      const tx = db.transaction(STORE_INFO, 'readonly');
      const req = tx.objectStore(STORE_INFO).get('all-info');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(undefined);
    });
    if (stored?.data && !navigator.onLine) {
      cachedInfoMap = stored.data;
      return stored.data;
    }
  } catch {
    // Proceed to fetch
  }

  const res = await fetch(`${BASE}/info.json`);
  if (!res.ok) throw new Error('Failed to load Hadith collection index');
  const data = (await res.json()) as RawInfoJson;
  cachedInfoMap = data;

  try {
    const db = await openDB();
    const tx = db.transaction(STORE_INFO, 'readwrite');
    tx.objectStore(STORE_INFO).put({ id: 'all-info', data, savedAt: Date.now() });
  } catch {
    // Ignore
  }
  return data;
}

export async function fetchCollectionSections(slug: string): Promise<{
  lastHadithNumber: number;
  sections: HadithSectionSummary[];
}> {
  const book = getHadithBook(slug);
  const info = await loadAllInfo();
  const col = info[slug]?.metadata;
  const sectionsObj = col?.sections ?? {};
  const detailsObj = col?.section_details ?? {};

  const sections: HadithSectionSummary[] = Object.keys(sectionsObj)
    .map((k) => Number(k))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b)
    .map((num) => {
      const title = (sectionsObj[String(num)] || '').trim();
      const det = detailsObj[String(num)];
      const first = det?.hadithnumber_first ?? 0;
      const last = det?.hadithnumber_last ?? 0;
      const count = last >= first && first > 0 ? last - first + 1 : 0;
      return {
        sectionNumber: num,
        title: title || (num === 0 ? 'Introduction' : `Book ${num}`),
        firstHadith: first,
        lastHadith: last,
        count,
      };
    })
    .filter((s) => !(s.sectionNumber === 0 && s.count === 0 && !sectionsObj['0']));

  return {
    lastHadithNumber: col?.last_hadithnumber ?? book?.totalHadiths ?? 1,
    sections,
  };
}

async function fetchJsonSafe(url: string): Promise<RawApiResponse | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return (await res.json()) as RawApiResponse;
  } catch {
    return null;
  }
}

export async function fetchHadithSection(
  slug: string,
  sectionNumber: number,
  forceNetwork = false
): Promise<CachedSectionPayload> {
  const key = `${slug}:${sectionNumber}`;
  const book = getHadithBook(slug);
  if (!book) throw new Error('Collection not found');

  if (!forceNetwork && sectionMemCache.has(key)) {
    return sectionMemCache.get(key)!;
  }

  if (!forceNetwork) {
    const offline = await idbGetSection(key);
    if (offline && offline.hadiths.length > 0) {
      sectionMemCache.set(key, offline);
      return offline;
    }
  }

  const [eng, ara, urd] = await Promise.all([
    fetchJsonSafe(`${BASE}/editions/eng-${slug}/sections/${sectionNumber}.min.json`),
    fetchJsonSafe(`${BASE}/editions/ara-${slug}/sections/${sectionNumber}.min.json`),
    book.hasUrdu
      ? fetchJsonSafe(`${BASE}/editions/urd-${slug}/sections/${sectionNumber}.min.json`)
      : Promise.resolve(null),
  ]);

  if (!eng?.hadiths && !ara?.hadiths && !urd?.hadiths) {
    const fallback = await idbGetSection(key);
    if (fallback) return fallback;
    throw new Error('Could not load this Hadith chapter.');
  }

  const engMap = new Map<number, RawApiHadith>();
  const araMap = new Map<number, RawApiHadith>();
  const urdMap = new Map<number, RawApiHadith>();
  const numberSet = new Set<number>();

  for (const h of eng?.hadiths ?? []) {
    engMap.set(h.hadithnumber, h);
    numberSet.add(h.hadithnumber);
  }
  for (const h of ara?.hadiths ?? []) {
    araMap.set(h.hadithnumber, h);
    numberSet.add(h.hadithnumber);
  }
  for (const h of urd?.hadiths ?? []) {
    urdMap.set(h.hadithnumber, h);
    numberSet.add(h.hadithnumber);
  }

  const sectionTitle =
    eng?.metadata?.section?.[String(sectionNumber)] ||
    urd?.metadata?.section?.[String(sectionNumber)] ||
    (sectionNumber === 0 ? 'Introduction' : `Book ${sectionNumber}`);

  const hadiths: RemoteHadithEntry[] = Array.from(numberSet)
    .sort((a, b) => a - b)
    .map((num) => {
      const e = engMap.get(num);
      const a = araMap.get(num);
      const u = urdMap.get(num);
      return {
        collection: slug,
        collectionName: book.name,
        hadithNumber: num,
        arabicNumber: a?.arabicnumber ?? e?.arabicnumber,
        sectionNumber,
        sectionTitle,
        arabic: (a?.text ?? '').trim(),
        english: (e?.text ?? '').trim(),
        urdu: (u?.text ?? '').trim(),
        grades: e?.grades ?? a?.grades ?? [],
        bookRef: e?.reference?.book ?? a?.reference?.book,
        hadithRef: e?.reference?.hadith ?? a?.reference?.hadith,
      };
    });

  const payload: CachedSectionPayload = {
    key,
    collection: slug,
    section: sectionNumber,
    title: sectionTitle,
    hadiths,
    savedAt: Date.now(),
  };
  sectionMemCache.set(key, payload);
  return payload;
}

export async function saveHadithSectionOffline(
  slug: string,
  sectionNumber: number
): Promise<CachedSectionPayload> {
  const payload = await fetchHadithSection(slug, sectionNumber, true);
  await idbPutSection({ ...payload, savedAt: Date.now() });
  return payload;
}

export async function fetchSingleHadith(
  slug: string,
  hadithNumber: number
): Promise<RemoteHadithEntry> {
  const book = getHadithBook(slug);
  if (!book) throw new Error('Collection not found');

  const cacheKey = `${slug}:${hadithNumber}`;
  if (singleMemCache.has(cacheKey)) {
    return singleMemCache.get(cacheKey)!;
  }

  // Check if present inside any cached offline section
  const sections = await listOfflineHadithSections();
  for (const s of sections) {
    if (s.collection === slug) {
      const found = s.hadiths.find((h) => h.hadithNumber === hadithNumber);
      if (found) {
        singleMemCache.set(cacheKey, found);
        return found;
      }
    }
  }

  const [eng, ara, urd] = await Promise.all([
    fetchJsonSafe(`${BASE}/editions/eng-${slug}/${hadithNumber}.min.json`),
    fetchJsonSafe(`${BASE}/editions/ara-${slug}/${hadithNumber}.min.json`),
    book.hasUrdu
      ? fetchJsonSafe(`${BASE}/editions/urd-${slug}/${hadithNumber}.min.json`)
      : Promise.resolve(null),
  ]);

  const e = eng?.hadiths?.[0];
  const a = ara?.hadiths?.[0];
  const u = urd?.hadiths?.[0];

  if (!e && !a && !u) {
    // Fallback to curated bundled dataset if matching slug + number
    const bundled = HADITH_DATA.find(
      (h) => h.collectionSlug === slug && Number(h.number) === hadithNumber
    );
    if (bundled) {
      return {
        collection: slug,
        collectionName: book.name,
        hadithNumber,
        sectionTitle: bundled.book,
        arabic: bundled.arabic,
        english: bundled.english,
        urdu: bundled.urdu,
        grades: [{ name: 'Grade', grade: bundled.grade }],
      };
    }
    throw new Error(`Hadith #${hadithNumber} could not be loaded.`);
  }

  const secEntries = Object.entries(eng?.metadata?.section ?? ara?.metadata?.section ?? {});
  const secNum = secEntries.length > 0 ? Number(secEntries[0][0]) : undefined;
  const secTitle = secEntries.length > 0 ? secEntries[0][1] : undefined;

  const entry: RemoteHadithEntry = {
    collection: slug,
    collectionName: book.name,
    hadithNumber,
    arabicNumber: a?.arabicnumber ?? e?.arabicnumber,
    sectionNumber: Number.isFinite(secNum) ? secNum : undefined,
    sectionTitle: secTitle,
    arabic: (a?.text ?? '').trim(),
    english: (e?.text ?? '').trim(),
    urdu: (u?.text ?? '').trim(),
    grades: e?.grades ?? a?.grades ?? [],
    bookRef: e?.reference?.book ?? a?.reference?.book,
    hadithRef: e?.reference?.hadith ?? a?.reference?.hadith,
  };

  singleMemCache.set(cacheKey, entry);
  return entry;
}
