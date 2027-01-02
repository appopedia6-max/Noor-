export interface WorldCity {
  id: string;
  name: string;
  country: string;
  region: 'Asia' | 'Europe' | 'Middle East' | 'Americas' | 'Africa' | 'Oceania';
  lat: number;
  lng: number;
  tz: string;
  defaultMethod: number; // AlAdhan method ID
  defaultSchool: 0 | 1; // 0 = Shafi/Maliki/Hanbali, 1 = Hanafi
}

export interface SharedLocation {
  cityId: string;
  label: string;
  lat: number;
  lng: number;
  tz?: string;
  method: number;
  school: 0 | 1;
  source: 'preset' | 'gps' | 'search';
}

export const KAABA_LAT = 21.422487;
export const KAABA_LNG = 39.826206;
const SHARED_LOC_KEY = 'noor_user_location_v1';

export const WORLD_CITIES: WorldCity[] = [
  // Asia
  { id: 'karachi', name: 'Karachi', country: 'Pakistan', region: 'Asia', lat: 24.8607, lng: 67.0011, tz: 'Asia/Karachi', defaultMethod: 1, defaultSchool: 1 },
  { id: 'lahore', name: 'Lahore', country: 'Pakistan', region: 'Asia', lat: 31.5204, lng: 74.3587, tz: 'Asia/Karachi', defaultMethod: 1, defaultSchool: 1 },
  { id: 'islamabad', name: 'Islamabad', country: 'Pakistan', region: 'Asia', lat: 33.6844, lng: 73.0479, tz: 'Asia/Karachi', defaultMethod: 1, defaultSchool: 1 },
  { id: 'rawalpindi', name: 'Rawalpindi', country: 'Pakistan', region: 'Asia', lat: 33.5651, lng: 73.0169, tz: 'Asia/Karachi', defaultMethod: 1, defaultSchool: 1 },
  { id: 'faisalabad', name: 'Faisalabad', country: 'Pakistan', region: 'Asia', lat: 31.4504, lng: 73.135, tz: 'Asia/Karachi', defaultMethod: 1, defaultSchool: 1 },
  { id: 'multan', name: 'Multan', country: 'Pakistan', region: 'Asia', lat: 30.1575, lng: 71.5249, tz: 'Asia/Karachi', defaultMethod: 1, defaultSchool: 1 },
  { id: 'peshawar', name: 'Peshawar', country: 'Pakistan', region: 'Asia', lat: 34.0151, lng: 71.5249, tz: 'Asia/Karachi', defaultMethod: 1, defaultSchool: 1 },
  { id: 'quetta', name: 'Quetta', country: 'Pakistan', region: 'Asia', lat: 30.1798, lng: 66.975, tz: 'Asia/Karachi', defaultMethod: 1, defaultSchool: 1 },
  { id: 'delhi', name: 'New Delhi', country: 'India', region: 'Asia', lat: 28.6139, lng: 77.209, tz: 'Asia/Kolkata', defaultMethod: 1, defaultSchool: 1 },
  { id: 'mumbai', name: 'Mumbai', country: 'India', region: 'Asia', lat: 19.076, lng: 72.8777, tz: 'Asia/Kolkata', defaultMethod: 1, defaultSchool: 1 },
  { id: 'hyderabad', name: 'Hyderabad', country: 'India', region: 'Asia', lat: 17.385, lng: 78.4867, tz: 'Asia/Kolkata', defaultMethod: 1, defaultSchool: 1 },
  { id: 'lucknow', name: 'Lucknow', country: 'India', region: 'Asia', lat: 26.8467, lng: 80.9462, tz: 'Asia/Kolkata', defaultMethod: 1, defaultSchool: 1 },
  { id: 'kolkata', name: 'Kolkata', country: 'India', region: 'Asia', lat: 22.5726, lng: 88.3639, tz: 'Asia/Kolkata', defaultMethod: 1, defaultSchool: 1 },
  { id: 'bengaluru', name: 'Bengaluru', country: 'India', region: 'Asia', lat: 12.9716, lng: 77.5946, tz: 'Asia/Kolkata', defaultMethod: 1, defaultSchool: 1 },
  { id: 'dhaka', name: 'Dhaka', country: 'Bangladesh', region: 'Asia', lat: 23.8103, lng: 90.4125, tz: 'Asia/Dhaka', defaultMethod: 1, defaultSchool: 1 },
  { id: 'jakarta', name: 'Jakarta', country: 'Indonesia', region: 'Asia', lat: -6.2088, lng: 106.8456, tz: 'Asia/Jakarta', defaultMethod: 20, defaultSchool: 0 },
  { id: 'kuala-lumpur', name: 'Kuala Lumpur', country: 'Malaysia', region: 'Asia', lat: 3.139, lng: 101.6869, tz: 'Asia/Kuala_Lumpur', defaultMethod: 17, defaultSchool: 0 },
  { id: 'singapore', name: 'Singapore', country: 'Singapore', region: 'Asia', lat: 1.3521, lng: 103.8198, tz: 'Asia/Singapore', defaultMethod: 11, defaultSchool: 0 },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', region: 'Asia', lat: 35.6762, lng: 139.6503, tz: 'Asia/Tokyo', defaultMethod: 3, defaultSchool: 0 },

  // Europe
  { id: 'london', name: 'London', country: 'United Kingdom', region: 'Europe', lat: 51.5072, lng: -0.1276, tz: 'Europe/London', defaultMethod: 3, defaultSchool: 1 },
  { id: 'birmingham', name: 'Birmingham', country: 'United Kingdom', region: 'Europe', lat: 52.4862, lng: -1.8904, tz: 'Europe/London', defaultMethod: 3, defaultSchool: 1 },
  { id: 'manchester', name: 'Manchester', country: 'United Kingdom', region: 'Europe', lat: 53.4808, lng: -2.2426, tz: 'Europe/London', defaultMethod: 3, defaultSchool: 1 },
  { id: 'bradford', name: 'Bradford', country: 'United Kingdom', region: 'Europe', lat: 53.796, lng: -1.7594, tz: 'Europe/London', defaultMethod: 3, defaultSchool: 1 },
  { id: 'paris', name: 'Paris', country: 'France', region: 'Europe', lat: 48.8566, lng: 2.3522, tz: 'Europe/Paris', defaultMethod: 12, defaultSchool: 0 },
  { id: 'berlin', name: 'Berlin', country: 'Germany', region: 'Europe', lat: 52.52, lng: 13.405, tz: 'Europe/Berlin', defaultMethod: 3, defaultSchool: 1 },
  { id: 'frankfurt', name: 'Frankfurt', country: 'Germany', region: 'Europe', lat: 50.1109, lng: 8.6821, tz: 'Europe/Berlin', defaultMethod: 3, defaultSchool: 1 },
  { id: 'amsterdam', name: 'Amsterdam', country: 'Netherlands', region: 'Europe', lat: 52.3676, lng: 4.9041, tz: 'Europe/Amsterdam', defaultMethod: 3, defaultSchool: 0 },
  { id: 'brussels', name: 'Brussels', country: 'Belgium', region: 'Europe', lat: 50.8503, lng: 4.3517, tz: 'Europe/Brussels', defaultMethod: 3, defaultSchool: 0 },
  { id: 'madrid', name: 'Madrid', country: 'Spain', region: 'Europe', lat: 40.4168, lng: -3.7038, tz: 'Europe/Madrid', defaultMethod: 3, defaultSchool: 0 },
  { id: 'rome', name: 'Rome', country: 'Italy', region: 'Europe', lat: 41.9028, lng: 12.4964, tz: 'Europe/Rome', defaultMethod: 3, defaultSchool: 0 },
  { id: 'vienna', name: 'Vienna', country: 'Austria', region: 'Europe', lat: 48.2082, lng: 16.3738, tz: 'Europe/Vienna', defaultMethod: 13, defaultSchool: 1 },
  { id: 'stockholm', name: 'Stockholm', country: 'Sweden', region: 'Europe', lat: 59.3293, lng: 18.0686, tz: 'Europe/Stockholm', defaultMethod: 3, defaultSchool: 0 },
  { id: 'istanbul', name: 'Istanbul', country: 'Türkiye', region: 'Europe', lat: 41.0082, lng: 28.9784, tz: 'Europe/Istanbul', defaultMethod: 13, defaultSchool: 1 },

  // Middle East & Africa
  { id: 'makkah', name: 'Makkah', country: 'Saudi Arabia', region: 'Middle East', lat: 21.4225, lng: 39.8262, tz: 'Asia/Riyadh', defaultMethod: 4, defaultSchool: 0 },
  { id: 'madinah', name: 'Madinah', country: 'Saudi Arabia', region: 'Middle East', lat: 24.4672, lng: 39.6111, tz: 'Asia/Riyadh', defaultMethod: 4, defaultSchool: 0 },
  { id: 'riyadh', name: 'Riyadh', country: 'Saudi Arabia', region: 'Middle East', lat: 24.7136, lng: 46.6753, tz: 'Asia/Riyadh', defaultMethod: 4, defaultSchool: 0 },
  { id: 'dubai', name: 'Dubai', country: 'UAE', region: 'Middle East', lat: 25.2048, lng: 55.2708, tz: 'Asia/Dubai', defaultMethod: 16, defaultSchool: 0 },
  { id: 'doha', name: 'Doha', country: 'Qatar', region: 'Middle East', lat: 25.2854, lng: 51.531, tz: 'Asia/Qatar', defaultMethod: 10, defaultSchool: 0 },
  { id: 'cairo', name: 'Cairo', country: 'Egypt', region: 'Africa', lat: 30.0444, lng: 31.2357, tz: 'Africa/Cairo', defaultMethod: 5, defaultSchool: 0 },

  // Americas & Oceania
  { id: 'new-york', name: 'New York', country: 'USA', region: 'Americas', lat: 40.7128, lng: -74.006, tz: 'America/New_York', defaultMethod: 2, defaultSchool: 0 },
  { id: 'toronto', name: 'Toronto', country: 'Canada', region: 'Americas', lat: 43.6532, lng: -79.3832, tz: 'America/Toronto', defaultMethod: 2, defaultSchool: 0 },
  { id: 'sydney', name: 'Sydney', country: 'Australia', region: 'Oceania', lat: -33.8688, lng: 151.2093, tz: 'Australia/Sydney', defaultMethod: 3, defaultSchool: 0 },
];

