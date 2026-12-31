export interface HisnDuaItem {
  id: number;
  arabic: string;
  transliteration: string;
  english: string;
  repeat: number;
}

export interface HisnChapter {
  id: number;
  title: string;
  duas: HisnDuaItem[];
}

interface RawHisnChapter {
  ID: number;
  TITLE: string;
  TEXT: {
    ID: number;
    ARABIC_TEXT: string;
    LANGUAGE_ARABIC_TRANSLATED_TEXT?: string;
    TRANSLATED_TEXT?: string;
    REPEAT?: number;
  }[];
}

let cache: HisnChapter[] | null = null;

export async function fetchHisnChapters(): Promise<HisnChapter[]> {
  if (cache) return cache;
  const url = 'https://raw.githubusercontent.com/wafaaelmaandy/Hisn-Muslim-Json/master/husn_en.json';
  const res = await fetch(url);
  if (!res.ok) throw new Error('Unable to load Hisn al-Muslim');
  const data = (await res.json()) as { English?: RawHisnChapter[] };
  const chapters: HisnChapter[] = (data.English ?? [])
    .filter((c) => c && c.TITLE && Array.isArray(c.TEXT) && c.TEXT.length > 0)
    .map((c) => ({
      id: c.ID,
      title: c.TITLE,
      duas: c.TEXT.map((t) => ({
        id: t.ID,
        arabic: (t.ARABIC_TEXT ?? '').trim(),
        transliteration: (t.LANGUAGE_ARABIC_TRANSLATED_TEXT ?? '').trim(),
        english: (t.TRANSLATED_TEXT ?? '').trim(),
        repeat: typeof t.REPEAT === 'number' && t.REPEAT > 0 ? t.REPEAT : 1,
      })),
    }));
  cache = chapters;
  return chapters;
}
