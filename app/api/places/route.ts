import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '../../../lib/rate-limit';

export type PlaceSuggestion = {
  id: string;
  label: string;
  secondary: string;
  category: string;
};

const MEDAN_LAT = 3.5952;
const MEDAN_LNG = 98.6722;

const CURATED_ID_PLACES: PlaceSuggestion[] = [
  { id: 'kno', label: 'Bandara Internasional Kualanamu (KNO)', secondary: 'Deli Serdang, Sumatera Utara', category: 'Bandara' },
  { id: 'stasiun-medan', label: 'Stasiun Kereta Api Medan', secondary: 'Jl. Prof. HM. Yamin, Medan Kota', category: 'Stasiun' },
  { id: 'medan-kota', label: 'Medan Kota', secondary: 'Kota Medan, Sumatera Utara', category: 'Kota / Kecamatan' },
  { id: 'medan-polonia', label: 'Medan Polonia', secondary: 'Kota Medan, Sumatera Utara', category: 'Kecamatan' },
  { id: 'medan-johor', label: 'Medan Johor', secondary: 'Kota Medan, Sumatera Utara', category: 'Kecamatan' },
  { id: 'medan-sunggal', label: 'Medan Sunggal', secondary: 'Kota Medan, Sumatera Utara', category: 'Kecamatan' },
  { id: 'medan-baru', label: 'Medan Baru', secondary: 'Kota Medan, Sumatera Utara', category: 'Kecamatan' },
  { id: 'jw-marriott', label: 'JW Marriott Hotel Medan', secondary: 'Jl. Putri Hijau No. 10, Medan', category: 'Hotel' },
  { id: 'adimulia', label: 'Adimulia Hotel Medan', secondary: 'Jl. Pangeran Diponegoro No. 8, Medan', category: 'Hotel' },
  { id: 'aryaduta', label: 'Hotel Aryaduta Medan', secondary: 'Jl. Kapten Maulana Lubis No. 8, Medan', category: 'Hotel' },
  { id: 'cambridge', label: 'Cambridge Hotel Medan', secondary: 'Jl. S. Parman No. 217, Medan', category: 'Hotel' },
  { id: 'podomoro', label: 'Podomoro City Deli Medan', secondary: 'Jl. Putri Hijau, Kesawan, Medan', category: 'Kawasan Bisnis' },
  { id: 'centre-point', label: 'Centre Point Mall Medan', secondary: 'Jl. Jawa No. 8, Medan Timur', category: 'Pusat Kota' },
  { id: 'sun-plaza', label: 'Sun Plaza Medan', secondary: 'Jl. K.H. Zainul Arifin, Medan Polonia', category: 'Pusat Kota' },
  { id: 'berastagi', label: 'Berastagi & Gundaling', secondary: 'Kabupaten Karo, Sumatera Utara', category: 'Wisata' },
  { id: 'parapat', label: 'Parapat — Danau Toba', secondary: 'Kabupaten Simalungun, Sumatera Utara', category: 'Wisata' },
  { id: 'samosir', label: 'Pulau Samosir — Danau Toba', secondary: 'Kabupaten Samosir, Sumatera Utara', category: 'Wisata' },
  { id: 'silangit', label: 'Bandara Internasional Sisingamangaraja XII (Silangit)', secondary: 'Tapanuli Utara, Sumatera Utara', category: 'Bandara' },
  { id: 'balige', label: 'Balige — Toba', secondary: 'Kabupaten Toba, Sumatera Utara', category: 'Kota' },
  { id: 'bukit-lawang', label: 'Bukit Lawang', secondary: 'Kabupaten Langkat, Sumatera Utara', category: 'Wisata' },
  { id: 'binjai', label: 'Kota Binjai', secondary: 'Sumatera Utara', category: 'Kota' },
  { id: 'siantar', label: 'Kota Pematangsiantar', secondary: 'Sumatera Utara', category: 'Kota' },
  { id: 'tebing-tinggi', label: 'Kota Tebing Tinggi', secondary: 'Sumatera Utara', category: 'Kota' },
  { id: 'kisaran', label: 'Kisaran — Asahan', secondary: 'Kabupaten Asahan, Sumatera Utara', category: 'Kota' },
  { id: 'rantau-prapat', label: 'Rantau Prapat', secondary: 'Labuhanbatu, Sumatera Utara', category: 'Kota' },
  { id: 'sibolga', label: 'Kota Sibolga', secondary: 'Sumatera Utara', category: 'Kota' },
];

