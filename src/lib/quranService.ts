import { BUNDLED_SURAHS, findBundledAyah } from '../data/bundledQuran';
import { getSurahMeta } from '../data/surahs';
import type { AyahData, SurahContent } from '../types';
import { getSurahOffline, saveSurahOffline } from './offlineStore';

const memoryCache = new Map<number, SurahContent>();

interface AlQuranAyah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda?: boolean | { id: number };
}

interface AlQuranEdition {
  identifier: string;
  ayahs: AlQuranAyah[];
}

export async function fetchSurah(surahId: number, forceNetwork = false): Promise<SurahContent> {
  const meta = getSurahMeta(surahId);
  if (!meta) {
    throw new Error(`Surah ${surahId} not found`);
  }

  if (!forceNetwork && memoryCache.has(surahId)) {
    return memoryCache.get(surahId)!;
  }

  // Check IndexedDB offline storage first
  if (!forceNetwork) {
    const offline = await getSurahOffline(surahId);
    if (offline && offline.ayahs.length === meta.numberOfAyahs) {
      memoryCache.set(surahId, offline);
      return offline;
    }
  }

  // Try fetching full 4-edition Surah from AlQuran Cloud API
  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahId}/editions/quran-uthmani,en.sahih,ur.jalandhry,en.transliteration`
    );
    if (!res.ok) throw new Error('Network error');
    const json = (await res.json()) as { code: number; data: AlQuranEdition[] };
    if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < 3) {
      throw new Error('Malformed Quran API response');
    }

    const arEd = json.data.find((e) => e.identifier === 'quran-uthmani') ?? json.data[0];
    const enEd = json.data.find((e) => e.identifier === 'en.sahih') ?? json.data[1];
    const urEd = json.data.find((e) => e.identifier === 'ur.jalandhry') ?? json.data[2];
    const trEd = json.data.find((e) => e.identifier === 'en.transliteration') ?? json.data[3];

    const ayahs: AyahData[] = arEd.ayahs.map((ar, idx) => {
      const bundledMatch = findBundledAyah(surahId, ar.numberInSurah);
      return {
        number: ar.number,
        numberInSurah: ar.numberInSurah,
        arabic: ar.text,
        english: enEd?.ayahs[idx]?.text ?? bundledMatch?.english ?? '',
        urdu: urEd?.ayahs[idx]?.text ?? bundledMatch?.urdu ?? '',
        transliteration: trEd?.ayahs[idx]?.text ?? bundledMatch?.transliteration ?? '',
        juz: ar.juz,
        manzil: ar.manzil,
        page: ar.page,
        ruku: ar.ruku,
        hizbQuarter: ar.hizbQuarter,
        sajda: Boolean(ar.sajda),
        reflection: bundledMatch?.reflection,
      };
    });

    const content: SurahContent = {
      meta,
      ayahs,
      source: 'network',
    };
    memoryCache.set(surahId, content);
    return content;
  } catch (err) {
    // Graceful offline fallback to bundled Surah if present
    if (BUNDLED_SURAHS[surahId]) {
      memoryCache.set(surahId, BUNDLED_SURAHS[surahId]);
      return BUNDLED_SURAHS[surahId];
    }
    throw err;
  }
}

export async function downloadSurahForOffline(surahId: number): Promise<SurahContent> {
  const bundled = BUNDLED_SURAHS[surahId];
  let content: SurahContent;
  try {
    content = await fetchSurah(surahId, true);
  } catch (err) {
    if (bundled) {
      content = bundled;
    } else {
      throw err;
    }
  }
  await saveSurahOffline(content);
  const saved: SurahContent = { ...content, source: 'offline', savedAt: Date.now() };
  memoryCache.set(surahId, saved);
  return saved;
}
