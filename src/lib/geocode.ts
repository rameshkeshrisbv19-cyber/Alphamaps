/**
 * Geocoding.
 *  - searchPlaces(): Photon forward search with a Nominatim search fallback
 *    (Photon alone intermittently times out for users), designed for typeahead.
 *  - reversePlace(): Nominatim reverse lookup for tapped points without a name.
 *
 * Usage policy compliance: every request goes through one shared throttle
 * (≤ 1 request per second), results are cached, and callers debounce + abort.
 */
import { GEOCODING } from '../config';
import { createCache, createThrottle, isAbortError, requestJson } from './http';
import type { LatLng } from '../types';

export interface PlaceResult extends LatLng {
  id: string;
  name: string;
  subtitle: string;
  kind: string;
}

const throttle = createThrottle(GEOCODING.minIntervalMs);
const searchCache = createCache<PlaceResult[]>();
const reverseCache = createCache<PlaceResult | null>(300);

/* ---------- helpers ---------- */

const unique = (parts: (string | number | undefined | null)[]): string[] => [
  ...new Set(parts.filter((p) => p !== undefined && p !== null && p !== '').map(String)),
];

/* ---------- Photon (forward search) ---------- */

interface PhotonFeature {
  geometry: { coordinates: [number, number] };
  properties: Record<string, string | number | undefined>;
}
interface PhotonResponse {
  features: PhotonFeature[];
}

// Photon only accepts a handful of language codes; others use its default names.
const PHOTON_LANGS = ['en', 'de', 'fr', 'it'];

export async function searchPlaces(
  query: string,
  opts: { lang: string; near?: LatLng | null; signal?: AbortSignal },
): Promise<PlaceResult[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const params = new URLSearchParams({ q, limit: '6' });
  if (PHOTON_LANGS.includes(opts.lang)) params.set('lang', opts.lang);
  if (opts.near) {
    // Bias results towards where the user is.
    params.set('lat', opts.near.lat.toFixed(5));
    params.set('lon', opts.near.lng.toFixed(5));
  }
  const url = `${GEOCODING.photon}?${params.toString()}`;

  const cached = searchCache.get(url);
  if (cached) return cached;

  // Photon is fast when healthy but intermittently slow/rate-limited, which
  // surfaced to users as search timeouts. Try Photon with a short timeout,
  // then fall back to Nominatim search (same shared ≤1 req/s throttle), and
  // also fall back when Photon returns nothing (small villages/markets).
  let photonError: unknown;
  try {
    const data = await throttle(
      () => requestJson<PhotonResponse>(url, { signal: opts.signal, timeoutMs: 12000 }),
      opts.signal,
    );
    const results: PlaceResult[] = data.features.map((f, i) => {
      const p = f.properties;
      const street = [p.street, p.housenumber].filter(Boolean).join(' ');
      return {
        id: `${p.osm_type ?? 'x'}${p.osm_id ?? i}`,
        name: String(p.name || street || p.city || 'Unnamed place'),
        subtitle: unique([street, p.district, p.city, p.state, p.country]).join(', '),
        kind: String(p.osm_value ?? p.type ?? 'place'),
        lng: f.geometry.coordinates[0],
        lat: f.geometry.coordinates[1],
      };
    });
    if (results.length) {
      searchCache.set(url, results);
      return results;
    }
  } catch (err) {
    if (isAbortError(err) || opts.signal?.aborted) throw err;
    photonError = err;
  }

  try {
    const results = await nominatimSearch(q, opts);
    if (results.length) searchCache.set(url, results);
    return results;
  } catch (err) {
    if (isAbortError(err) || opts.signal?.aborted) throw err;
    // Both providers failed: surface the original Photon error (typically
    // the timeout/offline explanation the UI already phrases well).
    throw photonError ?? err;
  }
}

/* ---------- Nominatim (forward search fallback) ---------- */

interface NominatimSearchItem {
  place_id?: number;
  osm_id?: number;
  lat?: string;
  lon?: string;
  name?: string;
  display_name?: string;
  type?: string;
  addresstype?: string;
  address?: Record<string, string>;
}