export const CALCULATION_METHODS: { id: number; name: string; region: string }[] = [
  { id: 1, name: 'University of Islamic Sciences, Karachi', region: 'Pakistan, India, Bangladesh' },
  { id: 3, name: 'Muslim World League (MWL)', region: 'Europe, Far East, Global' },
  { id: 4, name: 'Umm al-Qura University, Makkah', region: 'Saudi Arabia & Gulf' },
  { id: 13, name: 'Diyanet İşleri Başkanlığı', region: 'Türkiye & Europe' },
  { id: 2, name: 'ISNA (North America)', region: 'USA & Canada' },
  { id: 5, name: 'Egyptian General Authority', region: 'Egypt, Africa, Levant' },
  { id: 12, name: 'UOIF (France)', region: 'France' },
  { id: 20, name: 'KEMENAG (Indonesia)', region: 'Indonesia' },
  { id: 17, name: 'JAKIM (Malaysia)', region: 'Malaysia' },
  { id: 11, name: 'MUIS (Singapore)', region: 'Singapore' },
  { id: 16, name: 'Dubai (IACAD)', region: 'UAE' },
];

export function loadSharedLocation(): SharedLocation {
  try {
    const raw = window.localStorage.getItem(SHARED_LOC_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (typeof p?.lat === 'number' && typeof p?.lng === 'number' && typeof p?.label === 'string') {
        return {
          cityId: p.cityId || 'custom',
          label: p.label,
          lat: p.lat,
          lng: p.lng,
          tz: typeof p.tz === 'string' ? p.tz : undefined,
          method: typeof p.method === 'number' ? p.method : 1,
          school: p.school === 0 ? 0 : 1,
          source: p.source === 'gps' || p.source === 'search' ? p.source : 'preset',
        };
      }
    }
  } catch {
    // ignore
  }
  // Auto-infer best initial preset from browser timezone so Pakistan/India/UK/EU users get their region immediately!
  let browserTz = '';
  try {
    browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    // ignore
  }
  const matched =
    WORLD_CITIES.find((c) => c.tz === browserTz) ||
    WORLD_CITIES.find((c) => browserTz.startsWith('Asia/Karachi') && c.id === 'karachi') ||
    WORLD_CITIES[0];
  return {
    cityId: matched.id,
    label: `${matched.name}, ${matched.country}`,
    lat: matched.lat,
    lng: matched.lng,
    tz: matched.tz,
    method: matched.defaultMethod,
    school: matched.defaultSchool,
    source: 'preset',
  };
}

