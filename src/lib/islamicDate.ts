export interface FormattedDates {
  gregorian: string;
  hijri: string;
  dayOfYear: number;
  offsetDays: number;
}

const HIJRI_OFFSET_KEY = 'noor-hijri-offset';

const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  "Rabi' al-Awwal",
  "Rabi' al-Thani",
  'Jumada al-Ula',
  'Jumada al-Akhirah',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  'Dhu al-Qi\'dah',
  'Dhu al-Hijjah',
];

export function getSavedHijriOffset(): number {
  try {
    const raw = window.localStorage.getItem(HIJRI_OFFSET_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    if (parsed === -1 || parsed === 0 || parsed === 1) return parsed;
    return 0;
  } catch {
    return 0;
  }
}

export function saveHijriOffset(offset: number): void {
  try {
    const clamped = offset < -1 ? -1 : offset > 1 ? 1 : offset;
    window.localStorage.setItem(HIJRI_OFFSET_KEY, String(clamped));
  } catch {
    // ignore storage errors
  }
}

function formatHijriDate(date: Date): string {
  // Always construct with noon local time to prevent UTC/DST off-by-one shifts
  const safeNoon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);

  const calendars = ['islamic-umalqura', 'islamic-tbla', 'islamic-civil', 'islamic'];
  for (const cal of calendars) {
    try {
      const parts = new Intl.DateTimeFormat(`en-GB-u-ca-${cal}`, {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
      }).formatToParts(safeNoon);

      const day = parts.find((p) => p.type === 'day')?.value;
      const monthNum = Number.parseInt(parts.find((p) => p.type === 'month')?.value ?? '', 10);
      const year = parts.find((p) => p.type === 'year')?.value;

      if (day && year && monthNum >= 1 && monthNum <= 12) {
        return `${day} ${HIJRI_MONTHS_EN[monthNum - 1]} ${year} AH`;
      }
    } catch {
      // try next calendar
    }
  }

  return 'Islamic Calendar';
}

export function getTodayDates(
  now: Date = new Date(),
  offsetDays: number = typeof window !== 'undefined' ? getSavedHijriOffset() : 0
): FormattedDates {
  const gregorian = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const adjusted = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + offsetDays,
    12,
    0,
    0
  );

  const hijri = formatHijriDate(adjusted);

  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  return { gregorian, hijri, dayOfYear, offsetDays };
}
