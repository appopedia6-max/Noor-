import { BOY_NAMES_RAW, type RawNameTuple } from './boyNamesData';
import { GIRL_NAMES_RAW } from './girlNamesData';

export interface MuslimNameItem {
  slug: string;
  nameEn: string;
  nameUr: string;
  arabic: string;
  meaningEn: string;
  meaningUr: string;
  category: string;
  gender: 'boy' | 'girl';
  letter: string;
}

function slugify(text: string, gender: 'boy' | 'girl', seen: Set<string>): string {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  let candidate = `${gender}-${base}`;
  let count = 2;
  while (seen.has(candidate)) {
    candidate = `${gender}-${base}-${count++}`;
  }
  seen.add(candidate);
  return candidate;
}

function buildList(rows: RawNameTuple[], gender: 'boy' | 'girl', seen: Set<string>): MuslimNameItem[] {
  const uniqueNames = new Set<string>();
  const out: MuslimNameItem[] = [];
  for (const [nameEn, nameUr, arabic, meaningEn, meaningUr, category] of rows) {
    const key = nameEn.trim().toLowerCase();
    if (uniqueNames.has(key)) continue;
    uniqueNames.add(key);
    out.push({
      slug: slugify(nameEn, gender, seen),
      nameEn,
      nameUr,
      arabic,
      meaningEn,
      meaningUr,
      category,
      gender,
      letter: nameEn.charAt(0).toUpperCase(),
    });
  }
  return out;
}

const usedSlugs = new Set<string>();
export const BOY_NAMES: MuslimNameItem[] = buildList(BOY_NAMES_RAW, 'boy', usedSlugs);
export const GIRL_NAMES: MuslimNameItem[] = buildList(GIRL_NAMES_RAW, 'girl', usedSlugs);
export const ALL_MUSLIM_NAMES: MuslimNameItem[] = [...BOY_NAMES, ...GIRL_NAMES];
export const TOTAL_NAMES_COUNT = ALL_MUSLIM_NAMES.length;
