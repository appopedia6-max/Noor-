import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, LocateFixed, MapPin, RefreshCw, Utensils } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateDistanceKm, loadSharedLocation, WORLD_CITIES } from '../lib/worldCities';

interface PlaceResult {
  id: string;
  name: string;
  lat: number;
  lng: number;
  distanceKm: number;
  address?: string;
}

export const MasjidFinderPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [kind, setKind] = useState<'mosque' | 'halal'>('mosque');
  const [cityId, setCityId] = useState<string>(() => loadSharedLocation().cityId);
  const [coords, setCoords] = useState<{ lat: number; lng: number; label: string }>(() => {
    const shared = loadSharedLocation();
    return { lat: shared.lat, lng: shared.lng, label: shared.label };
  });
  const [places, setPlaces] = useState<PlaceResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNearby = useCallback(async (lat: number, lng: number, target: 'mosque' | 'halal') => {
    setLoading(true);
    setError(null);
    try {
      const radius = 5000; // 5 km
      const query =
        target === 'mosque'
          ? `[out:json][timeout:12];(node["amenity"="place_of_worship"]["religion"="muslim"](around:${radius},${lat},${lng});way["amenity"="place_of_worship"]["religion"="muslim"](around:${radius},${lat},${lng}););out center 25;`
          : `[out:json][timeout:12];(node["diet:halal"="yes"](around:${radius},${lat},${lng});node["cuisine"~"halal|kebab|turkish|pakistani|arabic|middle_eastern",i](around:${radius},${lat},${lng}););out 25;`;

      const res = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: `data=${encodeURIComponent(query)}`,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
      });
      if (!res.ok) throw new Error('Directory temporarily busy');
      const data = await res.json();
      const els = Array.isArray(data?.elements) ? data.elements : [];

      const parsed: PlaceResult[] = els
        .map((el: any) => {
          const pLat = typeof el.lat === 'number' ? el.lat : el.center?.lat;
          const pLng = typeof el.lon === 'number' ? el.lon : el.center?.lon;
          if (typeof pLat !== 'number' || typeof pLng !== 'number') return null;
          const tags = el.tags || {};
          const name =
            tags.name ||
            tags['name:en'] ||
            (target === 'mosque' ? 'Local Mosque' : 'Halal Eatery');
          const addr = [tags['addr:street'], tags['addr:city']].filter(Boolean).join(', ');
          return {
            id: `${el.type}-${el.id}`,
            name,
            lat: pLat,
            lng: pLng,
            distanceKm: calculateDistanceKm(lat, lng, pLat, pLng),
            address: addr || undefined,
          };
        })
        .filter(Boolean)
        .sort((a: PlaceResult, b: PlaceResult) => a.distanceKm - b.distanceKm)
        .slice(0, 20);

      setPlaces(parsed);
      if (parsed.length === 0) {
        setError('No results returned in 5 km from OpenStreetMap. Use the direct Maps button below.');
      }
    } catch {
      setPlaces([]);
      setError('Live map server is busy right now. Tap "Open in Google Maps" below for instant nearby results.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchNearby(coords.lat, coords.lng, kind);
  }, [coords.lat, coords.lng, kind, fetchNearby]);

  const handleGPS = () => {
    if (!navigator.geolocation) {
      showToast('GPS is not available on this device.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCityId('gps');
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: `My GPS Location (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
        });
        setLocating(false);
        showToast('Searching near your GPS location.');
      },
      () => {
        setLocating(false);
        showToast('Location permission denied. Select a city instead.');
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  const googleMapsSearchUrl = `https://www.google.com/maps/search/${encodeURIComponent(
    kind === 'mosque' ? 'mosque' : 'halal restaurant'
  )}/@${coords.lat},${coords.lng},14z`;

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

      <section className="rounded-3xl bg-gradient-to-br from-sky-700 via-blue-700 to-teal-700 p-6 text-white shadow-lg sm:p-7">
        <p className="flex items-center gap-1.5 text-xs font-medium text-sky-100">
          <MapPin className="h-3.5 w-3.5" />
          <span>{coords.label}</span>
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold sm:text-4xl">
          Masjid &amp; Halal Finder
        </h1>
        <p className="mt-1 text-sm text-sky-50/90">
          Find nearby mosques and halal food across Asia, Europe &amp; worldwide — powered by OpenStreetMap.
        </p>
      </section>

      {/* Filters & Location */}
      <section className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#E2E7E3] bg-white p-4 sm:flex-row sm:items-center dark:border-[#1E2A26] dark:bg-[#131B18]">
        <div className="inline-flex shrink-0 rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] p-1 dark:border-[#24322D] dark:bg-[#0D1311]">
          <button
            type="button"
            onClick={() => setKind('mosque')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
              kind === 'mosque' ? 'bg-[#0F766E] text-white' : 'text-[#52625B] dark:text-[#9AA9A2]'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
            Masjids
          </button>
          <button
            type="button"
            onClick={() => setKind('halal')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
              kind === 'halal' ? 'bg-amber-600 text-white' : 'text-[#52625B] dark:text-[#9AA9A2]'
            }`}
          >
            <Utensils className="h-3.5 w-3.5" />
            Halal Food
          </button>
        </div>

        <select
          value={cityId === 'gps' ? '' : cityId}
          onChange={(e) => {
            const c = WORLD_CITIES.find((x) => x.id === e.target.value);
            if (c) {
              setCityId(c.id);
              setCoords({ lat: c.lat, lng: c.lng, label: `${c.name}, ${c.country}` });
            }
          }}
          className="h-10 min-w-0 flex-1 rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 text-sm text-[#17211D] dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#EAF0EC]"
        >
          {cityId === 'gps' && <option value="">My GPS Location</option>}
          {WORLD_CITIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}, {c.country} ({c.region})
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleGPS}
          disabled={locating}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 px-4 text-xs font-semibold text-white cursor-pointer disabled:opacity-60"
        >
          <LocateFixed className="h-4 w-4" />
          {locating ? 'Locating…' : 'Use GPS'}
        </button>
      </section>

      {/* Instant External Map Action */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[#64746D] dark:text-[#8FA099]">
          Showing {places.length} nearby {kind === 'mosque' ? 'mosques' : 'halal places'} (within 5 km)
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void fetchNearby(coords.lat, coords.lng, kind)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#DCE3DE] bg-white px-3 py-1.5 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#1E2A26] dark:bg-[#131B18] dark:text-[#EAF0EC]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <a
            href={googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Open in Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          {error}
        </div>
      )}

      {/* Results List */}
      <section className="mt-4 space-y-2.5">
        {loading ? (
          <div className="rounded-2xl border border-[#E2E7E3] bg-white p-10 text-center text-sm text-[#52625B] dark:border-[#1E2A26] dark:bg-[#131B18] dark:text-[#9AA9A2]">
            Searching nearby places…
          </div>
        ) : (
          places.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2E7E3] bg-white p-4 shadow-xs dark:border-[#1E2A26] dark:bg-[#131B18]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${
                    kind === 'mosque'
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-700'
                      : 'bg-gradient-to-br from-amber-500 to-orange-600'
                  }`}
                >
                  {kind === 'mosque' ? <MapPin className="h-4.5 w-4.5" /> : <Utensils className="h-4.5 w-4.5" />}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    {p.name}
                  </p>
                  <p className="truncate text-xs text-[#64746D] dark:text-[#8FA099]">
                    {p.distanceKm.toFixed(1)} km away{p.address ? ` · ${p.address}` : ''}
                  </p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#0F766E] hover:bg-teal-50 dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#5EEAD4]"
              >
                Directions
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))
        )}
      </section>
    </div>
  );
};
