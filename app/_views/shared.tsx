import Estimate from "../estimate";
import AdminOfflineBookingForm from "../components/AdminOfflineBookingForm";
import LuxuryDatePicker from "../components/LuxuryDatePicker";
import RentalSchedulePicker from "../components/RentalSchedulePicker";
import DestinationField from "../components/DestinationField";
import RentalTypeBookingField from "../components/RentalTypeBookingField";
import Link from "next/link";
import type { Metadata } from "next";
import {
  configured,
  db,
  identity,
  rows,
  rowsWhere,
  publicRows,
  rupiah,
  waktu,
  label,
} from "../../lib/db";
import { INVOICE_COMPANY } from "../../lib/invoice";
import {
  enrichFleetRow,
  showcaseVehicles,
  showcasePackages,
  showcaseAddons,
  showcaseFaqs,
  showcasePartners,
  testimonials,
  type TestimonialItem,
  type FaqItem,
  type PartnerItem,
} from "../../lib/showcase";
import type { CatalogVehicle } from "../components/FleetCatalog";
import { bookingAction } from "../actions";

export type Row = Record<string, any>;
export type Search = Record<string, string | string[] | undefined>;
export const val = (q: Search, k: string) => (typeof q[k] === 'string' ? (q[k] as string) : '');

export const customerNav = [
  ['', 'Ringkasan'],
  ['reservasi', 'Reservasi saya'],
  ['penawaran', 'Penawaran'],
  ['pembayaran', 'Pembayaran'],
  ['notifikasi', 'Notifikasi'],
  ['profil', 'Profil'],
  ['bantuan', 'Bantuan'],
];

export const adminNav = [
  ['', 'Dashboard'],
  ['reservasi', 'Reservasi'],
  ['invoice', 'Invoice & Tagihan'],
  ['pembayaran', 'Pembayaran'],
  ['monitoring', 'Monitoring Layanan'],
  ['armada', 'Unit Kendaraan'],
  ['paket', 'Paket Rental'],
  ['layanan-tambahan', 'Layanan Tambahan'],
  ['driver', 'Data Driver'],
  ['log-driver', 'Log Aktivitas Driver'],
  ['upah-driver', 'Upah Driver'],
  ['kelola-bbm', 'Kelola BBM'],
  ['rekap-pemasukan', 'Rekap Pemasukan'],
  ['rekap-pengeluaran', 'Rekap Pengeluaran'],
  ['laporan', 'Laporan Keuangan'],
  ['pelanggan', 'Database Pelanggan'],
  ['analisis-pemesanan', 'Analisis Pemesanan'],
  ['konten', 'Konten Website'],
  ['faq', 'FAQ'],
  ['media', 'Galeri & Media'],
  ['pengguna', 'Akses Pengguna'],
  ['pengaturan', 'Pengaturan Bisnis'],
];

