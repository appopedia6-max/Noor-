import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Clock,
  LocateFixed,
  MapPin,
  Moon,
  RefreshCw,
  Search,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CALCULATION_METHODS,
  detectLocationByIP,
  getNowInTimezone,
  loadSharedLocation,
  reverseGeocodeCity,
  saveSharedLocation,
  searchCityByName,
  type SharedLocation,
} from '../lib/worldCities';

interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak?: string;
  Midnight?: string;
  Lastthird?: string;
}

const CACHE_KEY = 'noor_prayer_cache_v3';

const PRAYER_ORDER: { key: keyof PrayerTimings; label: string; urdu: string; icon: React.FC<{ className?: string }> }[] = [
  { key: 'Fajr', label: 'Fajr', urdu: 'فجر', icon: Sunrise },
  { key: 'Sunrise', label: 'Sunrise', urdu: 'طلوع آفتاب', icon: Sun },
  { key: 'Dhuhr', label: 'Dhuhr', urdu: 'ظہر', icon: Sun },
  { key: 'Asr', label: 'Asr', urdu: 'عصر', icon: Sun },
  { key: 'Maghrib', label: 'Maghrib', urdu: 'مغرب', icon: Sunset },
  { key: 'Isha', label: 'Isha', urdu: 'عشاء', icon: Moon },
];

function cleanTime(raw?: string): string {
  if (!raw) return '--:--';
  return raw.split(' ')[0].trim();
}