function matchCurated(q: string): PlaceSuggestion[] {
  const clean = q.trim().toLowerCase();
  if (!clean) return CURATED_ID_PLACES.slice(0, 8);
  return CURATED_ID_PLACES.filter((p) =>
    `${p.label} ${p.secondary} ${p.category}`.toLowerCase().includes(clean)
  ).slice(0, 6);
}

function mapGoogleCategory(types?: string[]): string {
  const set = new Set((types || []).map((t) => t.toLowerCase()));
  if (set.has('airport')) return 'Bandara';
  if (set.has('lodging') || set.has('hotel') || set.has('resort_hotel')) return 'Hotel';
  if (set.has('train_station') || set.has('transit_station')) return 'Stasiun';
  if (set.has('tourist_attraction') || set.has('park')) return 'Wisata';
  if (set.has('restaurant') || set.has('cafe')) return 'Kuliner';
  if (set.has('hospital') || set.has('clinic')) return 'Kesehatan';
  if (set.has('shopping_mall') || set.has('store')) return 'Belanja';
  if (set.has('establishment') || set.has('point_of_interest')) return 'Tempat / Bisnis';
  return 'Lokasi';
}

async function queryGooglePlacesNew(q: string, apiKey: string): Promise<PlaceSuggestion[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch('https://places.googleapis.com/v1/places:autocomplete', {
      method: 'POST',
      signal: controller.signal,
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask':
          'suggestions.placePrediction.placeId,suggestions.placePrediction.structuredFormat,suggestions.placePrediction.text,suggestions.placePrediction.types',
      },
      body: JSON.stringify({
        input: q,
        languageCode: 'id',
        includedRegionCodes: ['id'],
        locationBias: {
          circle: {
            center: { latitude: MEDAN_LAT, longitude: MEDAN_LNG },
            radius: 50000.0,
          },
        },
      }),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      suggestions?: Array<{
        placePrediction?: {
          placeId?: string;
          text?: { text?: string };
          structuredFormat?: {
            mainText?: { text?: string };
            secondaryText?: { text?: string };
          };
          types?: string[];
        };
      }>;
    };
    return (json.suggestions || [])
      .map((s) => s.placePrediction)
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 7)
      .map((p, idx) => ({
        id: p.placeId || `gnew-${idx}`,
        label: p.structuredFormat?.mainText?.text || p.text?.text || q,
        secondary: p.structuredFormat?.secondaryText?.text || 'Indonesia',
        category: mapGoogleCategory(p.types),
      }));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function queryGooglePlacesClassic(q: string, apiKey: string): Promise<PlaceSuggestion[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const url =
      `https://maps.googleapis.com/maps/api/place/autocomplete/json` +
      `?input=${encodeURIComponent(q)}` +
      `&components=country:id&language=id` +
      `&location=${MEDAN_LAT},${MEDAN_LNG}&radius=50000` +
      `&key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      predictions?: Array<{
        place_id: string;
        description: string;
        structured_formatting?: { main_text?: string; secondary_text?: string };
        types?: string[];
      }>;
    };
    return (json.predictions || []).slice(0, 7).map((p) => ({
      id: p.place_id,
      label: p.structured_formatting?.main_text || p.description,
      secondary: p.structured_formatting?.secondary_text || 'Indonesia',
      category: mapGoogleCategory(p.types),
    }));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function queryPhoton(q: string): Promise<PlaceSuggestion[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&lat=${MEDAN_LAT}&lon=${MEDAN_LNG}&limit=7`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'HIFARA-Web/1.0' },
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      features?: Array<{
        properties?: {
          osm_id?: number;
          name?: string;
          street?: string;
          district?: string;
          city?: string;
          state?: string;
          country?: string;
          countrycode?: string;
          osm_value?: string;
        };
      }>;
    };
    return (json.features || [])
      .map((f) => f.properties)
      .filter((p): p is NonNullable<typeof p> => Boolean(p && p.name && (!p.countrycode || p.countrycode.toUpperCase() === 'ID')))
      .slice(0, 6)
      .map((p, idx) => {
        const secParts = [p.street, p.district, p.city, p.state].filter(Boolean);
        return {
          id: `ph-${p.osm_id || idx}`,
          label: p.name || q,
          secondary: secParts.join(', ') || 'Indonesia',
          category:
            p.osm_value === 'aerodrome'
              ? 'Bandara'
              : p.osm_value === 'hotel'
              ? 'Hotel'
              : p.osm_value === 'station'
              ? 'Stasiun'
              : 'Lokasi',
        };
      });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function queryNominatim(q: string): Promise<PlaceSuggestion[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=id&accept-language=id&limit=6&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'HIFARA-Web/1.0 (https://hifara-web.vercel.app)' },
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      place_id: number;
      display_name: string;
      name?: string;
      type?: string;
      class?: string;
    }>;
    return (rows || []).map((r) => {
      const parts = r.display_name.split(',').map((s) => s.trim());
      return {
        id: `osm-${r.place_id}`,
        label: r.name || parts[0] || r.display_name,
        secondary: parts.slice(1, 4).join(', ') || 'Indonesia',
        category:
          r.type === 'aerodrome' || r.type === 'airport'
            ? 'Bandara'
            : r.type === 'hotel' || r.type === 'resort'
            ? 'Hotel'
            : r.type === 'station'
            ? 'Stasiun'
            : r.class === 'tourism'
            ? 'Wisata'
            : 'Lokasi',
      };
    });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function dedupe(items: PlaceSuggestion[]): PlaceSuggestion[] {
  const seen = new Set<string>();
  return items.filter((it) => {
    const key = `${it.label.toLowerCase()}|${it.secondary.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function GET(req: Request) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`places:${ip}`, { limit: 60, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json(
      { suggestions: [], error: 'Terlalu banyak pencarian. Coba sesaat lagi.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').trim().slice(0, 140);
  const googleKey =
    process.env.GOOGLE_PLACES_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    '';

  if (q.length < 2) {
    return NextResponse.json({
      suggestions: matchCurated(q),
      provider: 'curated',
      googleEnabled: Boolean(googleKey),
    });
  }

  // 1. Official Google Maps Places API (New v1 first, then Classic fallback)
  if (googleKey) {
    const newItems = await queryGooglePlacesNew(q, googleKey);
    if (newItems.length > 0) {
      return NextResponse.json({
        suggestions: newItems,
        provider: 'google-places-v1',
        googleEnabled: true,
      });
    }
    const classicItems = await queryGooglePlacesClassic(q, googleKey);
    if (classicItems.length > 0) {
      return NextResponse.json({
        suggestions: classicItems,
        provider: 'google-places-classic',
        googleEnabled: true,
      });
    }
  }

  // 2. Free OSM fallback (Photon POI + Nominatim + Curated Medan/Sumut)
  const curated = matchCurated(q);
  const [photonItems, nomItems] = await Promise.all([queryPhoton(q), queryNominatim(q)]);
  const merged = dedupe([...curated, ...photonItems, ...nomItems]).slice(0, 8);

  return NextResponse.json({
    suggestions: merged,
    provider: merged.length > curated.length ? 'osm-poi' : 'curated',
    googleEnabled: Boolean(googleKey),
  });
}