export function Brand({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  return (
    <Link className="brand" href="/" aria-label="HIFARA Beranda">
      <img
        className="brand-logo"
        src={theme === 'dark' ? '/hifara-dark.svg' : '/hifara-light.svg'}
        alt="HIFARA — Transportasi & Perjalanan"
      />
    </Link>
  );
}

export function Btn({
  href,
  children,
  kind = '',
}: {
  href: string;
  children: React.ReactNode;
  kind?: string;
}) {
  return (
    <Link href={href} className={'btn ' + kind}>
      {children}
    </Link>
  );
}

export function Status({ value }: { value: any }) {
  return <span className={'pill ' + String(value)}>{label(value)}</span>;
}

export function Empty({ children = 'Belum ada data.' }: { children?: React.ReactNode }) {
  return <div className="blank">{children}</div>;
}

export function Hidden({ name, value }: { name: string; value: any }) {
  return <input type="hidden" name={name} value={String(value ?? '')} />;
}

export function Input({
  name,
  label: caption,
  type = 'text',
  value,
  required = false,
  placeholder,
  children,
}: {
  name: string;
  label: string;
  type?: string;
  value?: any;
  required?: boolean;
  placeholder?: string;
  children?: React.ReactNode;
}) {
  if (type === 'date' || type === 'datetime-local') {
    return (
      <LuxuryDatePicker
        name={name}
        label={caption}
        mode={type === 'date' ? 'date' : 'datetime'}
        defaultValue={value ? String(value) : ''}
        required={required}
      />
    );
  }
  return (
    <label className={type === 'checkbox' ? 'check' : ''}>
      {type === 'checkbox' ? (
        <>
          <input type="checkbox" name={name} defaultChecked={!!value} required={required} />
          {caption}
        </>
      ) : (
        <>
          {caption}
          {type === 'textarea' ? (
            <textarea
              name={name}
              defaultValue={value ?? ''}
              required={required}
              placeholder={placeholder}
              maxLength={10000}
            />
          ) : type === 'select' ? (
            <select name={name} defaultValue={value ?? ''} required={required}>
              {children}
            </select>
          ) : (
            <input
              name={name}
              type={type}
              defaultValue={type === 'file' ? undefined : value ?? ''}
              required={required}
              placeholder={placeholder}
              min={type === 'number' ? 0 : undefined}
              step={type === 'number' ? 1 : undefined}
              accept={type === 'file' ? '.jpg,.jpeg,.png,.pdf,.webp' : undefined}
            />
          )}
        </>
      )}
    </label>
  );
}

export function resolvePageHeroImage(eyebrow: string, title: string, explicit?: string) {
  if (explicit) return explicit;
  const hay = `${eyebrow} ${title}`.toLowerCase();
  if (hay.includes('hiace')) return '/images/hiace-premio-vip.jpg';
  if (hay.includes('pearl') || hay.includes('wedding')) return '/images/alphard-pearl.jpg';
  if (hay.includes('galeri') || hay.includes('kabin')) return '/images/alphard-interior.jpg';
  if (hay.includes('dokumentasi') || hay.includes('layanan tambahan')) return '/images/addon-photography.jpg';
  if (hay.includes('korporat') || hay.includes('kontak') || hay.includes('concierge') || hay.includes('company') || hay.includes('profil')) {
    return '/images/chauffeur-corporate.jpg';
  }
  if (hay.includes('armada') || hay.includes('alphard')) return '/images/alphard-executive.jpg';
  return '/images/hero-alphard.jpg';
}

export function PageHero({
  eyebrow,
  title,
  desc,
  actions,
  bgImage,
  extraBottom = false,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  actions?: React.ReactNode;
  bgImage?: string;
  extraBottom?: boolean;
}) {
  const photo = resolvePageHeroImage(eyebrow, title, bgImage);
  return (
    <section className={`page-hero ${extraBottom ? 'has-overlap' : ''}`}>
      <img src={photo} alt="" aria-hidden="true" className="page-hero-bg" />
      <div className="page-hero-multiply" aria-hidden="true" />
      <div className="page-hero-vignette" aria-hidden="true" />
      <div className="wrap page-hero-inner">
        <div className="page-hero-copy">
          <span className="page-hero-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {desc && <p>{desc}</p>}
        </div>
        {actions && <div className="page-hero-actions">{actions}</div>}
      </div>
    </section>
  );
}

export function DataTable({
  heads,
  items,
}: {
  heads: string[];
  items: React.ReactNode[][];
}) {
  return items.length ? (
    <div className="tablebox" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {heads.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <Empty />
  );
}

export async function list(table: string) {
  return (await rows(table)) as Row[];
}

export async function publicPackagesList() {
  return (await publicRows('packages', 'id,slug,name,description,active,quote_only,created_at')) as Row[];
}

export async function publicAddonsList() {
  return (await publicRows('addons', 'id,name,description,active,created_at')) as Row[];
}

export async function safeBookingRequests(): Promise<Row[]> {
  if (!configured()) return [];
  try {
    const s = await db();
    const { data, error } = await s
      .from('booking_requests')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);
    if (error || !Array.isArray(data)) return [];
    return data as Row[];
  } catch {
    return [];
  }
}

export async function one(table: string, col: string, id: string) {
  if (!configured()) return null;
  const s = await db();
  const { data, error } = await s.from(table).select('*').eq(col, id).maybeSingle();
  if (error) throw new Error('Data tidak tersedia');
  return data as Row | null;
}

export const OFFICIAL_ADDRESS = 'Medan Resort City Cluster Holland Blok ZZ No 8-9, Medan Johor';
export const OFFICIAL_MAP_LAT = 3.50924;
export const OFFICIAL_MAP_LNG = 98.67551;

export async function settings() {
  const [base, ext] = await Promise.all([
    one('settings', 'id', 'main'),
    one('content', 'slug', 'site-config-ext'),
  ]);
  let parsedExt: Record<string, unknown> = {};
  if (ext?.body) {
    try {
      const obj = JSON.parse(String(ext.body));
      if (obj && typeof obj === 'object') parsedExt = obj as Record<string, unknown>;
    } catch {
      // ignore malformed json
    }
  }
  if (!base && !Object.keys(parsedExt).length) {
    return {
      address: OFFICIAL_ADDRESS,
      map_lat: OFFICIAL_MAP_LAT,
      map_lng: OFFICIAL_MAP_LNG,
    } as Row;
  }
  const merged: Row = { ...(base || {}) };
  for (const [k, v] of Object.entries(parsedExt)) {
    if (merged[k] === undefined || merged[k] === '' || merged[k] === null) {
      merged[k] = v;
    }
  }
  const rawAddr = String(merged.address || '').trim();
  if (!rawAddr || rawAddr.startsWith('Medan Kota, Sumatera Utara')) {
    merged.address = OFFICIAL_ADDRESS;
  }
  const rawLat = Number(merged.map_lat);
  const rawLng = Number(merged.map_lng);
  if (!Number.isFinite(rawLat) || !rawLat || Math.abs(rawLat - 3.5952) < 0.0001) {
    merged.map_lat = OFFICIAL_MAP_LAT;
  }
  if (!Number.isFinite(rawLng) || !rawLng || Math.abs(rawLng - 98.6722) < 0.0001) {
    merged.map_lng = OFFICIAL_MAP_LNG;
  }
  return merged;
}

export function buildCatalogVehicles(dbFleet: Row[]): CatalogVehicle[] {
  const canonicalKeys = ['hiace-premio', 'alphard-vellfire', 'innova-reborn-zenix', 'mercedes-benz'];
  const matchCanonical = (row: Row): string | null => {
    const hay = `${row.slug || ''} ${row.name || ''}`.toLowerCase();
    if (hay.includes('hiace') || hay.includes('premio')) return 'hiace-premio';
    if (hay.includes('alphard') || hay.includes('vellfire') || hay.includes('villfier')) return 'alphard-vellfire';
    if (hay.includes('innova') || hay.includes('reborn') || hay.includes('zenix')) return 'innova-reborn-zenix';
    if (hay.includes('mercedes') || hay.includes('marcedes') || hay.includes('benz') || hay.includes('mercy')) {
      return 'mercedes-benz';
    }
    return null;
  };

  // Map the 4 official catalog units in exact order, binding DB row IDs/custom images when present
  const dbByCanonical = new Map<string, Row>();
  const extraCustomDb: Row[] = [];
  for (const row of dbFleet) {
    const key = matchCanonical(row);
    if (key) {
      // Prefer exact canonical slug match if multiple legacy rows exist
      const prev = dbByCanonical.get(key);
      if (!prev || String(row.slug) === key) {
        dbByCanonical.set(key, row);
      }
    } else {
      extraCustomDb.push(row);
    }
  }

  const official: CatalogVehicle[] = showcaseVehicles.map((sv) => {
    const matchedDb = dbByCanonical.get(sv.slug);
    if (!matchedDb) return { ...sv, id: sv.slug, isFromDb: false };
    const customImg =
      matchedDb.image_url &&
      !String(matchedDb.image_url).includes('alphard-pearl') &&
      !String(matchedDb.image_url).includes('hiace-executive')
        ? String(matchedDb.image_url)
        : sv.image;
    return {
      ...sv,
      id: String(matchedDb.id || sv.slug),
      dbId: matchedDb.id ? String(matchedDb.id) : undefined,
      image: customImg,
      gallery:
        customImg !== sv.image
          ? [{ src: customImg, caption: sv.name }, ...sv.gallery.slice(1)]
          : sv.gallery,
      isFromDb: true,
    };
  });

  const customExtras: CatalogVehicle[] = extraCustomDb
    .filter((r) => !canonicalKeys.includes(String(r.slug)))
    .map((r) => enrichFleetRow(r));

  return [...official, ...customExtras];
}

export function buildPackages(dbPackages: Row[]) {
  if (!dbPackages.length) return showcasePackages.map((p) => ({ ...p, dbId: undefined as string | undefined }));
  const imgs = [
    '/images/chauffeur-corporate.jpg',
    '/images/hero-alphard.jpg',
    '/images/alphard-pearl.jpg',
    '/images/hiace-premio-vip.jpg',
  ];
  const matchFallback = (p: Row, i: number) => {
    const exact = showcasePackages.find((s) => s.slug === p.slug);
    if (exact) return exact;
    const hay = `${p.slug || ''} ${p.name || ''} ${p.description || ''}`.toLowerCase();
    if (hay.includes('bandara') || hay.includes('airport') || hay.includes('kno') || hay.includes('kualanamu')) {
      return showcasePackages[1];
    }
    if (hay.includes('wedding') || hay.includes('pengantin') || hay.includes('nikah')) {
      return showcasePackages[2];
    }
    if (hay.includes('toba') || hay.includes('wisata') || hay.includes('dinas') || hay.includes('korporat') || hay.includes('overland')) {
      return showcasePackages[3];
    }
    return showcasePackages[i % showcasePackages.length];
  };
  const mapped = dbPackages.map((p, i) => {
    const fallback = matchFallback(p, i);
    return {
      slug: String(p.slug),
      name: String(p.name),
      badge: p.quote_only ? 'Layanan Khusus' : fallback.badge,
      scopeTag: fallback.scopeTag,
      duration: fallback.duration,
      quote_only: !!p.quote_only,
      description: p.description || fallback.description,
      features: fallback.features,
      image: imgs[i % imgs.length],
      ctaLabel: fallback.ctaLabel,
      ctaWaPrompt: fallback.ctaWaPrompt,
      secondaryLabel: fallback.secondaryLabel,
      secondaryHref: fallback.secondaryHref,
      dbId: String(p.id),
    };
  });
  const used = new Set(mapped.map((m) => m.slug));
  const extra = showcasePackages
    .filter((s) => !used.has(s.slug) && mapped.length < 4)
    .slice(0, Math.max(0, 4 - mapped.length))
    .map((s) => ({ ...s, dbId: undefined as string | undefined }));
  return [...mapped, ...extra];
}

export function buildAddons(dbAddons: Row[]) {
  if (!dbAddons.length) return showcaseAddons;
  return dbAddons.map((a, i) => {
    const hay = `${a.name || ''} ${a.description || ''}`.toLowerCase();
    let fallback = showcaseAddons[i % showcaseAddons.length];
    if (hay.includes('all') || hay.includes('lengkap') || hay.includes('bundl')) {
      fallback = showcaseAddons[3];
    } else if (hay.includes('drone') || hay.includes('aerial')) {
      fallback = showcaseAddons[2];
    } else if (
      hay.includes('video') ||
      hay.includes('reel') ||
      hay.includes('sinematik') ||
      hay.includes('cinematik')
    ) {
      fallback = showcaseAddons[1];
    } else if (hay.includes('foto') || hay.includes('photo')) {
      fallback = showcaseAddons[0];
    }
    return {
      id: String(a.id),
      name: String(a.name),
      category: fallback.category,
      description: a.description || fallback.description,
      deliverables: fallback.deliverables,
      image: a.image_url || fallback.image,
    };
  });
}

export function buildTestimonials(dbContent: Row[]): TestimonialItem[] {
  const rows = dbContent.filter((x) => x.published && String(x.slug || '').startsWith('testimoni-'));
  if (!rows.length) return testimonials;
  const fallbackAvatars = ['/images/avatar-client-1.jpg', '/images/avatar-client-2.jpg', '/images/avatar-client-3.jpg'];
  return rows.map((r, i) => {
    const parts = String(r.title || '').split('|').map((s) => s.trim());
    return {
      author: parts[0] || 'Klien HIFARA',
      role: parts[1] || 'Pelanggan VIP · Medan',
      quote: String(r.body || ''),
      avatar: r.image_url || fallbackAvatars[i % fallbackAvatars.length],
      trip: 'Klien Terverifikasi HIFARA',
    };
  });
}

export function parseFaqRow(r: Row): {
  id: string;
  slug: string;
  category: string;
  question: string;
  answer: string;
  published: boolean;
} {
  const rawTitle = String(r.title || '').trim();
  const pipeIdx = rawTitle.indexOf('|');
  const category =
    pipeIdx > 0 && pipeIdx < 32 ? rawTitle.slice(0, pipeIdx).trim() || 'Umum' : 'Umum';
  const question = pipeIdx > 0 && pipeIdx < 32 ? rawTitle.slice(pipeIdx + 1).trim() : rawTitle;
  return {
    id: String(r.id || ''),
    slug: String(r.slug || ''),
    category,
    question,
    answer: String(r.body || '').trim(),
    published: Boolean(r.published),
  };
}

export function buildFaqs(dbContent: Row[]): FaqItem[] {
  const allFaqRows = dbContent.filter((x) => String(x.slug || '').startsWith('faq-'));
  if (allFaqRows.length === 0) {
    return showcaseFaqs;
  }
  return allFaqRows
    .filter((x) => x.published)
    .map(parseFaqRow)
    .filter((item) => item.question && item.answer)
    .map((item) => ({
      category: item.category,
      q: item.question,
      a: item.answer,
    }));
}

export function buildPartners(dbContent: Row[]): PartnerItem[] {
  const rows = dbContent.filter((x) => x.published && String(x.slug || '').startsWith('mitra-'));
  if (!rows.length) return showcasePartners;
  return rows.map((r) => {
    const name = String(r.title || 'Mitra HIFARA');
    const mono = name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    return {
      name,
      sector: String(r.body || 'Mitra Korporat Medan'),
      monogram: mono || 'HF',
      logo: r.image_url ? String(r.image_url) : undefined,
    };
  });
}

export function normalizeSocialUrl(raw: unknown, fallback: string): string {
  const value = String(raw || '').trim();
  if (!value) return fallback;
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(value)) return 'https://' + value;
  return fallback;
}