function toMinutes(timeStr: string): number | null {
  const match = cleanTime(timeStr).match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function format12h(raw?: string): string {
  const cleaned = cleanTime(raw);
  const match = cleaned.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return cleaned;
  let h = Number(match[1]);
  const m = match[2];
  const suffix = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m} ${suffix}`;
}

export const PrayerTimesPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [loc, setLoc] = useState<SharedLocation>(() => loadSharedLocation());
  const [hasExactLoc, setHasExactLoc] = useState<boolean>(() => {
    const initial = loadSharedLocation();
    return initial.source === 'gps' || initial.source === 'search';
  });
  const [timings, setTimings] = useState<PrayerTimings | null>(null);
  const [hijriLabel, setHijriLabel] = useState<string>('');
  const [methodName, setMethodName] = useState<string>('');
  const [timezone, setTimezone] = useState<string>(() => loadSharedLocation().tz || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC');
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(() => Date.now());

  // Universal Village / Town / Area / City search
  const [placeQuery, setPlaceQuery] = useState('');
  const [searchingPlace, setSearchingPlace] = useState(false);
  const [searchResults, setSearchResults] = useState<{ label: string; lat: number; lng: number }[]>([]);

  useEffect(() => {
    const id = window.setInterval(() => setTick(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    saveSharedLocation(loc);
  }, [loc]);

  const applyGPSCoords = useCallback(async (lat: number, lng: number, announce = true) => {
    const name = await reverseGeocodeCity(lat, lng);
    setLoc((prev) => ({
      ...prev,
      cityId: 'gps',
      label: name,
      lat,
      lng,
      tz: undefined,
      source: 'gps',
    }));
    setHasExactLoc(true);
    setLocating(false);
    if (announce) showToast(`Exact location set: ${name}`);
  }, [showToast]);

  const handleUseGPS = useCallback(() => {
    if (!navigator.geolocation) {
      showToast('GPS is not supported on this device. Search your village/town below.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        void applyGPSCoords(pos.coords.latitude, pos.coords.longitude, true);
      },
      () => {
        setLocating(false);
        showToast('GPS permission denied. Type your village, town, or area name below.');
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  }, [applyGPSCoords, showToast]);

  // Auto-detect user's REAL area/village on first open (no hardcoded big cities!)
  useEffect(() => {
    if (hasExactLoc) return;
    let cancelled = false;

    const autoDetect = async () => {
      // 1. If GPS permission is already granted, silently fetch exact GPS
      try {
        if (navigator.permissions?.query) {
          const perm = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
          if (perm.state === 'granted' && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                if (!cancelled) void applyGPSCoords(pos.coords.latitude, pos.coords.longitude, false);
              },
              () => {},
              { enableHighAccuracy: true, timeout: 10000 }
            );
            return;
          }
        }
      } catch {
        // ignore permissions API errors
      }

      // 2. Otherwise detect approximate city/region automatically via IP (no popup needed)
      const ipLoc = await detectLocationByIP();
      if (!cancelled && ipLoc) {
        setLoc((prev) => ({
          ...prev,
          cityId: 'ip',
          label: ipLoc.label,
          lat: ipLoc.lat,
          lng: ipLoc.lng,
          tz: ipLoc.tz,
          source: 'gps',
        }));
        setHasExactLoc(true);
      }
    };

    void autoDetect();
    return () => {
      cancelled = true;
    };
  }, [hasExactLoc, applyGPSCoords]);

  const fetchTimings = useCallback(async (currentLoc: SharedLocation) => {
    setLoading(true);
    setError(null);
    const localTz = currentLoc.tz || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const cityNow = getNowInTimezone(localTz);
    const cacheKey = `${currentLoc.lat.toFixed(3)}_${currentLoc.lng.toFixed(3)}_${currentLoc.method}_${currentLoc.school}_${cityNow.formattedDateDDMMYYYY}`;
    try {
      const url = currentLoc.tz
        ? `https://api.aladhan.com/v1/timings/${cityNow.formattedDateDDMMYYYY}?latitude=${currentLoc.lat}&longitude=${currentLoc.lng}&method=${currentLoc.method}&school=${currentLoc.school}`
        : `https://api.aladhan.com/v1/timings?latitude=${currentLoc.lat}&longitude=${currentLoc.lng}&method=${currentLoc.method}&school=${currentLoc.school}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error('Unable to load prayer timings');
      const json = await res.json();
      const data = json?.data;
      if (!data?.timings) throw new Error('Timings unavailable');

      const realTz: string = data?.meta?.timezone || localTz;
      const nextTimings: PrayerTimings = {
        Fajr: cleanTime(data.timings.Fajr),
        Sunrise: cleanTime(data.timings.Sunrise),
        Dhuhr: cleanTime(data.timings.Dhuhr),
        Asr: cleanTime(data.timings.Asr),
        Maghrib: cleanTime(data.timings.Maghrib),
        Isha: cleanTime(data.timings.Isha),
        Imsak: cleanTime(data.timings.Imsak),
        Midnight: cleanTime(data.timings.Midnight),
        Lastthird: cleanTime(data.timings.Lastthird),
      };

      const realNow = getNowInTimezone(realTz);
      const apiDateReadable = String(data?.date?.gregorian?.date || '');
      if (apiDateReadable && apiDateReadable !== realNow.formattedDateDDMMYYYY) {
        const refetchRes = await fetch(
          `https://api.aladhan.com/v1/timings/${realNow.formattedDateDDMMYYYY}?latitude=${currentLoc.lat}&longitude=${currentLoc.lng}&method=${currentLoc.method}&school=${currentLoc.school}`
        );
        if (refetchRes.ok) {
          const refJson = await refetchRes.json();
          const refData = refJson?.data;
          if (refData?.timings) {
            nextTimings.Fajr = cleanTime(refData.timings.Fajr);
            nextTimings.Sunrise = cleanTime(refData.timings.Sunrise);
            nextTimings.Dhuhr = cleanTime(refData.timings.Dhuhr);
            nextTimings.Asr = cleanTime(refData.timings.Asr);
            nextTimings.Maghrib = cleanTime(refData.timings.Maghrib);
            nextTimings.Isha = cleanTime(refData.timings.Isha);
            nextTimings.Imsak = cleanTime(refData.timings.Imsak);
            nextTimings.Midnight = cleanTime(refData.timings.Midnight);
            nextTimings.Lastthird = cleanTime(refData.timings.Lastthird);
          }
        }
      }

      setTimings(nextTimings);
      setTimezone(realTz);
      if (currentLoc.tz !== realTz) {
        setLoc((prev) => ({ ...prev, tz: realTz }));
      }
      const h = data?.date?.hijri;
      const hLabel = h ? `${h.day} ${h.month?.en || ''} ${h.year} AH` : '';
      setHijriLabel(hLabel);
      setMethodName(data?.meta?.method?.name || '');

      try {
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            key: `${currentLoc.lat.toFixed(3)}_${currentLoc.lng.toFixed(3)}_${currentLoc.method}_${currentLoc.school}_${realNow.formattedDateDDMMYYYY}`,
            timings: nextTimings,
            hijri: hLabel,
            tz: realTz,
            methodName: data?.meta?.method?.name || '',
          })
        );
      } catch {
        // ignore
      }
    } catch {
      try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
        if (cached?.timings && cached?.key === cacheKey) {
          setTimings(cached.timings);
          setHijriLabel(cached.hijri || '');
          setTimezone(cached.tz || localTz);
          setMethodName(cached.methodName || '');
          setError('Showing saved offline timings for today.');
          setLoading(false);
          return;
        }
      } catch {
        // ignore
      }
      setError('Could not load live prayer times right now. Please check your internet and tap Retry.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchTimings(loc);
  }, [loc.lat, loc.lng, loc.method, loc.school, fetchTimings]);

  const handlePlaceSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (placeQuery.trim().length < 2) return;
    setSearchingPlace(true);
    try {
      const hits = await searchCityByName(placeQuery);
      setSearchResults(hits);
      if (hits.length === 0) {
        showToast('Place not found. Try adding your district or country name.');
      }
    } catch {
      showToast('Search unavailable right now.');
    } finally {
      setSearchingPlace(false);
    }
  };

  // LIVE TIME strictly in the detected location's real IANA timezone
  const localNow = useMemo(() => getNowInTimezone(timezone, tick), [timezone, tick]);

  const nextPrayerInfo = useMemo(() => {
    if (!timings) return null;
    const nowSecs = localNow.nowSecondsOfDay;
    const list: { key: keyof PrayerTimings; label: string; urdu: string; time: string; secs: number }[] = [];
    for (const key of ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const) {
      const m = toMinutes(timings[key]);
      if (m !== null) {
        const meta = PRAYER_ORDER.find((p) => p.key === key)!;
        list.push({ key, label: meta.label, urdu: meta.urdu, time: timings[key], secs: m * 60 });
      }
    }
    if (list.length === 0) return null;
    let next = list.find((item) => item.secs > nowSecs);
    let diff = 0;
    if (next) {
      diff = next.secs - nowSecs;
    } else {
      next = list[0];
      diff = 24 * 3600 - nowSecs + next.secs;
    }
    const hrs = Math.floor(diff / 3600);
    const mins = Math.floor((diff % 3600) / 60);
    const secs = diff % 60;
    return {
      ...next,
      countdown: `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
    };
  }, [timings, localNow.nowSecondsOfDay]);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-5 pb-24 sm:px-6">
      <button
        type="button"
        onClick={() => navigate({ page: 'home' })}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#52625B] hover:text-[#0F766E] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#5EEAD4]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </button>

      {/* Hero with Exact Detected Location & Real Local Clock */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F766E] via-[#155E75] to-[#1E3A8A] p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-teal-100">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{loc.label}</span>
              <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold">
                {loc.cityId === 'gps' ? 'Exact GPS' : loc.cityId === 'ip' ? 'Auto Detected' : loc.source === 'search' ? 'Selected Area' : 'Default'}
              </span>
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold sm:text-4xl">
              My Prayer Times
            </h1>
            <p className="mt-1.5 font-mono text-sm font-semibold text-amber-200 tabular-nums">
              Local Time: {localNow.formattedTime12h}{' '}
              <span className="font-sans text-[11px] font-normal text-teal-100">({timezone})</span>
            </p>
            <p className="mt-0.5 text-xs text-teal-50/90">
              {hijriLabel || 'Today’s Schedule'} · {localNow.formattedDateDDMMYYYY}
            </p>
          </div>

          {nextPrayerInfo && (
            <div className="rounded-2xl border border-white/20 bg-white/12 px-5 py-4 backdrop-blur-md">
              <p className="text-[11px] font-medium uppercase tracking-wider text-teal-100">
                Next: {nextPrayerInfo.label} ({nextPrayerInfo.urdu})
              </p>
              <p className="mt-1 font-mono text-3xl font-bold tabular-nums tracking-tight">
                {nextPrayerInfo.countdown}
              </p>
              <p className="mt-0.5 text-xs text-amber-200">
                Starts at {format12h(nextPrayerInfo.time)}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Primary Action: Exact GPS Button + Universal Village / Town / Area Search */}
      <section className="mt-5 space-y-3 rounded-2xl border border-[#E2E7E3] bg-white p-4 shadow-xs dark:border-[#1E2A26] dark:bg-[#131B18]">
        <button
          type="button"
          onClick={handleUseGPS}
          disabled={locating}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] px-4 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 cursor-pointer disabled:opacity-60"
        >
          <LocateFixed className="h-4.5 w-4.5" />
          {locating ? 'Detecting your exact village / area…' : 'Use My Exact Location (GPS)'}
        </button>

        <form onSubmit={handlePlaceSearch} className="flex gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 dark:border-[#24322D] dark:bg-[#0D1311]">
            <Search className="h-4 w-4 shrink-0 text-[#64746D]" />
            <input
              type="text"
              value={placeQuery}
              onChange={(e) => setPlaceQuery(e.target.value)}
              placeholder="Or type your village, town, area, district or pin code…"
              className="h-10 w-full bg-transparent text-sm text-[#17211D] focus:outline-none dark:text-[#EAF0EC]"
            />
          </div>
          <button
            type="submit"
            disabled={searchingPlace}
            className="h-10 shrink-0 rounded-xl border border-[#0F766E]/40 bg-teal-50 px-4 text-xs font-semibold text-[#0F766E] cursor-pointer dark:border-[#5EEAD4]/40 dark:bg-teal-950/40 dark:text-[#5EEAD4]"
          >
            {searchingPlace ? 'Searching…' : 'Find'}
          </button>
        </form>

        {searchResults.length > 0 && (
          <div className="divide-y divide-[#EDF1EE] overflow-hidden rounded-xl border border-[#DCE3DE] dark:divide-[#1E2A26] dark:border-[#24322D]">
            {searchResults.map((r, i) => (
              <button
                key={`${r.label}-${i}`}
                type="button"
                onClick={() => {
                  setLoc((prev) => ({
                    ...prev,
                    cityId: 'search',
                    label: r.label,
                    lat: r.lat,
                    lng: r.lng,
                    tz: undefined,
                    source: 'search',
                  }));
                  setHasExactLoc(true);
                  setSearchResults([]);
                  setPlaceQuery('');
                  showToast(`Showing exact timings for ${r.label}`);
                }}
                className="flex w-full items-center justify-between gap-2 bg-[#FAF9F6] px-3.5 py-3 text-left text-xs font-medium text-[#17211D] hover:bg-teal-50 cursor-pointer dark:bg-[#0D1311] dark:text-[#EAF0EC] dark:hover:bg-[#162923]"
              >
                <span className="truncate">{r.label}</span>
                <span className="shrink-0 font-mono text-[10px] text-[#64746D]">
                  {r.lat.toFixed(3)}°, {r.lng.toFixed(3)}°
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-2 pt-1 sm:flex-row">
          <select
            value={loc.method}
            onChange={(e) => setLoc((prev) => ({ ...prev, method: Number(e.target.value) }))}
            aria-label="Calculation method"
            className="h-10 min-w-0 flex-1 rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 text-xs text-[#17211D] focus:outline-none dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#EAF0EC]"
          >
            {CALCULATION_METHODS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.region})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setLoc((prev) => ({ ...prev, school: prev.school === 1 ? 0 : 1 }))}
            className="h-10 shrink-0 rounded-xl border border-[#0F766E]/40 bg-teal-50 px-4 text-xs font-semibold text-[#0F766E] cursor-pointer dark:border-[#5EEAD4]/40 dark:bg-teal-950/40 dark:text-[#5EEAD4]"
          >
            Asr: {loc.school === 1 ? 'Hanafi' : 'Shafi / Standard'}
          </button>
        </div>
      </section>

      {error && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-200">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void fetchTimings(loc)}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" />
            Retry
          </button>
        </div>
      )}

      {/* Prayer Cards */}
      <section className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {loading && !timings ? (
          <div className="col-span-full rounded-2xl border border-[#E2E7E3] bg-white p-10 text-center text-sm text-[#52625B] dark:border-[#1E2A26] dark:bg-[#131B18] dark:text-[#9AA9A2]">
            Loading exact prayer timings for your location…
          </div>
        ) : (
          PRAYER_ORDER.map((item) => {
            const Icon = item.icon;
            const rawTime = timings?.[item.key];
            const isNext = nextPrayerInfo?.key === item.key;
            return (
              <div
                key={item.key}
                className={`flex items-center justify-between rounded-2xl border p-4 transition-all ${
                  isNext
                    ? 'border-[#0F766E] bg-gradient-to-r from-emerald-50 to-teal-50 shadow-sm dark:border-[#5EEAD4]/60 dark:from-emerald-950/40 dark:to-teal-950/40'
                    : 'border-[#E2E7E3] bg-white dark:border-[#1E2A26] dark:bg-[#131B18]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      isNext
                        ? 'bg-gradient-to-br from-[#0F766E] to-[#0D9488] text-white shadow-sm'
                        : 'bg-[#F1F5F2] text-[#0F766E] dark:bg-[#1A2622] dark:text-[#5EEAD4]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                      {item.label}{' '}
                      <span className="font-urdu text-sm font-normal text-[#60716A] dark:text-[#9AA9A2]">
                        {item.urdu}
                      </span>
                    </p>
                    <p className="text-[11px] text-[#64746D] dark:text-[#8FA099]">
                      {isNext
                        ? 'Upcoming prayer'
                        : item.key === 'Sunrise'
                          ? 'Fajr ends at sunrise'
                          : item.key === 'Asr'
                            ? `${loc.school === 1 ? 'Hanafi' : 'Shafi'} calculation`
                            : 'Daily Salah'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-lg font-bold tabular-nums text-[#17211D] dark:text-[#EAF0EC]">
                    {format12h(rawTime)}
                  </p>
                  <p className="font-mono text-[10.5px] tabular-nums text-[#64746D] dark:text-[#8FA099]">
                    {cleanTime(rawTime)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Extra Times */}
      {timings && (
        <section className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
          <div className="rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50 to-sky-50 p-3.5 dark:border-indigo-900/50 dark:from-indigo-950/30 dark:to-sky-950/30">
            <p className="flex items-center gap-1 text-[11px] font-semibold text-indigo-800 dark:text-indigo-200">
              <Clock className="h-3 w-3" />
              Sehri / Imsak
            </p>
            <p className="mt-1 font-mono text-base font-bold tabular-nums text-indigo-950 sm:text-lg dark:text-white">
              {format12h(timings.Imsak)}
            </p>
          </div>
          <div className="rounded-2xl border border-violet-200/70 bg-gradient-to-br from-violet-50 to-purple-50 p-3.5 dark:border-violet-900/50 dark:from-violet-950/30 dark:to-purple-950/30">
            <p className="flex items-center gap-1 text-[11px] font-semibold text-violet-800 dark:text-violet-200">
              <Moon className="h-3 w-3" />
              Midnight
            </p>
            <p className="mt-1 font-mono text-base font-bold tabular-nums text-violet-950 sm:text-lg dark:text-white">
              {format12h(timings.Midnight)}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-teal-50 p-3.5 dark:border-emerald-900/50 dark:from-emerald-950/30 dark:to-teal-950/30">
            <p className="flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-200">
              <Sunrise className="h-3 w-3" />
              Tahajjud (1/3)
            </p>
            <p className="mt-1 font-mono text-base font-bold tabular-nums text-emerald-950 sm:text-lg dark:text-white">
              {format12h(timings.Lastthird)}
            </p>
          </div>
        </section>
      )}

      {/* Honest Verification Note */}
      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#DCE3DE] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#52625B] dark:border-[#1E2A26] dark:bg-[#101715] dark:text-[#9AA9A2]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E] dark:text-[#5EEAD4]" />
        <p>
          Exact timings calculated via <strong>AlAdhan API</strong> ({methodName || 'Selected method'},{' '}
          <strong>{loc.school === 1 ? 'Hanafi' : 'Shafi/Maliki/Hanbali'}</strong> Asr) for coordinates{' '}
          <strong>
            {loc.lat.toFixed(4)}°, {loc.lng.toFixed(4)}°
          </strong>
          . Always confirm Fajr, Maghrib &amp; Jamaat with your local masjid (±1–2 minutes variation is normal).
        </p>
      </div>
    </div>
  );
};