export function saveSharedLocation(loc: SharedLocation): void {
  try {
    window.localStorage.setItem(SHARED_LOC_KEY, JSON.stringify(loc));
  } catch {
    // ignore
  }
}

export async function detectLocationByIP(): Promise<{ label: string; lat: number; lng: number; tz?: string } | null> {
  try {
    const res = await fetch('https://get.geojs.io/v1/ip/geo.json', { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const d = await res.json();
    const lat = Number(d?.latitude);
    const lng = Number(d?.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    const parts = [d.city, d.region, d.country].filter((x) => typeof x === 'string' && x.trim().length > 0);
    return {
      label: parts.join(', ') || `(${lat.toFixed(2)}°, ${lng.toFixed(2)}°)`,
      lat,
      lng,
      tz: typeof d.timezone === 'string' && d.timezone ? d.timezone : undefined,
    };
  } catch {
    return null;
  }
}

export async function searchCityByName(query: string): Promise<{ label: string; lat: number; lng: number }[]> {
  const q = query.trim();
  if (q.length < 2) return [];
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=6&addressdetails=1&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) return [];
  const rows = await res.json();
  if (!Array.isArray(rows)) return [];
  return rows
    .map((r: any) => {
      const lat = Number(r.lat);
      const lng = Number(r.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
      const addr = r.address || {};
      const locality =
        addr.village ||
        addr.town ||
        addr.suburb ||
        addr.neighbourhood ||
        addr.city ||
        addr.municipality ||
        r.name;
      const district = addr.county || addr.state_district || addr.state;
      const country = addr.country || '';
      const parts = [locality, district && district !== locality ? district : '', country].filter(Boolean);
      const label =
        parts.length > 0
          ? parts.join(', ')
          : String(r.display_name || '').split(',').slice(0, 3).join(', ');
      return { label, lat, lng };
    })
    .filter(Boolean) as { label: string; lat: number; lng: number }[];
}

export async function reverseGeocodeCity(lat: number, lng: number): Promise<string> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&zoom=14&addressdetails=1&lat=${lat}&lon=${lng}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) throw new Error('reverse failed');
    const r = await res.json();
    const addr = r?.address || {};
    const locality =
      addr.neighbourhood ||
      addr.suburb ||
      addr.village ||
      addr.hamlet ||
      addr.town ||
      addr.city_district ||
      addr.city;
    const cityOrDistrict = addr.city || addr.town || addr.county || addr.state_district || addr.state;
    const country = addr.country || '';
    const parts = [
      locality,
      cityOrDistrict && cityOrDistrict !== locality ? cityOrDistrict : '',
      country,
    ].filter(Boolean);
    if (parts.length > 0) return parts.join(', ');
  } catch {
    // ignore
  }
  return `GPS (${lat.toFixed(3)}°, ${lng.toFixed(3)}°)`;
}