export function SocialLinks({ s }: { s: Row | null }) {
  const links = [
    {
      name: 'Instagram',
      href: normalizeSocialUrl(s?.instagram_url, 'https://instagram.com'),
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: normalizeSocialUrl(s?.tiktok_url, 'https://tiktok.com'),
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: normalizeSocialUrl(s?.facebook_url, 'https://facebook.com'),
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: normalizeSocialUrl(s?.youtube_url, 'https://youtube.com'),
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.5v-7l6.4 3.5-6.4 3.5Z" />
        </svg>
      ),
    },
  ];
  return (
    <div className="social-row" aria-label="Sosial media resmi HIFARA">
      {links.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
          title={item.name}
          aria-label={item.name}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}


export async function listWhere(
  table: string,
  column: string,
  value: string | boolean | number,
  order = "created_at",
  limit = 200
) {
  return (await rowsWhere(table, column, value, order, limit)) as Row[];
}

export function QuickBookingDock({ q = {} }: { q?: Search }) {
  return (
    <form className="booking-dock form" method="get" action="/reservasi">
      <div className="booking-dock-head">
        <div>
          <span className="eyebrow" style={{ marginBottom: 4 }}>
            Pengecekan Jadwal Real-Time
          </span>
          <h3>Cek Ketersediaan Alphard &amp; Hiace Premio</h3>
        </div>
        <small>Pilih tanggal &amp; durasi sewa — rentang jam otomatis disesuaikan</small>
      </div>
      <RentalSchedulePicker defaultStart={val(q, 'start')} defaultEnd={val(q, 'end')} compact />
      <div className="booking-dock-bottom">
        <DestinationField defaultValue={val(q, 'destination')} label="Tujuan Perjalanan" required />
        <Input name="passengers" label="Penumpang" type="number" value={val(q, 'passengers') || 4} required />
        <button className="btn gold btn-shine" type="submit">
          Cek Jadwal Tersedia →
        </button>
      </div>
      {val(q, 'fleet') && <Hidden name="fleet" value={val(q, 'fleet')} />}
      {val(q, 'package') && <Hidden name="package" value={val(q, 'package')} />}
    </form>
  );
}

export function SearchForm({ q = {}, actionPath = '/reservasi' }: { q?: Search; actionPath?: string }) {
  return (
    <form className="form card" method="get" action={actionPath}>
      <h3>Cek Jadwal Perjalanan</h3>
      <RentalSchedulePicker defaultStart={val(q, 'start')} defaultEnd={val(q, 'end')} />
      <div className="two">
        <DestinationField defaultValue={val(q, 'destination')} label="Tujuan Perjalanan" required />
        <Input name="passengers" label="Jumlah Penumpang" type="number" value={val(q, 'passengers') || 1} required />
      </div>
      {val(q, 'fleet') && <Hidden name="fleet" value={val(q, 'fleet')} />}
      {val(q, 'package') && <Hidden name="package" value={val(q, 'package')} />}
      <button className="btn gold btn-shine">Cek Ketersediaan Armada</button>
    </form>
  );
}


export async function BookingForm({
  q,
  admin = false,
  actionPath = '/reservasi',
}: {
  q: Search;
  admin?: boolean;
  actionPath?: string;
}) {
  const [s, a, rawFleet, rawPackages, rawAddons] = await Promise.all([
    settings(),
    identity(),
    list('fleet'),
    list('packages'),
    list('addons'),
  ]);
  let fleet = rawFleet.filter((x) => x.active);
  const packages = rawPackages.filter((x) => x.active);
  const addons = rawAddons.filter((x) => x.active);
  const start = val(q, 'start');
  const end = val(q, 'end');
  const pass = val(q, 'passengers');
  const checked = !!start && !!end && !!pass;
  let message = '';

  if (checked && configured()) {
    const valid = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
    if (!valid.test(start) || !valid.test(end) || !/^\d+$/.test(pass)) {
      fleet = [];
      message = 'Tanggal atau jumlah penumpang tidak valid.';
    } else {
      const client = await db();
      const { data, error } = await client.rpc('available_fleet', {
        p_start: start + ':00+07:00',
        p_end: end + ':00+07:00',
        p_passengers: Number(pass),
      });
      fleet = fleet.filter((x) => (data || []).includes(x.id));
      if (error) message = 'Pemeriksaan jadwal gagal.';
    }
  }

  if (!s?.booking_enabled) {
    return (
      <Empty>
        Reservasi online belum dibuka di pengaturan admin. Hubungi tim admin kami melalui halaman{' '}
        <Link href="/kontak">Kontak</Link> atau aktifkan di Panel Admin → Pengaturan.
      </Empty>
    );
  }

  const back =
    '/reservasi?' +
    new URLSearchParams(
      Object.entries(q).filter((x): x is [string, string] => typeof x[1] === 'string')
    ).toString();
  const customers = admin ? (await list('profiles')).filter((x) => x.role === 'customer') : [];

  if (admin) {
    if (!fleet.length || !packages.length) {
      return (
        <Empty>
          Belum ada armada atau paket aktif. Aktifkan minimal satu unit armada dan satu paket rental terlebih dahulu.
        </Empty>
      );
    }
    const enrichedFleet = fleet.map((x) => {
      const e = enrichFleetRow(x);
      return {
        id: String(x.id),
        name: String(x.name || e.name),
        capacity: Number(x.capacity || e.capacity || 6),
        category: String(e.category || 'Executive Fleet'),
        image: String(e.image || '/images/alphard-exterior.jpg'),
      };
    });
    return (
      <AdminOfflineBookingForm
        customers={customers.map((c) => ({
          id: String(c.id),
          name: String(c.name || 'Pelanggan'),
          phone: String(c.phone || ''),
        }))}
        fleet={enrichedFleet}
        packages={packages.map((p) => ({
          id: String(p.id),
          name: String(p.name || 'Paket'),
          price: Number(p.price || 0),
          quoteOnly: Boolean(p.quote_only),
        }))}
        addons={addons.map((ad) => ({
          id: String(ad.id),
          name: String(ad.name || 'Layanan Tambahan'),
          price: Number(ad.price || 0),
        }))}
        dpPercent={Number(s?.dp_percent || INVOICE_COMPANY.defaultDpPercent)}
        defaultStart={start}
        defaultEnd={end}
        defaultFleetId={val(q, 'fleet')}
        defaultPackageId={val(q, 'package')}
        defaultDestination={val(q, 'destination')}
        defaultPassengers={Number(pass) || 1}
        action={bookingAction}
      />
    );
  }

  return (
    <div className="stack">
      {!admin && <SearchForm q={q} actionPath={actionPath} />}
      {message && <div className="alert">{message}</div>}
      {!admin && !checked ? (
        <Empty>Isi tanggal mulai, durasi, rentang jam, tujuan, dan jumlah penumpang terlebih dahulu untuk melihat armada yang tersedia.</Empty>
      ) : !fleet.length || !packages.length ? (
        <Empty>Tidak ada armada atau paket tersedia pada jadwal ini. Coba tanggal lain atau hubungi tim kami.</Empty>
      ) : (
        <form className="form card" id="booking-form" action={bookingAction}>
          <div className="dash-card-head" style={{ marginBottom: 4 }}>
            <div>
              <h3>Rincian Pemesanan ({fleet.length} Armada Tersedia)</h3>
              <small>
                {!a && !admin
                  ? 'Anda memesan tanpa login (Tamu) — lengkapi data pemesan & keterangan perjalanan agar tim kami bisa langsung memproses.'
                  : 'Lengkapi rincian perjalanan Anda di bawah ini.'}
              </small>
            </div>
          </div>

          {!a && !admin && (
            <div className="guest-checkout-banner">
              <div>
                <strong>Pemesanan Cepat Tanpa Login</strong>
                <small>
                  Sudah punya akun pelanggan?{' '}
                  <Link href={'/masuk?next=' + encodeURIComponent(back)}>Masuk di sini</Link> agar
                  riwayat tersimpan otomatis di dashboard akun Anda.
                </small>
              </div>
              <span className="rule-chip">Mode Tamu Aktif</span>
            </div>
          )}

          {admin && (
            <>
              <Hidden name="offline" value="on" />
              <Input name="customer" label="Akun pelanggan" type="select" required>
                <option value="">Pilih pelanggan</option>
                {customers.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name} · {x.phone}
                  </option>
                ))}
              </Input>
            </>
          )}

          {!a && !admin && (
            <div className="guest-order-box">
              <Hidden name="guest_order" value="on" />
              <span className="eyebrow" style={{ marginBottom: 4 }}>
                Data Pemesan (Wajib Diisi)
              </span>
              <div className="two">
                <Input
                  name="guest_name"
                  label="Nama Lengkap Pemesan"
                  placeholder="Contoh: Budi Santoso"
                  required
                />
                <Input
                  name="guest_phone"
                  label="Nomor WhatsApp Aktif"
                  type="tel"
                  placeholder="Contoh: 0812xxxxxxxx"
                  required
                />
              </div>
              <Input
                name="guest_email"
                label="Email (Opsional — untuk salinan tagihan)"
                type="email"
                placeholder="nama@email.com"
              />
            </div>
          )}

          <RentalSchedulePicker defaultStart={start} defaultEnd={end} />
          <div className="two">
            <Input
              name="fleet"
              label="Armada"
              type="select"
              value={fleet.some((x) => x.id === val(q, 'fleet')) ? val(q, 'fleet') : fleet[0]?.id}
              required
            >
              {fleet.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name} · {x.capacity} penumpang
                </option>
              ))}
            </Input>
            <Input
              name="package"
              label="Paket"
              type="select"
              value={packages.some((x) => x.id === val(q, 'package')) ? val(q, 'package') : packages[0]?.id}
              required
            >
              {packages.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name} — {x.quote_only ? 'Minta penawaran' : rupiah(x.price) + '/hari (12 jam)'}
                </option>
              ))}
            </Input>
          </div>
          <div className="two">
            <DestinationField defaultValue={val(q, 'destination')} label="Tujuan Perjalanan" required />
            <Input
              name="pickup"
              label="Alamat Lengkap Penjemputan"
              placeholder="Contoh: Hotel JW Marriott Medan / Terminal Kedatangan KNO"
              required
            />
          </div>
          <div className="two">
            <RentalTypeBookingField />
            <Input name="passengers" label="Jumlah penumpang" type="number" value={pass || 1} required />
          </div>
          <h3>Layanan Tambahan</h3>
          {addons.map((x) => (
            <label className="check" key={x.id}>
              <input type="checkbox" name="addons" value={x.id} />
              {x.name} · {rupiah(x.price)}
            </label>
          ))}
          <Input
            name="notes"
            label={
              !a && !admin
                ? 'Keterangan Pemesanan (Wajib — tulis rute detail, nomor penerbangan, agenda, atau kebutuhan khusus)'
                : 'Keterangan / catatan perjalanan'
            }
            type="textarea"
            placeholder="Contoh: Penjemputan penerbangan GA-184 tiba 09:00 di Kualanamu, lanjut ke Hotel Santika Medan dan rapat di Jl. Diponegoro."
            required={!a && !admin}
          />
          <p>
            Durasi sewa standar 12 jam per hari, ditambah layanan tambahan sesuai pilihan. DP{' '}
            {s.dp_percent}%. Harga final dihitung oleh server. Paket khusus menunggu penawaran admin.
          </p>
          <Estimate
            packages={packages.map((x) => ({
              id: x.id,
              price: Number(x.price),
              quote_only: x.quote_only,
            }))}
            addons={addons.map((x) => ({ id: x.id, price: Number(x.price) }))}
            dp={Number(s.dp_percent)}
          />
          <button className="btn gold btn-shine">
            {!a && !admin ? 'Kirim Pesanan Sekarang →' : 'Ajukan Reservasi'}
          </button>
        </form>
      )}
    </div>
  );
}


