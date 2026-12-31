export interface TafsirEdition {
  slug: string;
  name: string;
  author: string;
  lang: 'english' | 'urdu';
}

export const ENGLISH_TAFSIR_EDITIONS: TafsirEdition[] = [
  {
    slug: 'en-tafisr-ibn-kathir',
    name: 'Tafsir Ibn Kathir',
    author: 'Hafiz Ibn Kathir',
    lang: 'english',
  },
  {
    slug: 'en-tafsir-maarif-ul-quran',
    name: 'Maarif-ul-Quran',
    author: 'Mufti Muhammad Shafi',
    lang: 'english',
  },
  {
    slug: 'en-al-jalalayn',
    name: 'Tafsir al-Jalalayn',
    author: 'Al-Mahalli & As-Suyuti',
    lang: 'english',
  },
  {
    slug: 'en-tazkirul-quran',
    name: 'Tazkirul Quran',
    author: 'Maulana Wahiduddin Khan',
    lang: 'english',
  },
];

export const URDU_TAFSIR_EDITIONS: TafsirEdition[] = [
  {
    slug: 'ur-tafseer-ibn-e-kaseer',
    name: 'تفسیر ابنِ کثیر',
    author: 'حافظ ابن کثیرؒ',
    lang: 'urdu',
  },
  {
    slug: 'ur-tafsir-bayan-ul-quran',
    name: 'بیان القرآن',
    author: 'ڈاکٹر اسرار احمدؒ',
    lang: 'urdu',
  },
  {
    slug: 'ur-tafsir-as-saadi-urdu',
    name: 'تفسیر السعدی',
    author: 'شیخ عبدالرحمٰن السعدیؒ',
    lang: 'urdu',
  },
  {
    slug: 'ur-tazkirul-quran',
    name: 'تذکیر القرآن',
    author: 'مولانا وحید الدین خان',
    lang: 'urdu',
  },
];

export interface TafsirResult {
  slug: string;
  surah: number;
  ayah: number;
  text: string;
}

const memCache = new Map<string, TafsirResult>();

const DB_NAME = 'noor-tafsir-offline';
const STORE_NAME = 'entries';

function openDB(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readCache(key: string): Promise<TafsirResult | null> {
  if (memCache.has(key)) return memCache.get(key)!;
  const db = await openDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => {
        const val = req.result as TafsirResult | undefined;
        if (val) memCache.set(key, val);
        resolve(val ?? null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeCache(key: string, val: TafsirResult): Promise<void> {
  memCache.set(key, val);
  const db = await openDB();
  if (!db) return;
  try {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(val, key);
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchAyahTafsir(
  slug: string,
  surahId: number,
  ayahNumber: number
): Promise<TafsirResult> {
  const key = `${slug}:${surahId}:${ayahNumber}`;
  const cached = await readCache(key);
  if (cached) return cached;

  const url = `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${slug}/${surahId}/${ayahNumber}.json`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Tafsir unavailable (${res.status})`);
  }
  const data = (await res.json()) as { text?: string; surah?: number; ayah?: number };
  const result: TafsirResult = {
    slug,
    surah: data.surah ?? surahId,
    ayah: data.ayah ?? ayahNumber,
    text: (data.text ?? '').trim(),
  };
  await writeCache(key, result);
  return result;
}
