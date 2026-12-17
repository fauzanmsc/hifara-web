import { NextResponse } from 'next/server';

export type PlaceSuggestion = {
  id: string;
  label: string;
  secondary: string;
  category: string;
};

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

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').trim().slice(0, 120);

  if (q.length < 2) {
    return NextResponse.json({ suggestions: matchCurated(q), provider: 'curated' });
  }

  const googleKey = process.env.GOOGLE_PLACES_API_KEY || '';
  if (googleKey) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
        q
      )}&components=country:id&language=id&key=${encodeURIComponent(googleKey)}`;
      const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (res.ok) {
        const json = (await res.json()) as {
          predictions?: Array<{
            place_id: string;
            description: string;
            structured_formatting?: { main_text?: string; secondary_text?: string };
            types?: string[];
          }>;
        };
        const items: PlaceSuggestion[] = (json.predictions || []).slice(0, 6).map((p) => ({
          id: p.place_id,
          label: p.structured_formatting?.main_text || p.description,
          secondary: p.structured_formatting?.secondary_text || 'Indonesia',
          category: p.types?.includes('airport')
            ? 'Bandara'
            : p.types?.includes('lodging')
            ? 'Hotel'
            : p.types?.includes('train_station')
            ? 'Stasiun'
            : 'Lokasi',
        }));
        if (items.length > 0) {
          return NextResponse.json({ suggestions: items, provider: 'google' });
        }
      }
    } catch {
      /* fallback cleanly */
    }
  }

  // Fallback to OpenStreetMap Nominatim (Indonesia prioritized) + curated Medan/Sumut list
  const curated = matchCurated(q);
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=id&accept-language=id&limit=6&q=${encodeURIComponent(
      q
    )}`;
    const res = await fetch(nomUrl, {
      signal: controller.signal,
      headers: { 'User-Agent': 'HIFARA-Web/1.0 (https://hifara-web.vercel.app)' },
      cache: 'no-store',
    });
    clearTimeout(timer);
    if (res.ok) {
      const rows = (await res.json()) as Array<{
        place_id: number;
        display_name: string;
        name?: string;
        type?: string;
        class?: string;
      }>;
      const remote: PlaceSuggestion[] = (rows || []).map((r) => {
        const parts = r.display_name.split(',').map((s) => s.trim());
        const main = r.name || parts[0] || r.display_name;
        const sec = parts.slice(1, 4).join(', ') || 'Indonesia';
        const cat =
          r.type === 'aerodrome' || r.type === 'airport'
            ? 'Bandara'
            : r.type === 'hotel' || r.type === 'resort'
            ? 'Hotel'
            : r.type === 'station'
            ? 'Stasiun'
            : r.class === 'tourism'
            ? 'Wisata'
            : 'Lokasi';
        return {
          id: `osm-${r.place_id}`,
          label: main,
          secondary: sec,
          category: cat,
        };
      });

      const seen = new Set<string>();
      const merged = [...curated, ...remote].filter((item) => {
        const k = item.label.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
      return NextResponse.json({ suggestions: merged.slice(0, 7), provider: 'nominatim' });
    }
  } catch {
    /* ignore external network failure; keep curated suggestions */
  }

  return NextResponse.json({ suggestions: curated, provider: 'curated' });
}