export function bookingStatus(b: Row) {
  return b.status === 'menunggu_dp' && b.hold_until && new Date(b.hold_until).getTime() <= Date.now()
    ? 'kedaluwarsa'
    : b.status;
}

export function formatPeriodWib(period: unknown): string {
  const raw = String(period || '').trim();
  if (!raw) return '—';
  const matches = raw.match(/"([^"]+)"/g);
  if (matches && matches.length >= 2) {
    const startRaw = matches[0].replace(/"/g, '').replace(' ', 'T');
    const endRaw = matches[1].replace(/"/g, '').replace(' ', 'T');
    const d1 = new Date(startRaw);
    const d2 = new Date(endRaw);
    if (!Number.isNaN(d1.getTime()) && !Number.isNaN(d2.getTime())) {
      return `${waktu(d1.toISOString())} – ${waktu(d2.toISOString())}`;
    }
  }
  return raw;
}


export const PAGE_META: Record<
  string,
  { title: string; ogTitle: string; desc: string; tag: string; img: string; noindex?: boolean }
> = {
  '': {
    title: 'Hifara Car Rental & Travel',
    ogTitle: 'Hifara Car Rental & Travel',
    desc: 'Rental Toyota Alphard & Hiace Premio lengkap dengan supir profesional untuk Medan, Bandara Kualanamu (KNO), Berastagi & Danau Toba.',
    tag: 'HIFARA CAR RENTAL & TRAVEL',
    img: 'hero',
  },
  armada: {
    title: 'Katalog Armada VIP',
    ogTitle: 'Armada Alphard & Hiace Premio',
    desc: 'Pilihan Toyota Alphard HEV & Hiace Premio VIP terawat resmi lengkap dengan supir berseragam di Medan.',
    tag: 'KATALOG ARMADA',
    img: 'alphard',
  },
  'paket-rental': {
    title: 'Paket Rental & Tarif',
    ogTitle: 'Paket Perjalanan Eksklusif',
    desc: 'Paket airport transfer Kualanamu, wedding car, perjalanan dinas korporat, hingga wisata Danau Toba.',
    tag: 'PAKET RENTAL',
    img: 'corporate',
  },
  dokumentasi: {
    title: 'Layanan Dokumentasi',
    ogTitle: 'Fotografi, Video & Drone 4K',
    desc: 'Lengkapi perjalanan VIP Anda dengan kru fotografer, videografer sinematik, dan pilot drone profesional.',
    tag: 'DOKUMENTASI',
    img: 'photo',
  },
  'layanan-tambahan': {
    title: 'Layanan Tambahan',
    ogTitle: 'Layanan Dokumentasi & Kru',
    desc: 'Tambahkan layanan foto, video sinematik, dan drone 4K langsung bersama reservasi armada HIFARA.',
    tag: 'LAYANAN TAMBAHAN',
    img: 'photo',
  },
  perusahaan: {
    title: 'Layanan Korporat & VIP',
    ogTitle: 'Mobilitas Korporat & Direksi',
    desc: 'Solusi armada terjadwal untuk tamu perusahaan, konferensi, dan kontrak bulanan di Medan.',
    tag: 'KORPORAT',
    img: 'corporate',
  },
  galeri: {
    title: 'Galeri Kabin & Armada',
    ogTitle: 'Galeri Kabin First-Class',
    desc: 'Lihat detail interior Toyota Alphard & Hiace Premio VIP serta momen perjalanan klien HIFARA.',
    tag: 'GALERI',
    img: 'interior',
  },
  'tentang-kami': {
    title: 'Tentang HIFARA',
    ogTitle: 'PT. Hilya Fatiyah Rachmat',
    desc: 'Mengenal HIFARA Medan — layanan sewa mobil mewah Alphard & Hiace Premio dengan supir profesional di Sumatera Utara.',
    tag: 'TENTANG KAMI',
    img: 'pearl',
  },
  kontak: {
    title: 'Kontak & Admin Medan',
    ogTitle: 'Hubungi Admin HIFARA Medan',
    desc: 'Konsultasi cepat sewa Alphard & Hiace Premio Medan via WhatsApp atau formulir kontak kami.',
    tag: 'KONTAK MEDAN',
    img: 'corporate',
  },
  faq: {
    title: 'FAQ — Tanya Jawab',
    ogTitle: 'Pertanyaan Umum Reservasi',
    desc: 'Panduan singkat seputar pemesanan, penjemputan Kualanamu, rute luar kota, dan pembayaran DP.',
    tag: 'FAQ',
    img: 'hero',
  },
  reservasi: {
    title: 'Rencanakan Perjalanan',
    ogTitle: 'Rencanakan Perjalanan Anda',
    desc: 'Konsultasikan jadwal dan rute perjalanan atau pilih Toyota Alphard & Hiace Premio VIP via WhatsApp.',
    tag: 'RESERVASI',
    img: 'hiace',
  },
  booking: {
    title: 'Booking Unit Armada',
    ogTitle: 'Booking Unit VIP Medan',
    desc: 'Ajukan pengecekan ketersediaan unit Toyota Alphard atau Hiace Premio (standar 12 jam/hari) langsung via WhatsApp.',
    tag: 'BOOKING UNIT',
    img: 'alphard',
  },
  masuk: {
    title: 'Login Akses',
    ogTitle: 'Login Akses HIFARA',
    desc: 'Masuk ke akun HIFARA menggunakan email dan kata sandi terdaftar.',
    tag: 'LOGIN AKSES',
    img: 'hero',
    noindex: true,
  },
  daftar: {
    title: 'Daftar Akun',
    ogTitle: 'Daftar Akun HIFARA',
    desc: 'Buat akun baru untuk mengakses layanan, jadwal, dan riwayat aktivitas di ekosistem HIFARA.',
    tag: 'DAFTAR AKUN',
    img: 'hero',
    noindex: true,
  },
  akun: {
    title: 'Dashboard Pelanggan',
    ogTitle: 'Portal Pelanggan HIFARA',
    desc: 'Kelola reservasi, pembayaran DP, dan riwayat perjalanan Anda bersama HIFARA Medan.',
    tag: 'DASHBOARD USER',
    img: 'hero',
    noindex: true,
  },
  admin: {
    title: 'Dashboard Admin',
    ogTitle: 'Dashboard Admin HIFARA',
    desc: 'Sistem operasional reservasi, armada, dan laporan PT. Hilya Fatiyah Rachmat.',
    tag: 'DASHBOARD ADMIN',
    img: 'hero',
    noindex: true,
  },
};

export async function buildRouteMetadata({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}): Promise<Metadata> {
  const { path = [] } = await params;
  const p = path[0] || '';
  const slug = path[1] || '';

  let meta = PAGE_META[p] || PAGE_META[''];
  let title = meta.title;
  let ogTitle = meta.ogTitle;
  let desc = meta.desc;
  let tag = meta.tag;
  let img = meta.img;

  if ((p === 'armada' || p === 'booking') && slug) {
    const match = showcaseVehicles.find((v) => v.slug === slug);
    const niceName = match?.name || slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    title = p === 'booking' ? `Booking ${niceName}` : niceName;
    ogTitle = p === 'booking' ? `Booking ${niceName}` : niceName;
    desc = match
      ? `${match.categoryLabel} · ${match.capacity} Seat · Standar 12 Jam/Hari — ${match.shortDesc}`
      : 'Detail spesifikasi kabin dan pengajuan booking unit VIP HIFARA Medan.';
    tag = p === 'booking' ? 'BOOKING UNIT' : 'DETAIL ARMADA';
    img = slug.includes('hiace') ? 'hiace' : slug.includes('pearl') ? 'pearl' : 'alphard';
  } else if (p === 'paket-rental' && slug) {
    const pkg = showcasePackages.find((x) => x.slug === slug);
    if (pkg) {
      title = pkg.name;
      ogTitle = pkg.name;
      desc = pkg.description;
      tag = 'DETAIL PAKET';
    }
  }

  const ogUrl = `/api/og?title=${encodeURIComponent(ogTitle)}&desc=${encodeURIComponent(desc)}&tag=${encodeURIComponent(tag)}&img=${encodeURIComponent(img)}`;
  const fullTitle = p ? `${title} | Hifara Car Rental & Travel` : title;

  return {
    title: p ? title : { absolute: title },
    description: desc,
    robots: meta.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: 'Hifara Car Rental & Travel',
      title: fullTitle,
      description: desc,
      images: [{ url: ogUrl, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [ogUrl],
    },
  };
}
