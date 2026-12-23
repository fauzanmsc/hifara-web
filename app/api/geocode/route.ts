import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '../../../lib/rate-limit';

export const runtime = 'nodejs';

type GeoResult = {
  label: string;
  address: string;
  lat: number;
  lng: number;
};

const HEADERS = {
  'User-Agent': 'HifaraRentalCar/1.0 (https://hifara-web.vercel.app)',
  Accept: 'application/json',
};

function buildIndoAddress(addr?: Record<string, string>, fallback?: string): string {
  if (!addr) return fallback || '';
  const parts: string[] = [];
  const primary =
    addr.amenity ||
    addr.building ||
    addr.residential ||
    addr.quarter ||
    addr.neighbourhood ||
    '';
  const road = [addr.road || addr.pedestrian || addr.footway || '', addr.house_number || '']
    .filter(Boolean)
    .join(' No. ');
  if (primary && !road.toLowerCase().includes(primary.toLowerCase())) parts.push(primary);
  if (road) parts.push(road);
  const sub = addr.suburb || addr.village || addr.hamlet || '';
  const district = addr.city_district || addr.district || '';
  const city = addr.city || addr.town || addr.county || addr.municipality || '';
  const state = addr.state || '';
  for (const seg of [sub, district, city, state]) {
    if (seg && !parts.some((p) => p.toLowerCase() === seg.toLowerCase())) {
      parts.push(seg);
    }
  }
  const joined = parts.filter(Boolean).join(', ');
  return joined || fallback || '';
}

async function reverseGoogle(lat: number, lng: number, apiKey: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&language=id&key=${encodeURIComponent(
        apiKey
      )}`,
      { signal: controller.signal, cache: 'no-store' }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      results?: Array<{ formatted_address?: string }>;
    };
    return json.results?.[0]?.formatted_address || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function reverseNominatim(lat: number, lng: number): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1&accept-language=id`,
      { signal: controller.signal, cache: 'no-store', headers: HEADERS }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      display_name?: string;
      address?: Record<string, string>;
    };
    return buildIndoAddress(json.address, json.display_name) || json.display_name || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function searchGoogle(q: string, apiKey: string): Promise<GeoResult[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        q
      )}&region=id&language=id&key=${encodeURIComponent(apiKey)}`,
      { signal: controller.signal, cache: 'no-store' }
    );
    if (!res.ok) return [];
    const json = (await res.json()) as {
      results?: Array<{
        formatted_address?: string;
        geometry?: { location?: { lat?: number; lng?: number } };
      }>;
    };
    return (json.results || [])
      .filter((r) => r.geometry?.location?.lat !== undefined && r.geometry?.location?.lng !== undefined)
      .slice(0, 6)
      .map((r) => {
        const full = r.formatted_address || q;
        return {
          label: full.split(',')[0] || full,
          address: full,
          lat: Number(r.geometry!.location!.lat),
          lng: Number(r.geometry!.location!.lng),
        };
      });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function searchNominatim(q: string): Promise<GeoResult[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const url =
      `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(q)}` +
      `&countrycodes=id&viewbox=98.40,3.82,99.00,3.32&bounded=0&limit=6&addressdetails=1&accept-language=id`;
    const res = await fetch(url, { signal: controller.signal, cache: 'no-store', headers: HEADERS });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      name?: string;
      display_name?: string;
      lat?: string;
      lon?: string;
      address?: Record<string, string>;
    }>;
    return (rows || [])
      .filter((r) => r.lat && r.lon)
      .map((r) => {
        const addr = buildIndoAddress(r.address, r.display_name);
        return {
          label: r.name || addr.split(',')[0] || q,
          address: addr || r.display_name || q,
          lat: Number(r.lat),
          lng: Number(r.lon),
        };
      });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(req: Request) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`geocode:${ip}`, { limit: 30, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json(
      { results: [], error: 'Terlalu banyak permintaan lokasi. Coba sesaat lagi.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(req.url);
  const apiKey =
    process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  const latParam = searchParams.get('lat');
  const lngParam = searchParams.get('lng');
  const q = (searchParams.get('q') || '').trim();

  if (latParam !== null && lngParam !== null) {
    const lat = Number(latParam);
    const lng = Number(lngParam);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return NextResponse.json({ error: 'Koordinat tidak valid' }, { status: 400 });
    }
    let address = apiKey ? await reverseGoogle(lat, lng, apiKey) : null;
    if (!address) address = await reverseNominatim(lat, lng);
    return NextResponse.json({
      lat: Number(lat.toFixed(6)),
      lng: Number(lng.toFixed(6)),
      address: address || `Koordinat ${lat.toFixed(5)}, ${lng.toFixed(5)}`,
    });
  }

  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  let results = apiKey ? await searchGoogle(q, apiKey) : [];
  if (!results.length) {
    results = await searchNominatim(q);
  }
  return NextResponse.json({ results });
}