export function calculateDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Returns the current date & time components in a specific IANA timezone
 * (never relies on the user's browser timezone!).
 */
export function getNowInTimezone(tz: string, timestamp: number = Date.now()): {
  hours: number;
  minutes: number;
  seconds: number;
  day: string;
  month: string;
  year: string;
  formattedTime12h: string;
  formattedDateDDMMYYYY: string;
  nowSecondsOfDay: number;
} {
  const date = new Date(timestamp);
  let safeTz = tz;
  try {
    new Intl.DateTimeFormat('en-GB', { timeZone: safeTz }).format(date);
  } catch {
    safeTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  }

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: safeTz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const get = (t: string) => parts.find((p) => p.type === t)?.value || '00';
  const hours = Number(get('hour')) % 24;
  const minutes = Number(get('minute'));
  const seconds = Number(get('second'));
  const day = get('day');
  const month = get('month');
  const year = get('year');

  const h12 = hours % 12 || 12;
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedTime12h = `${h12}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} ${ampm}`;

  return {
    hours,
    minutes,
    seconds,
    day,
    month,
    year,
    formattedTime12h,
    formattedDateDDMMYYYY: `${day}-${month}-${year}`,
    nowSecondsOfDay: hours * 3600 + minutes * 60 + seconds,
  };
}