async function nominatimSearch(
  q: string,
  opts: { lang: string; near?: LatLng | null; signal?: AbortSignal },
): Promise<PlaceResult[]> {
  const params = new URLSearchParams({ q, format: 'jsonv2', limit: '6', addressdetails: '1' });
  if (opts.lang && opts.lang !== 'local') params.set('accept-language', opts.lang);
  if (opts.near) {
    // View-box bias towards the user (soft bias, not a hard filter).
    const d = 1.5;
    params.set(
      'viewbox',
      `${Math.max(-180, opts.near.lng - d)},${Math.min(90, opts.near.lat + d)},${Math.min(180, opts.near.lng + d)},${Math.max(-90, opts.near.lat - d)}`,
    );
    params.set('bounded', '0');
  }
  const data = await throttle(
    () =>
      requestJson<NominatimSearchItem[]>(`${GEOCODING.nominatim}/search?${params.toString()}`, {
        signal: opts.signal,
        timeoutMs: 20000,
      }),
    opts.signal,
  );
  if (!Array.isArray(data)) return [];
  return data.map((item, i) => {
    const a = item.address ?? {};
    const roadName = a.road || a.pedestrian || a.footway || a.path;
    const street = roadName ? [roadName, a.house_number].filter(Boolean).join(' ') : undefined;
    const name =
      item.name || street || a.neighbourhood || a.suburb || a.city || (item.display_name ?? '').split(',')[0] || 'Unnamed place';
    const subtitle = unique([
      street,
      a.neighbourhood ?? a.suburb,
      a.city ?? a.town ?? a.village,
      a.state,
      a.country,
    ])
      .filter((s) => s !== name)
      .join(', ');
    return {
      id: String(item.place_id ?? item.osm_id ?? i),
      name,
      subtitle,
      kind: item.addresstype || item.type || 'place',
      lat: Number(item.lat),
      lng: Number(item.lon),
    };
  });
}

/* ---------- Nominatim (reverse lookup) ---------- */

interface NominatimReverse {
  place_id?: number;
  lat?: string;
  lon?: string;
  name?: string;
  display_name?: string;
  type?: string;
  category?: string;
  error?: string;
  address?: Record<string, string>;
}

export async function reversePlace(
  at: LatLng,
  lang: string,
  signal?: AbortSignal,
): Promise<PlaceResult | null> {
  const key = `${at.lat.toFixed(5)},${at.lng.toFixed(5)},${lang}`;
  const cached = reverseCache.get(key);
  if (cached !== undefined) return cached;

  const params = new URLSearchParams({
    format: 'jsonv2',
    lat: String(at.lat),
    lon: String(at.lng),
    zoom: '18',
    addressdetails: '1',
  });
  if (lang && lang !== 'local') params.set('accept-language', lang);

  const data = await throttle(
    () => requestJson<NominatimReverse>(`${GEOCODING.nominatim}/reverse?${params.toString()}`, { signal }),
    signal,
  );
  if (!data || data.error || data.lat === undefined) {
    reverseCache.set(key, null);
    return null;
  }

  const a = data.address ?? {};
  // OpenStreetMap names every way, not just motor vehicles: include paths,
  // footways and cycleways so the exact name under the tap is used.
  const roadName =
    a.road || a.pedestrian || a.footway || a.path || a.cycleway || a.track || a.residential;
  const name =
    data.name ||
    roadName ||
    a.neighbourhood ||
    a.suburb ||
    a.city ||
    (data.display_name ?? '').split(',')[0] ||
    'Dropped pin';
  const street = roadName ? [roadName, a.house_number].filter(Boolean).join(' ') : undefined;
  const parts = unique([
    street,
    a.neighbourhood ?? a.suburb,
    a.city ?? a.town ?? a.village,
    a.state,
    a.country,
  ]).filter((s) => s !== name);

  const result: PlaceResult = {
    id: String(data.place_id ?? key),
    name,
    subtitle: parts.join(', '),
    kind: data.category ?? data.type ?? 'place',
    lat: Number(data.lat),
    lng: Number(data.lon),
  };
  reverseCache.set(key, result);
  return result;
}
