import Estimate from '../estimate';
import SiteHeader from '../components/SiteHeader';
import AlertModal from '../components/AlertModal';
import HeroSlider from '../components/HeroSlider';
import PortalShell, { type PortalAlertItem } from '../components/PortalShell';
import AdminAnalytics from '../components/AdminAnalytics';
import AdminPeriodFilter from '../components/AdminPeriodFilter';
import ImageDropField from '../components/ImageDropField';
import AuthSubmitButton from '../components/AuthSubmitButton';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import LocationMap from '../components/LocationMap';
import PartnerMarquee from '../components/PartnerMarquee';
import TestimonialCarousel from '../components/TestimonialCarousel';
import PasswordInput from '../components/PasswordInput';
import AdminCrudManager from '../components/AdminCrudManager';
import AdminBookingsBoard, { type BookingItem } from '../components/AdminBookingsBoard';
import AdminMediaLibrary from '../components/AdminMediaLibrary';
import AdminUsersManager, { type ManagedUser } from '../components/AdminUsersManager';
import AdminRequestsBoard, { type BookingRequestRow } from '../components/AdminRequestsBoard';
import InvoiceStudio from '../components/InvoiceStudio';
import AdminInvoicesBoard, { type AdminInvoiceRow } from '../components/AdminInvoicesBoard';
import CurrencyInput from '../components/CurrencyInput';
import RentalTypeBookingField from '../components/RentalTypeBookingField';
import OfflineBookingTrigger from '../components/OfflineBookingTrigger';
import AdminOfflineBookingForm from '../components/AdminOfflineBookingForm';
import AvatarCropField from '../components/AvatarCropField';
import OfficeMapPickerField from '../components/OfficeMapPickerField';
import SocialUsernameField from '../components/SocialUsernameField';
import AdminPaymentsHub, { type PaymentHubItem } from '../components/AdminPaymentsHub';
import TripPlannerDock from '../components/TripPlannerDock';
import UnitBookingClient, { type PublicAddonOption } from '../components/UnitBookingClient';
import LuxuryDatePicker from '../components/LuxuryDatePicker';
import RentalSchedulePicker from '../components/RentalSchedulePicker';
import DestinationField from '../components/DestinationField';
import FleetCatalog, { type CatalogVehicle } from '../components/FleetCatalog';
import FaqAccordion from '../components/FaqAccordion';
import GalleryGrid from '../components/GalleryGrid';
import VehicleGallery from '../components/VehicleGallery';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import {
  configured,
  db,
  identity,
  requireUser,
  requireAdmin,
  rows,
  publicRows,
  rupiah,
  waktu,
  label,
} from '../../lib/db';
import { buildPriceInquiryUrl, resolveAdminWa } from '../../lib/whatsapp';
import {
  INVOICE_COMPANY,
  RENTAL_TYPES,
  type InvoiceRecord,
  buildInvoiceShareWaUrl,
  calcInvoiceTotals,
  extractRentalTypeFromNotes,
  formatInvoiceNumber,
} from '../../lib/invoice';
import { listAllSavedInvoices, loadOrBuildInvoiceByCode } from '../../lib/invoice-store';
import { modules, type Field } from '../../lib/modules';
import {
  enrichFleetRow,
  showcaseVehicles,
  showcasePackages,
  showcaseAddons,
  showcaseGallery,
  showcaseFaqs,
  showcasePartners,
  testimonials,
  type TestimonialItem,
  type FaqItem,
  type PartnerItem,
} from '../../lib/showcase';
import { authAction, bookingAction, customerAction, adminAction } from '../actions';

export const dynamic = 'force-dynamic';

type Row = Record<string, any>;
type Search = Record<string, string | string[] | undefined>;
const val = (q: Search, k: string) => (typeof q[k] === 'string' ? (q[k] as string) : '');

const customerNav = [
  ['', 'Ringkasan'],
  ['reservasi', 'Reservasi saya'],
  ['penawaran', 'Penawaran'],
  ['pembayaran', 'Pembayaran'],
  ['notifikasi', 'Notifikasi'],
  ['profil', 'Profil'],
  ['bantuan', 'Bantuan'],
];

const adminNav = [
  ['', 'Ringkasan bisnis'],
  ['reservasi', 'Reservasi'],
  ['kalender', 'Kalender rental'],
  ['armada', 'Armada'],
  ['pengemudi-kru', 'Pengemudi & kru'],
  ['paket', 'Paket rental'],
  ['layanan-tambahan', 'Layanan tambahan'],
  ['pelanggan', 'Pelanggan'],
  ['penawaran', 'Penawaran'],
  ['pembayaran', 'Pembayaran'],
  ['invoice', 'Invoice'],
  ['refund', 'Pengembalian dana'],
  ['laporan', 'Laporan'],
  ['konten', 'Konten website'],
  ['media', 'Media'],
  ['pengaturan', 'Pengaturan'],
  ['pengguna', 'Pengguna'],
  ['audit', 'Riwayat audit'],
];

function Brand({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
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

function Btn({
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

function Status({ value }: { value: any }) {
  return <span className={'pill ' + String(value)}>{label(value)}</span>;
}

function Empty({ children = 'Belum ada data.' }: { children?: React.ReactNode }) {
  return <div className="blank">{children}</div>;
}

function Hidden({ name, value }: { name: string; value: any }) {
  return <input type="hidden" name={name} value={String(value ?? '')} />;
}

function Input({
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

function resolvePageHeroImage(eyebrow: string, title: string, explicit?: string) {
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

function PageHero({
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

function DataTable({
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

async function list(table: string) {
  return (await rows(table)) as Row[];
}

async function publicPackagesList() {
  return (await publicRows('packages', 'id,slug,name,description,active,quote_only,created_at')) as Row[];
}

async function publicAddonsList() {
  return (await publicRows('addons', 'id,name,description,active,created_at')) as Row[];
}

async function safeBookingRequests(): Promise<Row[]> {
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

async function one(table: string, col: string, id: string) {
  if (!configured()) return null;
  const s = await db();
  const { data, error } = await s.from(table).select('*').eq(col, id).maybeSingle();
  if (error) throw new Error('Data tidak tersedia');
  return data as Row | null;
}

const OFFICIAL_ADDRESS = 'Medan Resort City Cluster Holland Blok ZZ No 8-9, Medan Johor';
const OFFICIAL_MAP_LAT = 3.50924;
const OFFICIAL_MAP_LNG = 98.67551;

async function settings() {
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

function buildCatalogVehicles(dbFleet: Row[]): CatalogVehicle[] {
  const enrichedDb: CatalogVehicle[] = dbFleet.map((row) => enrichFleetRow(row));
  const usedSlugs = new Set(enrichedDb.map((v) => v.slug));
  const usedImages = new Set(enrichedDb.map((v) => v.image));

  const extras: CatalogVehicle[] = showcaseVehicles
    .filter((sv) => !usedSlugs.has(sv.slug) && !usedImages.has(sv.image))
    .map((sv) => ({ ...sv, isFromDb: false }));

  return [...enrichedDb, ...extras];
}

function buildPackages(dbPackages: Row[]) {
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

function buildAddons(dbAddons: Row[]) {
  if (!dbAddons.length) return showcaseAddons;
  return dbAddons.map((a, i) => {
    const hay = `${a.name || ''} ${a.description || ''}`.toLowerCase();
    let fallback = showcaseAddons[i % showcaseAddons.length];
    if (hay.includes('all') || hay.includes('lengkap') || hay.includes('bundl')) {
      fallback = showcaseAddons[3];
    } else if (hay.includes('drone') || hay.includes('aerial')) {
      fallback = showcaseAddons[2];
    } else if (hay.includes('video') || hay.includes('reel') || hay.includes('sinematik')) {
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
      image: fallback.image,
    };
  });
}

function buildTestimonials(dbContent: Row[]): TestimonialItem[] {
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

function buildFaqs(dbContent: Row[]): FaqItem[] {
  const rows = dbContent.filter((x) => x.published && String(x.slug || '').startsWith('faq-'));
  const mapped: FaqItem[] = rows
    .filter((r) => String(r.title || '').trim() && String(r.body || '').trim())
    .map((r) => ({
      category: 'Informasi',
      q: String(r.title || '').trim(),
      a: String(r.body || '').trim(),
    }));
  if (mapped.length >= 5) return mapped;
  const seen = new Set(mapped.map((x) => x.q.toLowerCase()));
  const extras = showcaseFaqs.filter((item) => !seen.has(item.q.toLowerCase()));
  return [...mapped, ...extras];
}

function buildPartners(dbContent: Row[]): PartnerItem[] {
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

function normalizeSocialUrl(raw: unknown, fallback: string): string {
  const value = String(raw || '').trim();
  if (!value) return fallback;
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(value)) return 'https://' + value;
  return fallback;
}

function SocialLinks({ s }: { s: Row | null }) {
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

async function PublicLayout({
  children,
  notice,
}: {
  children: React.ReactNode;
  notice: string;
}) {
  const a = await identity();
  const s = await settings();
  return (
    <>
      <a className="skip" href="#konten">
        Lewati ke konten
      </a>
      <SiteHeader
        loggedIn={!!a}
        isAdmin={a?.profile?.role === 'admin'}
        userName={a?.profile?.name || ''}
      />
      <AlertModal message={notice} />
      <main id="konten">
        {!configured() && (
          <div className="wrap">
            <div className="alert">
              Mode pratinjau aktif. Hubungkan database Supabase untuk mengaktifkan akun &amp; reservasi langsung.
            </div>
          </div>
        )}
        {children}
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <Brand theme="light" />
              <p className="footer-desc">
                <strong>PT. Hilya Fatiyah Rachmat</strong> — Sewa Toyota Alphard &amp; Hiace Premio
                dengan supir berpengalaman untuk Medan, Bandara Kualanamu (KNO), Berastagi &amp; Danau Toba.
              </p>
              <div className="footer-contact-list">
                <span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {s?.address || OFFICIAL_ADDRESS}
                </span>
                <a
                  href={`https://wa.me/${resolveAdminWa(s?.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-wa-link"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  WhatsApp Admin · +{resolveAdminWa(s?.phone)}
                </a>
                {s?.email && (
                  <a href={`mailto:${s.email}`} className="footer-mail-link">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    {s.email}
                  </a>
                )}
              </div>
              <SocialLinks s={s} />
            </div>

            <div className="footer-col">
              <h3>Armada &amp; Layanan</h3>
              <Link href="/armada">Katalog Armada</Link>
              <Link href="/armada/toyota-alphard-hev-executive">Toyota Alphard HEV</Link>
              <Link href="/armada/toyota-hiace-premio-luxury-vip">Hiace Premio VIP 9 Seat</Link>
              <Link href="/paket-rental">Layanan Perjalanan</Link>
              <Link href="/dokumentasi">Dokumentasi Foto &amp; Drone</Link>
              <Link href="/perusahaan">Layanan Perusahaan</Link>
            </div>

            <div className="footer-col">
              <h3>Jelajahi &amp; Bantuan</h3>
              <Link href="/tentang-kami">Tentang HIFARA</Link>
              <Link href="/galeri">Galeri Kabin &amp; Trip</Link>
              <Link href="/booking">Booking Unit</Link>
              <Link href="/faq">Tanya Jawab (FAQ)</Link>
              <Link href="/kontak">Kontak &amp; Peta Medan</Link>
              <Link href="/lacak-reservasi">Lacak Reservasi</Link>
            </div>

            <div className="footer-col">
              <h3>Operasional &amp; Kebijakan</h3>
              <div className="footer-ops-box">
                <span className="footer-ops-dot" aria-hidden="true" />
                <div>
                  <strong>Layanan Reservasi 24 Jam</strong>
                  <small>Medan · Kualanamu (KNO) · Berastagi · Danau Toba</small>
                </div>
              </div>
              <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>
              <Link href="/kebijakan-privasi">Kebijakan Privasi</Link>
              <Link href="/kebijakan-pembatalan">Kebijakan Pembatalan</Link>
              <Link href="/masuk">Login Akses</Link>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} HIFARA · PT. Hilya Fatiyah Rachmat (Medan).</span>
            <span>Armada Terawat · Supir Berpengalaman · Layanan Resmi</span>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp phone={s?.phone} />
    </>
  );
}

async function Portal({
  admin,
  section,
  children,
  notice,
}: {
  admin: boolean;
  section: string;
  children: React.ReactNode;
  notice: string;
}) {
  const me = await identity();
  const alerts: PortalAlertItem[] = [];

  if (configured()) {
    if (admin) {
      const [bs, ps, inqs, reqs] = await Promise.all([
        list('bookings'),
        list('payments'),
        list('inquiries'),
        safeBookingRequests(),
      ]);
      const waitPay = ps.filter((x) => x.status === 'menunggu').length;
      const waitInq = inqs.filter((x) => x.status === 'baru').length;

      // Incoming WhatsApp Booking Requests (newest first)
      reqs.slice(0, 15).forEach((r) => {
        const st = String(r.status || 'Permintaan Baru');
        const isNewReq = st === 'Permintaan Baru' || st === 'Sedang Diproses';
        const tone: 'gold' | 'blue' | 'red' | 'green' =
          st === 'Dibatalkan'
            ? 'red'
            : st === 'Dikonfirmasi' || st === 'Selesai'
            ? 'green'
            : st === 'Sedang Diproses' || st === 'Menunggu Konfirmasi'
            ? 'blue'
            : 'gold';
        const orderStatus =
          st === 'Dibatalkan'
            ? 'dibatalkan'
            : st === 'Selesai'
            ? 'selesai'
            : st === 'Dikonfirmasi'
            ? 'terkonfirmasi'
            : 'menunggu_penawaran';

        alerts.push({
          id: `req-${r.booking_id}`,
          title: `${isNewReq ? 'Permintaan Baru' : 'Permintaan'} · ${r.code}`,
          desc: `${r.vehicle_name} · ${r.pickup_location} → ${r.destination} · ${r.customer_name}`,
          href: '/admin/reservasi',
          tone,
          category: 'booking',
          orderStatus,
          statusLabel: st,
          timeLabel: waktu(r.created_at),
          isNew: isNewReq,
          badgeText: 'WA Request',
        });
      });

      // Actionable summary alerts
      if (waitPay > 0) {
        alerts.push({
          id: 'act-pay',
          title: 'Bukti Pembayaran Menunggu Verifikasi',
          desc: `${waitPay} transfer menunggu pengecekan mutasi rekening perusahaan.`,
          href: '/admin/pembayaran',
          count: waitPay,
          tone: 'gold',
          category: 'action',
          orderStatus: 'menunggu_verifikasi',
          statusLabel: 'Verifikasi Bayar',
          isNew: true,
        });
      }
      if (waitInq > 0) {
        alerts.push({
          id: 'act-inq',
          title: 'Pesan Korporat / Kontak Baru',
          desc: `${waitInq} pertanyaan pelanggan baru belum ditandai ditangani.`,
          href: '/admin/penawaran',
          count: waitInq,
          tone: 'green',
          category: 'action',
          orderStatus: 'sistem',
          statusLabel: 'Kontak Baru',
          isNew: true,
        });
      }

      // Individual booking notifications (newest first) with order status metadata
      const nowMs = Date.now();
      const toneForStatus = (st: string): 'gold' | 'blue' | 'red' | 'green' => {
        if (['dibatalkan', 'kedaluwarsa', 'minta_batal'].includes(st)) return 'red';
        if (['terkonfirmasi', 'berlangsung', 'selesai'].includes(st)) return 'green';
        if (['menunggu_penawaran', 'penawaran_tersedia'].includes(st)) return 'blue';
        return 'gold';
      };

      bs.slice(0, 25).forEach((b) => {
        const st = bookingStatus(b);
        const effStatus = b.cancel_requested ? 'minta_batal' : st;
        const createdMs = new Date(b.created_at).getTime();
        const recent = Number.isFinite(createdMs) && nowMs - createdMs <= 48 * 3600 * 1000;
        const needsAttention =
          b.cancel_requested ||
          ['menunggu_dp', 'menunggu_penawaran', 'menunggu_verifikasi', 'penawaran_tersedia'].includes(st);
        const guestName = String(b.guest_name || b.snapshot?.guest_name || '');
        const fleetName = String(b.snapshot?.fleet || 'Armada HIFARA');
        const dest = String(b.destination || 'Medan');

        alerts.push({
          id: `bk-${b.id}`,
          title: recent || needsAttention ? `Booking Baru · ${b.code}` : `Reservasi · ${b.code}`,
          desc: `${fleetName} → ${dest}${guestName ? ` · ${guestName}` : ''} · ${rupiah(b.total)}`,
          href: `/admin/reservasi/${b.id}`,
          tone: toneForStatus(effStatus),
          category: 'booking',
          orderStatus: effStatus,
          statusLabel: b.cancel_requested ? 'Minta Batal' : label(st),
          timeLabel: waktu(b.created_at),
          isNew: recent || needsAttention,
          badgeText: guestName ? 'Tamu' : undefined,
        });
      });
    } else if (me) {
      const notes = await list('notifications');
      notes.slice(0, 5).forEach((n) => {
        alerts.push({
          title: 'Notifikasi HIFARA',
          desc: String(n.message || ''),
          href: '/akun/notifikasi',
          tone: 'gold',
        });
      });
    }
  }

  const logout = (
    <form action={authAction}>
      <Hidden name="mode" value="logout" />
      <button className="btn danger" type="submit">
        Ya, Keluar
      </button>
    </form>
  );

  return (
    <PortalShell
      admin={admin}
      section={section}
      userName={me?.profile?.name || (admin ? 'Admin HIFARA' : 'Pelanggan HIFARA')}
      userRole={admin ? 'Administrator' : 'Pelanggan VIP'}
      userEmail={me?.user?.email || ''}
      userAvatar={me?.profile?.avatar_url || ''}
      alerts={alerts}
      notice={notice}
      logoutSlot={logout}
    >
      {children}
    </PortalShell>
  );
}

function QuickBookingDock({ q = {} }: { q?: Search }) {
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

function SearchForm({ q = {}, actionPath = '/reservasi' }: { q?: Search; actionPath?: string }) {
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

async function Home() {
  const [dbFleet, dbPackages, dbAddons, dbContent, s] = await Promise.all([
    list('fleet'),
    publicPackagesList(),
    publicAddonsList(),
    list('content'),
    settings(),
  ]);
  const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
  const pkgs = buildPackages(dbPackages.filter((x) => x.active));
  const addons = buildAddons(dbAddons.filter((x) => x.active));
  const itemsTesti = buildTestimonials(dbContent);
  const itemsFaq = buildFaqs(dbContent);
  const itemsPartner = buildPartners(dbContent);
  const dbGallery = dbContent
    .filter((x) => x.published && String(x.slug || '').startsWith('galeri-') && x.image_url)
    .map((x) => ({
      slug: String(x.slug),
      title: String(x.title),
      category: 'Dokumentasi HIFARA',
      body: String(x.body || ''),
      image_url: String(x.image_url),
    }));
  const galleryPreview = (dbGallery.length ? dbGallery : showcaseGallery).slice(0, 3);
  const cleanWa = resolveAdminWa(s?.phone);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="hero-pill">
              <span className="hero-pill-dot" />
              PT. Hilya Fatiyah Rachmat · Medan, Sumatera Utara
            </div>
            <h1>
              {s?.hero_title ? (
                s.hero_title
              ) : (
                <>
                  Sewa Alphard &amp; Hiace. <span className="gold-text">Nyaman Sampai Tujuan.</span>
                </>
              )}
            </h1>
            <p className="hero-lead">
              {s?.hero_subtitle ||
                'Mobil bersih terawat dan supir ramah berpengalaman di Medan. Siap antar ke Bandara Kualanamu, kantor, acara pernikahan, hingga wisata Danau Toba.'}
            </p>
            <div className="actions">
              <Btn href="/armada" kind="gold btn-shine">
                Lihat Pilihan Mobil
              </Btn>
              <Btn href="/reservasi" kind="outline">
                Rencanakan Perjalanan
              </Btn>
            </div>
            <div className="hero-metrics">
              <div className="hero-metric">
                <strong>2024–2026</strong>
                <span>Unit Terbaru &amp; Bersih</span>
              </div>
              <div className="hero-metric">
                <strong>12 Jam/Hari</strong>
                <span>Standar Sewa + Supir</span>
              </div>
              <div className="hero-metric">
                <strong>Medan &amp; Sumut</strong>
                <span>KNO · Berastagi · Toba</span>
              </div>
            </div>
          </div>

          <HeroSlider />
        </div>
      </section>

      <div className="wrap booking-dock-wrap">
        <TripPlannerDock waPhone={cleanWa} />
      </div>

      <section className="section partners-strip">
        <div className="wrap">
          <div className="partners-head">
            <span className="eyebrow" style={{ marginBottom: 4 }}>
              Dipercaya Banyak Perusahaan &amp; Hotel Medan
            </span>
            <p style={{ marginBottom: 0 }}>Pilihan tamu bisnis, keluarga, perhotelan, dan acara di Sumatera Utara</p>
          </div>
          <PartnerMarquee partners={itemsPartner} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">01 / Pilihan Mobil</span>
              <h2>Pilihan Mobil Siap Jalan</h2>
              <p>
                Lihat foto kabin, tanya harga lewat WhatsApp, atau langsung booking unit yang cocok.
              </p>
            </div>
            <Btn href="/armada" kind="light">
              Lihat Semua Mobil ({vehicles.length})
            </Btn>
          </div>
          <FleetCatalog vehicles={vehicles} showFilter homeLimit={3} waPhone={cleanWa} />
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">02 / Keunggulan Kami</span>
            <h2>Kenapa Banyak Klien Pilih HIFARA?</h2>
            <p>
              Mobil bersih, supir sopan dan tepat waktu, serta komunikasi yang mudah dari awal sampai selesai.
            </p>
          </div>

          <div className="bento-luxury">
            <div className="bento-tile bento-span-7 bento-photo-tile">
              <img src="/images/chauffeur-corporate.jpg" alt="Supir VIP HIFARA" loading="lazy" />
              <div className="bento-photo-overlay">
                <span className="eyebrow">01 · Pelayanan Ramah</span>
                <h3>Supir Ramah &amp; Hafal Rute</h3>
                <p style={{ marginBottom: 0 }}>
                  Berpakaian rapi, datang lebih awal, siap bantu barang bawaan, dan paham rute Medan hingga Danau Toba.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-5">
              <div>
                <span className="eyebrow">02 · Kondisi Mobil</span>
                <div className="bento-big-num">2024–2026</div>
                <h3>Unit Baru &amp; Terawat</h3>
                <p>
                  Rutin servis bengkel resmi, kabin bersih wangi, dan selalu dicek sebelum menjemput Anda.
                </p>
              </div>
              <div className="tag-row">
                <span className="rule-chip">Alphard HEV</span>
                <span className="rule-chip">Hiace Premio VIP</span>
                <span className="rule-chip">Bebas Asap Rokok</span>
              </div>
            </div>

            <div className="bento-tile bento-span-4">
              <div>
                <div className="glass-icon" aria-hidden="true">03</div>
                <h3>Pesan Cepat &amp; Jelas</h3>
                <p style={{ marginBottom: 0 }}>
                  Cukup kirim jadwal lewat website atau WhatsApp, tim admin langsung bantu cek dan konfirmasi.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-4">
              <div>
                <div className="glass-icon" aria-hidden="true">04</div>
                <h3>Kabin Lega &amp; Nyaman</h3>
                <p style={{ marginBottom: 0 }}>
                  Kursi Captain Seat empuk, AC sejuk merata, dan privasi terjaga untuk istirahat maupun kerja.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-4">
              <div>
                <div className="glass-icon" aria-hidden="true">05</div>
                <h3>Resmi &amp; Transparan</h3>
                <p style={{ marginBottom: 0 }}>
                  Dikelola resmi oleh PT. Hilya Fatiyah Rachmat dengan ketentuan sewa 12 jam/hari yang jelas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">03 / Layanan Perjalanan</span>
              <h2>Layanan Eksklusif Sesuai Agenda Anda</h2>
              <p>
                Dari antar-jemput Bandara Kualanamu, mobil pengantin, hingga dinas kantor dan wisata Danau Toba.
              </p>
            </div>
            <Btn href="/paket-rental" kind="light">
              Lihat Semua Layanan
            </Btn>
          </div>

          <div className="pkg-exclusive-grid">
            {pkgs.slice(0, 4).map((p, idx) => (
              <article className="pkg-card pkg-exclusive" key={p.slug}>
                <div className="pkg-media">
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <div className="pkg-media-vignette" aria-hidden="true" />
                  <span className="pkg-index-tag">0{idx + 1}</span>
                  <span className="glass-badge badge-gold">{p.badge}</span>
                </div>
                <div className="pkg-body">
                  <span className="pkg-scope-pill">{p.scopeTag}</span>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <ul className="pkg-highlights">
                    {p.features.slice(0, 2).map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                  <div className="pkg-exclusive-foot">
                    <a
                      href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(p.ctaWaPrompt)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn gold btn-shine pkg-exclusive-cta"
                    >
                      <span>{p.ctaLabel}</span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                    <Link href={p.secondaryHref} className="pkg-secondary-link">
                      {p.secondaryLabel} →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">04 / Dokumentasi Perjalanan</span>
              <h2>Butuh Foto, Video, atau Drone?</h2>
              <p>
                Sekalian abadikan momen liburan atau acara Anda bersama tim foto, video, dan drone kami.
              </p>
            </div>
            <Btn href="/dokumentasi" kind="light">
              Lihat Dokumentasi
            </Btn>
          </div>
          <div className="grid-4">
            {addons.slice(0, 4).map((a) => (
              <article className="addon-neo-card" key={a.id}>
                <div className="addon-neo-media">
                  <img src={a.image} alt={a.name} loading="lazy" />
                  <span className="glass-badge badge-gold">{a.category}</span>
                </div>
                <div className="addon-neo-body">
                  <h3>{a.name}</h3>
                  <p>{a.description}</p>
                  <div className="addon-neo-foot">
                    <span className="addon-avail-pill">Tersedia sesuai kebutuhan</span>
                    <a
                      href={buildPriceInquiryUrl(cleanWa, a.name)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn wa-price-btn btn-sm"
                    >
                      Info Harga
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">05 / Galeri Asli</span>
              <h2>Intip Kondisi Kabin Kami</h2>
              <p>Klik foto untuk melihat tampilan penuh interior dan eksterior mobil.</p>
            </div>
            <Btn href="/galeri" kind="light">
              Buka Galeri
            </Btn>
          </div>
          <GalleryGrid items={galleryPreview} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">06 / Cara Pesan</span>
            <h2>Pesan Mudah, Cukup 4 Langkah</h2>
            <p>Pilih mobil, isi rute dan tanggal, lalu tim admin kami langsung konfirmasi lewat WhatsApp.</p>
          </div>
          <div className="steps-flow-grid" role="list">
            {[
              {
                num: '01',
                tag: 'Langkah 01',
                title: 'Pilih Unit Armada',
                desc: 'Tentukan Toyota Alphard atau Hiace Premio sesuai jumlah penumpang dan agenda Anda.',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
                    <circle cx="7.5" cy="17.5" r="1.5" />
                    <circle cx="16.5" cy="17.5" r="1.5" />
                    <path d="M9 10h6" />
                  </svg>
                ),
              },
              {
                num: '02',
                tag: 'Langkah 02',
                title: 'Isi Jadwal & Lokasi',
                desc: 'Masukkan alamat jemput, tujuan, tanggal berangkat, serta layanan dokumentasi bila perlu.',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                    <path d="m9 16 2 2 4-4" />
                  </svg>
                ),
              },
              {
                num: '03',
                tag: 'Langkah 03',
                title: 'Konfirmasi via WhatsApp',
                desc: 'Admin Medan kami cek ketersediaan unit secara langsung dan kirim penawaran terbaik.',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                ),
              },
              {
                num: '04',
                tag: 'Langkah 04',
                title: 'Supir Siap Menjemput',
                desc: 'Unit bersih dan supir rapi tiba lebih awal di lokasi jemput atau Bandara Kualanamu.',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                ),
              },
            ].map((step, idx, arr) => (
              <div className="step-flow-item" key={step.num} role="listitem">
                <article className="step-graphic-card">
                  <div className="step-graphic-visual">
                    <span className="step-graphic-watermark" aria-hidden="true">
                      {step.num}
                    </span>
                    <div className="step-graphic-orb" aria-hidden="true">
                      {step.icon}
                    </div>
                    <span className="step-graphic-pill">{step.tag}</span>
                  </div>
                  <div className="step-graphic-body">
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  <div className="step-graphic-bar" aria-hidden="true" />
                </article>
                {idx < arr.length - 1 && (
                  <div className="step-arrow-connector" aria-hidden="true">
                    <span className="step-arrow-node">
                      <svg className="arrow-right" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                      <svg className="arrow-down" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14" />
                        <path d="m6 13 6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">07 / Testimoni</span>
            <h2>Kata Mereka yang Sudah Jalan Bareng HIFARA</h2>
            <p>Cerita nyata dari keluarga, perusahaan, dan tamu yang menggunakan layanan kami di Sumut.</p>
          </div>
          <TestimonialCarousel items={itemsTesti} />
        </div>
      </section>

      <section className="section section-warm">
        <div className="wrap faq-layout">
          <div className="faq-intro">
            <span className="eyebrow">08 / Tanya Jawab</span>
            <h2>Yang Sering Ditanyakan</h2>
            <p>
              Info singkat seputar durasi sewa 12 jam, jemput Bandara Kualanamu, rute luar kota, dan dokumentasi.
            </p>
            <div className="faq-concierge-mini">
              <img src="/images/avatar-admin.jpg" alt="Admin HIFARA Medan" />
              <div>
                <strong>Butuh jawaban cepat?</strong>
                <small>Admin Medan online siap membantu.</small>
              </div>
            </div>
            <div className="actions">
              <Btn href="/faq" kind="light btn-sm">
                Semua FAQ
              </Btn>
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noreferrer"
                className="btn gold btn-sm"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>

          <FaqAccordion items={itemsFaq.slice(0, 5)} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">09 / Lokasi Kami</span>
              <h2>Kantor &amp; Garasi Medan</h2>
              <p>Melayani Medan Kota, Bandara Kualanamu (KNO), Berastagi &amp; Danau Toba.</p>
            </div>
          </div>
          <LocationMap
            lat={Number(s?.map_lat || OFFICIAL_MAP_LAT)}
            lng={Number(s?.map_lng || OFFICIAL_MAP_LNG)}
            address={s?.address || OFFICIAL_ADDRESS}
            phone={cleanWa}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="cta-banner cta-concierge">
            <div className="cta-concierge-copy">
              <span className="cta-live-pill">
                <span className="wa-status-pulse" /> Admin HIFARA Medan · Online 24/7
              </span>
              <h2>Mau Jalan ke Mana Hari Ini?</h2>
              <p>
                Pilih mobil yang Anda butuhkan atau tanya langsung ke admin kami — kami siap bantu aturkan.
              </p>
            </div>
            <div className="cta-concierge-actions">
              <Btn href="/reservasi" kind="gold btn-shine">
                Reservasi Online →
              </Btn>
              <a
                href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                  'Halo Admin HIFARA Medan, saya ingin konsultasi sewa mobil.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn outline"
              >
                Chat WhatsApp Admin
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function AuthForm({ mode, q, notice }: { mode: string; q: Search; notice: string }) {
  const register = mode === 'register';
  const reset = mode === 'reset';
  const update = mode === 'update';
  const isLogin = !register && !reset && !update;
  const nextVal = val(q, 'next');

  const headingLead = register
    ? 'Daftar'
    : reset
    ? 'Pulihkan'
    : update
    ? 'Atur Ulang'
    : 'Login';

  const headingAccent = register
    ? 'Akun'
    : reset
    ? 'Kata Sandi'
    : update
    ? 'Kata Sandi'
    : 'Akses';

  const subText = register
    ? 'Lengkapi data di bawah untuk membuat akun baru.'
    : reset
    ? 'Masukkan email terdaftar untuk menerima tautan pemulihan.'
    : update
    ? 'Masukkan kata sandi baru minimal 8 karakter.'
    : 'Masuk dengan email dan kata sandi akun Anda.';

  const submitLabel = register
    ? 'Daftar'
    : reset
    ? 'Kirim Tautan'
    : update
    ? 'Simpan Kata Sandi'
    : 'Masuk';

  const pendingLabel = register
    ? 'Mendaftarkan…'
    : reset
    ? 'Mengirim…'
    : update
    ? 'Menyimpan…'
    : 'Memverifikasi…';

  return (
    <div className="auth-portal">
      <div className="auth-ambient-orb auth-ambient-orb-1" aria-hidden="true" />
      <div className="auth-ambient-orb auth-ambient-orb-2" aria-hidden="true" />
      <div className="auth-ambient-grid" aria-hidden="true" />
      <AlertModal message={notice} />

      <div className="auth-stage">
        <aside className="auth-visual">
          <div className="auth-visual-glow" aria-hidden="true" />
          <div className="auth-visual-inner">
            <div className="auth-visual-top">
              <Link href="/" className="brand" aria-label="HIFARA Beranda">
                <img src="/hifara-light.svg" alt="HIFARA" className="brand-logo" />
              </Link>

              <Link href="/" className="auth-back-btn auth-back-btn-dark">
                <span className="auth-back-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                </span>
                <span className="auth-back-text">Kembali ke Beranda</span>
              </Link>
            </div>

            <div className="auth-illustration-stage">
              <div className="auth-art-halo" aria-hidden="true" />
              <div className="auth-illustration-frame">
                <div className="auth-illustration-inner">
                  <img
                    src="/images/login-access-illustration.jpg"
                    alt="Ilustrasi Login Akses HIFARA"
                    className="auth-illustration-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="auth-panel">
          <section className="auth-card-modern" aria-labelledby="auth-heading">
            <div className="auth-card-head">
              <h2 id="auth-heading">
                {headingLead} <span className="auth-heading-accent">{headingAccent}</span>
              </h2>
              <p className="auth-sub">{subText}</p>
            </div>

            <form action={authAction} className="form auth-form">
              <Hidden name="mode" value={mode} />
              <Hidden name="next" value={nextVal} />

              {register && (
                <div className="two">
                  <Input name="name" label="Nama Lengkap" required placeholder="Nama lengkap" />
                  <Input name="phone" label="Nomor WhatsApp" type="tel" required placeholder="0812xxxxxxxx" />
                </div>
              )}

              {!update && (
                <label className="auth-icon-field">
                  <span>Email</span>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <input
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      placeholder="nama@email.com"
                    />
                  </div>
                </label>
              )}

              {!reset && (
                <PasswordInput
                  name="password"
                  label={register || update ? 'Kata Sandi (minimal 8 karakter)' : 'Kata Sandi'}
                  required
                  withIcon
                  autoComplete={register || update ? 'new-password' : 'current-password'}
                  placeholder="Masukkan kata sandi"
                  labelAction={
                    isLogin ? (
                      <Link href="/lupa-kata-sandi" className="auth-forgot-inline">
                        Lupa kata sandi?
                      </Link>
                    ) : undefined
                  }
                />
              )}

              {register && (
                <div className="auth-consent-box">
                  <p>
                    Dengan mendaftar, Anda menyetujui{' '}
                    <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link> dan{' '}
                    <Link href="/kebijakan-privasi">Kebijakan Privasi</Link>.
                  </p>
                  <Input
                    name="consent"
                    label="Saya menyetujui syarat dan kebijakan privasi."
                    type="checkbox"
                    required
                  />
                </div>
              )}

              <AuthSubmitButton label={submitLabel} pendingLabel={pendingLabel} />
            </form>

            <div className="auth-links-foot">
              {isLogin && (
                <div className="auth-foot-register">
                  <span>Belum punya akun?</span>
                  <Link
                    href={'/daftar' + (nextVal ? '?next=' + encodeURIComponent(nextVal) : '')}
                    className="auth-foot-cta"
                  >
                    Daftar
                  </Link>
                </div>
              )}

              {register && (
                <div className="auth-foot-register">
                  <span>Sudah punya akun?</span>
                  <Link href="/masuk" className="auth-foot-cta">
                    Masuk
                  </Link>
                </div>
              )}

              {(reset || update) && (
                <Link href="/masuk" className="auth-secondary-back">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                  <span>Kembali ke Login Akses</span>
                </Link>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

async function BookingForm({
  q,
  admin = false,
  actionPath = '/reservasi',
}: {
  q: Search;
  admin?: boolean;
  actionPath?: string;
}) {
  const s = await settings();
  const a = await identity();
  let fleet = (await list('fleet')).filter((x) => x.active);
  const packages = (await list('packages')).filter((x) => x.active);
  const addons = (await list('addons')).filter((x) => x.active);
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

async function PublicPage({ path, q }: { path: string[]; q: Search }) {
  const p = path[0] || '';
  const id = path[1];
  let body: React.ReactNode;

  const auth: Record<string, string> = {
    masuk: 'login',
    daftar: 'register',
    'lupa-kata-sandi': 'reset',
    'atur-ulang-kata-sandi': 'update',
  };

  if (!p) {
    body = <Home />;
  } else if (auth[p] || (p === 'admin' && id === 'masuk')) {
    return <AuthForm mode={p === 'admin' ? 'admin' : auth[p]} q={q} notice={val(q, 'pesan')} />;
  } else if (p === 'verifikasi-email') {
    return (
      <div className="auth-portal auth-portal-single">
        <div className="auth-ambient-orb auth-ambient-orb-1" aria-hidden="true" />
        <div className="auth-ambient-grid" aria-hidden="true" />
        <AlertModal message={val(q, 'pesan')} />
        <div className="auth-card-modern auth-card-standalone" style={{ textAlign: 'center' }}>
          <Link href="/" className="brand" style={{ justifyContent: 'center', marginBottom: 18 }}>
            <img src="/hifara-light.svg" alt="HIFARA" className="brand-logo" />
          </Link>
          <span className="auth-eyebrow-pill" style={{ marginInline: 'auto' }}>
            Verifikasi Akun · HIFARA
          </span>
          <h2>Periksa Email Anda</h2>
          <p className="auth-sub" style={{ marginBottom: 24 }}>
            Buka tautan verifikasi yang baru saja dikirim ke alamat email Anda untuk mengaktifkan
            akun HIFARA.
          </p>
          <div className="actions" style={{ justifyContent: 'center' }}>
            <Btn href="/masuk" kind="gold">
              Ke Halaman Login Akses
            </Btn>
            <Btn href="/" kind="outline">
              Kembali ke Beranda
            </Btn>
          </div>
        </div>
      </div>
    );
  } else if (p === 'reservasi' && id === 'berhasil') {
    const s = await settings();
    const kode = val(q, 'kode');
    const nama = val(q, 'nama');
    const waUser = val(q, 'wa');
    const armada = val(q, 'armada');
    const paket = val(q, 'paket');
    const total = Number(val(q, 'total') || 0);
    const dp = Number(val(q, 'dp') || 0);
    const status = val(q, 'status') || 'menunggu_dp';
    const adminWa = s?.phone && /^62\d{7,14}$/.test(s.phone) ? s.phone : '6281242099798';
    const confirmWaUrl = `https://wa.me/${adminWa}?text=${encodeURIComponent(
      `Halo Admin HIFARA Medan, saya *${nama || 'Pemesan'}* baru saja membuat pesanan tanpa login.\nKode Booking: *${kode}*\nArmada: ${armada}\nPaket: ${paket}\nEstimasi Total: ${rupiah(total)} (DP: ${rupiah(dp)})\nMohon diproses dan konfirmasi pembayaran.`
    )}`;

    body = (
      <>
        <PageHero
          eyebrow="Pesanan Berhasil Diterima"
          title={`Kode Booking: ${kode || 'HIFARA'}`}
          desc="Pesanan Anda sudah tercatat di sistem HIFARA Medan. Simpan kode booking Anda untuk pelacakan & konfirmasi pembayaran."
        />
        <section className="section">
          <div className="wrap">
            <div className="card receipt-card">
              <div className="receipt-head">
                <div>
                  <span className="eyebrow">Ringkasan Pesanan Tamu</span>
                  <h2>{armada || 'Armada HIFARA'}</h2>
                  <p style={{ marginBottom: 0 }}>{paket}</p>
                </div>
                <Status value={status} />
              </div>

              <div className="spec-grid-4">
                <div className="spec-box">
                  <small>Kode Reservasi</small>
                  <strong>{kode || '—'}</strong>
                </div>
                <div className="spec-box">
                  <small>Pemesan</small>
                  <strong>{nama || 'Tamu HIFARA'}</strong>
                </div>
                <div className="spec-box">
                  <small>Total Estimasi</small>
                  <strong>{total > 0 ? rupiah(total) : 'Menunggu Penawaran'}</strong>
                </div>
                <div className="spec-box">
                  <small>DP Pembayaran</small>
                  <strong>{dp > 0 ? rupiah(dp) : 'Sesuai Penawaran'}</strong>
                </div>
              </div>

              {s?.bank_details && (
                <div className="receipt-bank">
                  <small>Instruksi Pembayaran Rekening Resmi</small>
                  <p className="pre" style={{ marginBottom: 0 }}>{s.bank_details}</p>
                </div>
              )}

              <div className="actions" style={{ marginTop: 22 }}>
                <a href={confirmWaUrl} target="_blank" rel="noreferrer" className="btn gold btn-shine">
                  Konfirmasi &amp; Kirim Bukti ke WA Admin →
                </a>
                <Btn href={`/lacak-reservasi?kode=${encodeURIComponent(kode)}&wa=${encodeURIComponent(waUser)}`} kind="light">
                  Lacak Status Pesanan
                </Btn>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } else if (p === 'booking') {
    const [dbFleet, dbAddons, s, me] = await Promise.all([
      list('fleet'),
      publicAddonsList(),
      settings(),
      identity(),
    ]);
    const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
    const cleanWa = resolveAdminWa(s?.phone);

    if (id) {
      const vehicle = vehicles.find((v) => v.slug === id || v.dbId === id || v.id === id);
      if (!vehicle) notFound();

      // Use actual active DB addons when configured; fallback to showcaseAddons only if DB is not configured
      const activeDbAddons = dbAddons.filter((x) => x.active);
      const addonOptions: PublicAddonOption[] = configured()
        ? activeDbAddons.map((a) => ({
            id: String(a.id),
            name: String(a.name),
            category: 'Layanan Tambahan',
            description: String(a.description || ''),
          }))
        : showcaseAddons.map((a) => ({
            id: a.id,
            name: a.name,
            category: a.category,
            description: a.description,
          }));

      body = (
        <>
          <PageHero
            eyebrow={`Booking Unit · ${vehicle.categoryLabel}`}
            title={vehicle.name}
            desc="Lengkapi detail perjalanan Anda di bawah ini. Ketersediaan unit dan penawaran harga akan dikonfirmasi langsung via WhatsApp."
            bgImage={vehicle.image}
            actions={
              <Btn href="/armada" kind="outline">
                ← Pilih Unit Lainnya
              </Btn>
            }
          />
          <section className="section">
            <div className="wrap">
              <UnitBookingClient
                vehicle={vehicle}
                addons={addonOptions}
                waPhone={cleanWa}
                prefillUser={
                  me
                    ? {
                        name: me.profile?.name || '',
                        phone: me.profile?.phone || '',
                        email: me.user?.email || '',
                      }
                    : undefined
                }
              />
            </div>
          </section>
        </>
      );
    } else {
      body = (
        <>
          <PageHero
            eyebrow="Booking Unit HIFARA"
            title="Pilih Kendaraan untuk Mulai Booking"
            desc="Pilih unit Toyota Alphard atau Hiace Premio yang sesuai dengan kebutuhan perjalanan Anda. Standar sewa 12 jam per hari."
          />
          <section className="section">
            <div className="wrap">
              <FleetCatalog vehicles={vehicles} showFilter waPhone={cleanWa} />
            </div>
          </section>
        </>
      );
    }
  } else if (p === 'reservasi') {
    const [dbFleet, s] = await Promise.all([list('fleet'), settings()]);
    const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
    const cleanWa = resolveAdminWa(s?.phone);
    const reqFleet = val(q, 'fleet');
    if (reqFleet) {
      const matched = vehicles.find((v) => v.dbId === reqFleet || v.slug === reqFleet || v.id === reqFleet);
      if (matched) redirect(`/booking/${matched.slug}`);
    }
    body = (
      <>
        <PageHero
          eyebrow="Reservasi & Konsultasi · Medan"
          title="Rencanakan Perjalanan Anda"
          desc="Konsultasikan rute dan tanggal perjalanan Anda, atau pilih langsung unit kendaraan untuk mengajukan pengecekan ketersediaan via WhatsApp."
        />
        <section className="section" style={{ paddingBottom: 20 }}>
          <div className="wrap">
            <TripPlannerDock waPhone={cleanWa} />
          </div>
        </section>
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Atau Pilih Unit Langsung</span>
                <h2>Klik Booking Unit untuk Mengisi Formulir</h2>
                <p>Durasi sewa standar 12 jam per hari bersama supir profesional HIFARA Medan.</p>
              </div>
            </div>
            <FleetCatalog vehicles={vehicles} showFilter waPhone={cleanWa} />
          </div>
        </section>
      </>
    );
  } else if (p === 'lacak-reservasi') {
    const a = await identity();
    const s = await settings();
    const kode = val(q, 'kode');
    const wa = val(q, 'wa');
    let receipt: Row | null = null;
    let searched = false;
    if (kode && wa && configured()) {
      searched = true;
      const client = await db();
      const { data } = await client.rpc('guest_booking_receipt', { p_code: kode, p_phone: wa });
      receipt = (data as Row) || null;
    }
    const adminWa = s?.phone && /^62\d{7,14}$/.test(s.phone) ? s.phone : '6281242099798';

    body = (
      <>
        <PageHero
          eyebrow="Pelacakan Pesanan"
          title="Lacak Status Reservasi Anda"
          desc="Masukkan Kode Booking (contoh: HFR-...) dan Nomor WhatsApp yang Anda gunakan saat memesan."
          actions={
            a && a.profile?.role !== 'admin' ? (
              <Btn href="/akun/reservasi" kind="gold">
                Buka Riwayat di Dashboard Saya
              </Btn>
            ) : undefined
          }
        />
        <section className="section">
          <div className="wrap" style={{ maxWidth: 760 }}>
            <form className="card form" method="get" action="/lacak-reservasi">
              <h3>Cari Pesanan Tanpa Login</h3>
              <div className="two">
                <Input name="kode" label="Kode Booking" value={kode} placeholder="Contoh: HFR-1A2B3C4D5E6F" required />
                <Input name="wa" label="Nomor WhatsApp Pemesan" type="tel" value={wa} placeholder="Contoh: 0812xxxxxxxx" required />
              </div>
              <button className="btn gold btn-shine" type="submit">
                Cek Status Pesanan
              </button>
            </form>

            {searched && !receipt && (
              <div className="alert">
                Pesanan tidak ditemukan. Pastikan Kode Booking dan Nomor WhatsApp sesuai dengan data saat pemesanan.
              </div>
            )}

            {receipt && (
              <div className="card receipt-card" style={{ marginTop: 20 }}>
                <div className="receipt-head">
                  <div>
                    <span className="eyebrow">Hasil Pelacakan · {receipt.code}</span>
                    <h2>{receipt.fleet}</h2>
                    <p style={{ marginBottom: 0 }}>{receipt.package} · {receipt.passengers} penumpang</p>
                  </div>
                  <Status value={receipt.status} />
                </div>
                <p><strong>Pemesan:</strong> {receipt.guest_name} ({receipt.guest_phone})</p>
                <p><strong>Jadwal:</strong> {waktu(receipt.start_at)} – {waktu(receipt.end_at)}</p>
                <p><strong>Penjemputan:</strong> {receipt.pickup}</p>
                <p><strong>Tujuan:</strong> {receipt.destination}</p>
                <p className="pre"><strong>Keterangan:</strong> {receipt.notes}</p>
                <div className="spec-grid-4">
                  <div className="spec-box">
                    <small>Total</small>
                    <strong>{Number(receipt.total) > 0 ? rupiah(receipt.total) : 'Menunggu Penawaran'}</strong>
                  </div>
                  <div className="spec-box">
                    <small>DP</small>
                    <strong>{Number(receipt.dp) > 0 ? rupiah(receipt.dp) : '—'}</strong>
                  </div>
                </div>
                <div className="actions">
                  <a
                    href={`https://wa.me/${adminWa}?text=${encodeURIComponent(
                      `Halo Admin HIFARA Medan, saya ingin menanyakan pesanan *${receipt.code}* atas nama *${receipt.guest_name}*.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn gold"
                  >
                    Hubungi Admin via WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </>
    );
  } else if (p === 'armada') {
    const [dbFleet, s] = await Promise.all([list('fleet'), settings()]);
    const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
    const cleanWa = resolveAdminWa(s?.phone);

    if (id) {
      const vehicle = vehicles.find((v) => v.slug === id);
      if (!vehicle) notFound();
      const others = vehicles.filter((v) => v.slug !== vehicle.slug);
      const bookingHref = `/booking/${vehicle.slug}`;
      const priceWaHref = buildPriceInquiryUrl(cleanWa, vehicle.name);

      body = (
        <>
          <PageHero
            eyebrow={`Armada / ${vehicle.categoryLabel} · ${vehicle.badge}`}
            title={vehicle.name}
            desc={vehicle.subtitle}
            bgImage={vehicle.image}
            actions={
              <>
                <Btn href={bookingHref} kind="gold btn-shine">
                  Booking Unit
                </Btn>
                <a href={priceWaHref} target="_blank" rel="noreferrer" className="btn wa-price-btn">
                  Chat untuk Info Harga
                </a>
                <Btn href="/armada" kind="outline">
                  ← Kembali ke Katalog
                </Btn>
              </>
            }
          />
          <section className="section">
            <div className="wrap detail-layout">
              <VehicleGallery photos={vehicle.gallery} title={vehicle.name} />

              <div className="card">
                <span className="eyebrow">Spesifikasi Utama</span>
                <h2>{vehicle.name}</h2>
                <p>{vehicle.description}</p>

                <div className="spec-grid-4">
                  <div className="spec-box">
                    <small>Kapasitas</small>
                    <strong>{vehicle.capacity} Penumpang</strong>
                  </div>
                  <div className="spec-box">
                    <small>Bagasi</small>
                    <strong>{vehicle.luggage}</strong>
                  </div>
                  <div className="spec-box">
                    <small>Transmisi</small>
                    <strong>{vehicle.transmission}</strong>
                  </div>
                  <div className="spec-box">
                    <small>Tahun Armada</small>
                    <strong>{vehicle.year}</strong>
                  </div>
                </div>

                <div className="ub-std-banner" style={{ marginTop: 16 }}>
                  <strong>Standar Sewa 12 Jam / Hari:</strong> Durasi sewa standar adalah 12 jam per
                  hari. Untuk kebutuhan di luar durasi tersebut, silakan konsultasikan dengan admin
                  kami.
                </div>

                <div className="fleet-foot fleet-foot-wa" style={{ marginTop: 18 }}>
                  <a href={priceWaHref} target="_blank" rel="noreferrer" className="btn wa-price-btn">
                    Chat untuk Info Harga
                  </a>
                  <Btn href={bookingHref} kind="gold btn-shine">
                    Booking Unit
                  </Btn>
                </div>

                <div style={{ marginTop: 20 }}>
                  <small className="muted" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Ideal Untuk
                  </small>
                  <div className="tag-row">
                    {vehicle.idealFor.map((tag) => (
                      <span className="tag-chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section section-warm">
            <div className="wrap grid-3">
              <div className="card">
                <span className="eyebrow">Kenyamanan Kabin</span>
                <h3>Fasilitas Kendaraan</h3>
                <ul className="check-list">
                  {vehicle.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <span className="eyebrow">Standar HIFARA</span>
                <h3>Sudah Termasuk</h3>
                <ul className="check-list">
                  {vehicle.included.map((inc) => (
                    <li key={inc}>{inc}</li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <span className="eyebrow">Transparansi Layanan</span>
                <h3>Belum Termasuk</h3>
                <ul className="exclude-list">
                  {vehicle.excluded.map((exc) => (
                    <li key={exc}>{exc}</li>
                  ))}
                </ul>
                <div className="actions" style={{ marginTop: 22 }}>
                  <Btn href={bookingHref} kind="gold">
                    Booking Unit Ini
                  </Btn>
                  <Btn href="/perusahaan" kind="light">
                    Korporat
                  </Btn>
                </div>
              </div>
            </div>
          </section>

          {others.length > 0 && (
            <section className="section">
              <div className="wrap">
                <div className="section-head">
                  <div>
                    <span className="eyebrow">Pilihan Lainnya</span>
                    <h2>Bandingkan Armada HIFARA Lainnya</h2>
                  </div>
                </div>
                <FleetCatalog vehicles={others} showFilter={false} waPhone={cleanWa} />
              </div>
            </section>
          )}
        </>
      );
    } else {
      body = (
        <>
          <PageHero
            eyebrow="Katalog Armada HIFARA"
            title="Toyota Alphard & Hiace Premio VIP"
            desc="Durasi sewa standar adalah 12 jam per hari. Untuk kebutuhan di luar durasi tersebut, silakan konsultasikan dengan admin kami."
          />
          <section className="section">
            <div className="wrap">
              <FleetCatalog vehicles={vehicles} showFilter waPhone={cleanWa} />
            </div>
          </section>
        </>
      );
    }
  } else if (p === 'paket-rental') {
    const [dbPackages, s] = await Promise.all([publicPackagesList(), settings()]);
    const cleanWa = resolveAdminWa(s?.phone);
    const pkgs = buildPackages(dbPackages.filter((x) => x.active));
    const filtered = id ? pkgs.filter((x) => x.slug === id) : pkgs;
    if (id && !filtered.length) notFound();

    body = (
      <>
        <PageHero
          eyebrow="Layanan Perjalanan HIFARA"
          title={id ? filtered[0].name : 'Layanan Eksklusif Sesuai Agenda Anda'}
          desc="Setiap perjalanan disiapkan khusus dengan unit bersih dan supir berpengalaman. Hubungi tim admin kami untuk penawaran sesuai rute Anda."
        />
        <section className="section">
          <div className="wrap pkg-exclusive-grid">
            {filtered.map((pkg, idx) => (
              <article className="pkg-card pkg-exclusive" key={pkg.slug}>
                <div className="pkg-media">
                  <img src={pkg.image} alt={pkg.name} />
                  <div className="pkg-media-vignette" aria-hidden="true" />
                  <span className="pkg-index-tag">0{idx + 1}</span>
                  <span className="glass-badge badge-gold">{pkg.badge}</span>
                </div>
                <div className="pkg-body">
                  <span className="pkg-scope-pill">{pkg.scopeTag}</span>
                  <h3>{pkg.name}</h3>
                  <p>{pkg.description}</p>
                  <ul className="check-list" style={{ marginBottom: 16 }}>
                    {pkg.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <div className="pkg-exclusive-foot">
                    <a
                      href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(pkg.ctaWaPrompt)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn gold btn-shine pkg-exclusive-cta"
                    >
                      <span>{pkg.ctaLabel}</span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                    <Link href={pkg.secondaryHref} className="pkg-secondary-link">
                      {pkg.secondaryLabel} →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </>
    );
  } else if (p === 'dokumentasi' || p === 'layanan-tambahan') {
    const [dbAddons, s] = await Promise.all([publicAddonsList(), settings()]);
    const cleanWa = resolveAdminWa(s?.phone);
    const addons = buildAddons(dbAddons.filter((x) => x.active));

    body = (
      <>
        <PageHero
          eyebrow="Layanan Tambahan"
          title="Dokumentasi Perjalanan Sinematik"
          desc="Lengkapi perjalanan Anda dengan layanan tambahan seperti fotografi, videografi sinematik, dan aerial drone 4K sesuai kebutuhan."
        />
        <section className="section">
          <div className="wrap grid-3">
            {addons.map((a) => (
              <article className="pkg-card" key={a.id}>
                <div className="pkg-media">
                  <img src={a.image} alt={a.name} />
                  <span className="glass-badge badge-gold">{a.category}</span>
                </div>
                <div className="pkg-body">
                  <h3>{a.name}</h3>
                  <p>{a.description}</p>
                  <ul className="check-list" style={{ marginBottom: 16 }}>
                    {a.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <div className="pkg-cta-row" style={{ marginTop: 'auto' }}>
                    <a
                      href={buildPriceInquiryUrl(cleanWa, a.name)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn wa-price-btn pkg-cta-primary"
                    >
                      Chat Info Harga
                    </a>
                    <Btn href="/booking" kind="gold btn-shine pkg-cta-secondary">
                      Booking Unit
                    </Btn>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </>
    );
  } else if (p === 'perusahaan') {
    const a = await identity();
    const s = await settings();
    const cleanWa = resolveAdminWa(s?.phone);
    const corpWaMsg =
      'Halo Tim Korporat HIFARA, kami ingin berkonsultasi mengenai kebutuhan transportasi perusahaan / kunjungan dinas / kontrak armada di Medan. Mohon informasi layanan dan penawaran resminya.';
    const corpWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(corpWaMsg)}`;

    const corpUsps = [
      {
        num: '01',
        title: 'Legalitas Resmi PT & Administrasi Rapi',
        desc: 'Dikelola penuh oleh PT. Hilya Fatiyah Rachmat dengan penawaran resmi, surat jalan, hingga invoice terstruktur yang siap untuk kebutuhan keuangan dan audit kantor.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="m9 15 2 2 4-4" />
          </svg>
        ),
      },
      {
        num: '02',
        title: 'Supir Terlatih Standar Protokoler',
        desc: 'Supir berseragam formal, tepat waktu sebelum jadwal, paham etika melayani direksi dan tamu VIP, serta menjaga privasi pembicaraan di dalam kabin.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        ),
      },
      {
        num: '03',
        title: 'Armada Terbaru & Unit Cadangan Siaga',
        desc: 'Toyota Alphard & Hiace Premio generasi terbaru yang rutin diservis bengkel resmi. Kami siapkan unit cadangan agar agenda penting perusahaan berjalan tanpa hambatan.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
            <circle cx="7.5" cy="17.5" r="1.5" />
            <circle cx="16.5" cy="17.5" r="1.5" />
          </svg>
        ),
      },
      {
        num: '04',
        title: 'Koordinator Khusus (Dedicated PIC)',
        desc: 'Cukup satu jalur komunikasi untuk mengatur penjemputan beberapa mobil, pantauan jadwal pesawat Bandara Kualanamu, hingga penyesuaian rute mendadak.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        ),
      },
      {
        num: '05',
        title: 'Skema Fleksibel: Harian hingga Kontrak Bulanan',
        desc: 'Tersedia sewa harian untuk kunjungan singkat, multi-hari untuk perjalanan dinas lintas Sumut, hingga kontrak bulanan berkala untuk operasional direksi.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        ),
      },
      {
        num: '06',
        title: 'Terintegrasi dengan Kru Dokumentasi Resmi',
        desc: 'Butuh laporan visual kunjungan kerja, peresmian proyek, atau corporate gathering? Tim foto, video, dan drone 4K kami siap ikut mendampingi dalam satu koordinasi.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        ),
      },
    ];

    const corpScopes = [
      {
        tag: 'Eksekutif & Tamu VIP',
        title: 'Antar-Jemput Direksi & Delegasi KNO',
        desc: 'Penyambutan prioritas di Bandara Internasional Kualanamu langsung menuju hotel, kantor pusat, atau lokasi rapat dengan Toyota Alphard Executive.',
        points: ['Pantauan nomor penerbangan real-time', 'Supir formal siaga sebelum pesawat mendarat', 'Kabin senyap nyaman untuk istirahat atau telepon kerja'],
        img: '/images/hero-alphard.jpg',
      },
      {
        tag: 'Kunjungan Dinas & Proyek',
        title: 'Perjalanan Kerja Lintas Sumatera Utara',
        desc: 'Dukungan armada lega dan prima untuk kunjungan lapangan, survei proyek, atau dinas luar kota ke Berastagi, Pematangsiantar, Parapat, hingga Tebing Tinggi.',
        points: ['Unit Hiace Premio VIP & Executive untuk tim', 'Supir menguasai jalur lintas & medan Sumut', 'Rencana perjalanan multi-hari yang fleksibel'],
        img: '/images/hiace-premio-vip.jpg',
      },
      {
        tag: 'MICE · Konferensi · Gathering',
        title: 'Manajemen Multi-Unit untuk Event Kantor',
        desc: 'Pengaturan konvoi dan jadwal beberapa armada sekaligus untuk seminar, rapat kerja nasional, tamu pembicara, maupun corporate outing.',
        points: ['Alokasi beberapa Alphard & Hiace sekaligus', 'Koordinator lapangan mengatur jam keberangkatan', 'Bisa digabung dengan dokumentasi foto, video & drone'],
        img: '/images/chauffeur-corporate.jpg',
      },
      {
        tag: 'Kemitraan Jangka Panjang',
        title: 'Kontrak Bulanan & Layanan Prioritas',
        desc: 'Solusi hemat waktu untuk perusahaan yang rutin membutuhkan kendaraan operasional direksi atau tamu berkala setiap bulan tanpa pusing perawatan mobil.',
        points: ['Prioritas ketersediaan unit kapan pun dibutuhkan', 'Perawatan, servis & kesiapan unit kami tangani penuh', 'Skema tagihan resmi dan rekap pemakaian rutin'],
        img: '/images/alphard-interior.jpg',
      },
    ];

    const corpFlow = [
      {
        num: '01',
        title: 'Kirim Kebutuhan',
        desc: 'Sampaikan jadwal, rute, jumlah tamu/unit, atau agenda acara kantor Anda via WhatsApp atau formulir.',
      },
      {
        num: '02',
        title: 'Penawaran Resmi PT',
        desc: 'Tim kami siapkan rekomendasi unit terbaik beserta surat penawaran resmi PT. Hilya Fatiyah Rachmat.',
      },
      {
        num: '03',
        title: 'Koordinasi PIC & Unit',
        desc: 'Koordinator khusus kami mengunci jadwal, data supir, plat nomor, serta teknis penjemputan tamu Anda.',
      },
      {
        num: '04',
        title: 'Pelaksanaan & Invoice',
        desc: 'Perjalanan berjalan lancar sesuai standar protokoler, ditutup dengan rekap layanan dan tagihan resmi.',
      },
    ];

    body = (
      <>
        <PageHero
          eyebrow="Layanan Perusahaan & Instansi"
          title="Mitra Transportasi Resmi untuk Perusahaan Anda"
          desc="Solusi armada Toyota Alphard & Hiace Premio dengan supir berstandar protokoler, koordinator khusus, dan invoice resmi PT. Hilya Fatiyah Rachmat."
          bgImage="/images/chauffeur-corporate.jpg"
          actions={
            <>
              <a
                href={corpWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn gold btn-shine"
              >
                Konsultasi Korporat via WhatsApp
              </a>
              <Btn href="#penawaran-perusahaan" kind="outline">
                Ajukan Penawaran Resmi
              </Btn>
            </>
          }
        />

        {/* 01 / APA ITU LAYANAN PERUSAHAAN HIFARA */}
        <section className="section">
          <div className="wrap corp-intro-grid">
            <div className="corp-intro-copy">
              <span className="eyebrow">01 / Mengenal Layanan Korporat</span>
              <h2>Bukan Sekadar Sewa Mobil, Tapi Perpanjangan Citra Perusahaan Anda</h2>
              <p className="corp-lead">
                Saat menyambut direksi, mitra bisnis, investor, maupun tamu instansi di Medan,
                kualitas kendaraan dan sikap supir menjadi kesan pertama yang sangat menentukan.
              </p>
              <p>
                <strong>Layanan Perusahaan HIFARA</strong> hadir sebagai mitra mobilitas profesional
                di bawah badan usaha resmi <strong>PT. Hilya Fatiyah Rachmat</strong>. Kami menangani
                seluruh detail operasional kendaraan — mulai dari kesiapan unit Alphard dan Hiace
                Premio terbaru, jadwal penjemputan Kualanamu yang presisi, pengaturan banyak unit
                untuk event, hingga administrasi invoice resmi kantor Anda.
              </p>

              <div className="corp-trust-pills">
                <span>Badan Usaha PT Resmi</span>
                <span>Supir Berseragam &amp; Protokoler</span>
                <span>Unit Cadangan Siaga</span>
                <span>Dedicated PIC 24 Jam</span>
              </div>
            </div>

            <div className="corp-intro-visual card">
              <div className="corp-visual-frame">
                <img
                  src="/images/chauffeur-corporate.jpg"
                  alt="Supir resmi HIFARA menyambut tamu perusahaan di Medan"
                />
                <span className="glass-badge badge-gold">Standar Korporat Medan</span>
              </div>
              <div className="corp-stat-row">
                <div>
                  <strong>Alphard &amp; Hiace</strong>
                  <span>Armada VIP &amp; Rombongan</span>
                </div>
                <div>
                  <strong>100% Resmi</strong>
                  <span>Penawaran &amp; Invoice PT</span>
                </div>
                <div>
                  <strong>Sumut Wide</strong>
                  <span>Medan · KNO · Lintas Sumut</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / USP — KEUNGGULAN UTAMA UNTUK PERUSAHAAN */}
        <section className="section section-warm">
          <div className="wrap">
            <div className="section-center">
              <span className="eyebrow">02 / Keunggulan Utama (USP)</span>
              <h2>Mengapa Perusahaan Memilih HIFARA Medan?</h2>
              <p>
                Enam keunggulan nyata yang membuat tim operasional, sekretaris direksi, dan panitia
                acara jauh lebih tenang saat bekerja sama dengan kami.
              </p>
            </div>

            <div className="corp-usp-grid">
              {corpUsps.map((usp) => (
                <article className="card corp-usp-card" key={usp.num}>
                  <div className="corp-usp-top">
                    <span className="corp-usp-icon" aria-hidden="true">
                      {usp.icon}
                    </span>
                    <span className="corp-usp-num">{usp.num}</span>
                  </div>
                  <h3>{usp.title}</h3>
                  <p>{usp.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / CAKUPAN LAYANAN PERUSAHAAN */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">03 / Cakupan Layanan</span>
                <h2>Solusi Lengkap untuk Setiap Agenda Bisnis</h2>
                <p>
                  Pilih layanan sesuai kebutuhan kantor Anda — dari kunjungan satu hari hingga kontrak berkala.
                </p>
              </div>
              <Btn href="/armada" kind="light">
                Lihat Pilihan Armada
              </Btn>
            </div>

            <div className="corp-scope-grid">
              {corpScopes.map((sc) => (
                <article className="card corp-scope-card" key={sc.title}>
                  <div className="corp-scope-media">
                    <img src={sc.img} alt={sc.title} loading="lazy" />
                    <span className="glass-badge badge-gold">{sc.tag}</span>
                  </div>
                  <div className="corp-scope-body">
                    <h3>{sc.title}</h3>
                    <p>{sc.desc}</p>
                    <ul className="check-list">
                      {sc.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / SEGMEN & ALUR KERJA SAMA */}
        <section className="section section-dark">
          <div className="wrap">
            <div className="section-center">
              <span className="eyebrow">04 / Alur Kerja Sama</span>
              <h2>Proses Kerja Sama yang Cepat &amp; Terstruktur</h2>
              <p>Dirancang agar mudah diikuti oleh tim GA, sekretaris direksi, maupun panitia event.</p>
            </div>

            <div className="corp-flow-grid">
              {corpFlow.map((st, idx, arr) => (
                <div className="step-flow-item" key={st.num}>
                  <div className="corp-flow-card">
                    <span className="corp-flow-num">{st.num}</span>
                    <h3>{st.title}</h3>
                    <p>{st.desc}</p>
                  </div>
                  {idx < arr.length - 1 && (
                    <div className="step-arrow-connector is-dark" aria-hidden="true">
                      <span className="step-arrow-node">
                        <svg className="arrow-right" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14" />
                          <path d="m13 6 6 6-6 6" />
                        </svg>
                        <svg className="arrow-down" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14" />
                          <path d="m6 13 6 6 6-6" />
                        </svg>
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="corp-sectors">
              <span className="corp-sectors-label">Dipercaya di Berbagai Sektor:</span>
              <div className="corp-sectors-list">
                <span>Perbankan &amp; Keuangan</span>
                <span>BUMN &amp; Instansi Pemerintah</span>
                <span>Energi, Tambang &amp; Perkebunan</span>
                <span>Hotel Bintang 5 &amp; Hospitality</span>
                <span>Event Organizer &amp; MICE</span>
                <span>Perusahaan Multinasional</span>
              </div>
            </div>
          </div>
        </section>

        {/* 05 / PENAWARAN & KONTAK KORPORAT */}
        <section className="section section-warm" id="penawaran-perusahaan">
          <div className="wrap two">
            <div className="card corp-cta-panel">
              <span className="eyebrow">05 / Konsultasi Langsung</span>
              <h3>Butuh Penawaran Resmi Hari Ini?</h3>
              <p>
                Hubungi tim korporat PT. Hilya Fatiyah Rachmat melalui WhatsApp untuk respon cepat.
                Agar penawaran bisa langsung kami susun, cukup informasikan:
              </p>
              <ul className="check-list" style={{ marginBottom: 20 }}>
                <li>Nama perusahaan / instansi dan kontak PIC</li>
                <li>Tanggal kegiatan, durasi, serta rute perjalanan</li>
                <li>Perkiraan jumlah tamu dan pilihan unit (Alphard / Hiace Premio)</li>
                <li>Kebutuhan tambahan (dokumentasi foto/video/drone atau invoice resmi)</li>
              </ul>
              <div className="actions">
                <a
                  href={corpWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn gold btn-shine"
                >
                  Chat Tim Korporat via WhatsApp
                </a>
                <Btn href="/armada" kind="light">
                  Lihat Katalog Unit
                </Btn>
              </div>
            </div>

            <div className="card">
              <span className="eyebrow">Formulir Penawaran Portal</span>
              <h3>Kirim Permintaan Penawaran Perusahaan</h3>
              {a ? (
                <form className="form" action={customerAction}>
                  <Hidden name="mode" value="inquiry" />
                  <Hidden name="kind" value="perusahaan" />
                  <Input
                    name="message"
                    label="Detail Perusahaan, Nama PIC, Jadwal, Jumlah Unit (Alphard/Hiace) & Rute"
                    type="textarea"
                    required
                  />
                  <button className="btn gold btn-shine">Kirim Permintaan Penawaran</button>
                </form>
              ) : (
                <div>
                  <p>
                    Masuk ke akun Anda jika ingin seluruh riwayat penawaran, konfirmasi jadwal, dan
                    invoice perusahaan tersimpan otomatis di Portal Pelanggan.
                  </p>
                  <div className="actions">
                    <Btn href="/masuk?next=/perusahaan" kind="gold">
                      Masuk untuk Kirim via Portal
                    </Btn>
                    <Btn href="/daftar?next=/perusahaan" kind="light">
                      Daftar Akun Perusahaan
                    </Btn>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </>
    );
  } else if (p === 'kontak') {
    const a = await identity();
    const s = await settings();
    const cleanWa = resolveAdminWa(s?.phone);

    body = (
      <>
        <PageHero
          eyebrow="Layanan Pelanggan & Kontak"
          title="Hubungi Tim HIFARA Medan"
          desc="Konsultasikan rencana perjalanan, penjemputan Bandara Kualanamu, atau kebutuhan armada rombongan Anda bersama tim kami."
        />
        <section className="section">
          <div className="wrap two">
            <div className="stack">
              <div className="card">
                <img
                  src="/images/chauffeur-corporate.jpg"
                  alt="Tim operasional dan armada HIFARA Medan"
                  style={{ marginBottom: 18 }}
                />
                <span className="eyebrow">PT. Hilya Fatiyah Rachmat</span>
                <h3>Informasi Kontak Resmi</h3>
                <p>{s?.address || OFFICIAL_ADDRESS}</p>
                <p>Email: {s?.email || 'info@hifara.id'}</p>
                <p>Jam Layanan Operasional: Setiap Hari, 24 Jam (Dengan Reservasi)</p>
                <SocialLinks s={s} />
                <div className="actions" style={{ marginTop: 18 }}>
                  <a
                    href={`https://wa.me/${cleanWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn gold btn-shine"
                  >
                    Hubungi WhatsApp Resmi
                  </a>
                </div>
              </div>
            </div>

            <div className="card">
              <span className="eyebrow">Formulir Permintaan</span>
              <h3>Kirim Pesan ke Tim Admin</h3>
              {a ? (
                <form className="form" action={customerAction}>
                  <Hidden name="mode" value="inquiry" />
                  <Hidden name="kind" value="kontak" />
                  <Input
                    name="message"
                    label="Tulis pertanyaan atau rencana perjalanan Anda"
                    type="textarea"
                    required
                  />
                  <button className="btn gold">Kirim Permintaan</button>
                </form>
              ) : (
                <div>
                  <p>
                    Masuk ke akun Anda agar setiap pertanyaan dan balasan tim HIFARA tercatat rapi
                    di Portal Pelanggan, atau hubungi kami langsung lewat WhatsApp.
                  </p>
                  <div className="actions">
                    <Btn href="/masuk?next=/kontak" kind="gold">
                      Masuk untuk Mengirim Pesan
                    </Btn>
                    <Btn href="/daftar?next=/kontak" kind="light">
                      Daftar Akun Baru
                    </Btn>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="wrap" style={{ marginTop: 32 }}>
            <LocationMap
              lat={Number(s?.map_lat || OFFICIAL_MAP_LAT)}
              lng={Number(s?.map_lng || OFFICIAL_MAP_LNG)}
              address={s?.address || OFFICIAL_ADDRESS}
              phone={s?.phone || ''}
            />
          </div>
        </section>
      </>
    );
  } else if (p === 'galeri') {
    const dbGallery = (await list('content'))
      .filter((x) => x.published && x.slug.startsWith('galeri-') && x.image_url)
      .map((x) => ({
        slug: String(x.slug),
        title: String(x.title),
        category: 'Dokumentasi HIFARA',
        body: String(x.body || ''),
        image_url: String(x.image_url),
      }));
    const combined = dbGallery.length ? dbGallery : showcaseGallery;

    body = (
      <>
        <PageHero
          eyebrow="Galeri Visual"
          title="Armada, Kabin & Pengalaman Perjalanan"
          desc="Jelajahi tampilan nyata eksterior dan interior armada Toyota Alphard serta Hiace Premio HIFARA. Klik foto untuk tampilan layar penuh."
        />
        <section className="section">
          <div className="wrap">
            <GalleryGrid items={combined} />
          </div>
        </section>
      </>
    );
  } else if (p === 'tentang-kami') {
    const [dbContent, s, dbFleet] = await Promise.all([
      list('content'),
      settings(),
      list('fleet'),
    ]);
    const content = dbContent.find((x) => x.slug === 'tentang-kami');
    const itemsPartner = buildPartners(dbContent);
    const activeUnitsCount = Math.max(buildCatalogVehicles(dbFleet.filter((x) => x.active)).length, 4);
    const cleanWa = resolveAdminWa(s?.phone);
    const companyEmail = s?.email || 'info@hifara.id';
    const companyAddr =
      s?.address || OFFICIAL_ADDRESS;
    const consultWaHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
      'Halo Admin HIFARA! Saya ingin mengetahui profil layanan dan penawaran kerja sama transportasi dari PT. Hilya Fatiyah Rachmat.'
    )}`;

    body = (
      <>
        <PageHero
          eyebrow="Profil Perusahaan · PT. Hilya Fatiyah Rachmat"
          title={content?.published && content.title ? content.title : 'HIFARA — Mitra Transportasi VIP di Medan'}
          desc="Mitra sewa mobil mewah resmi berbasis di Kota Medan yang menghadirkan Toyota Alphard & Hiace Premio VIP lengkap dengan supir profesional."
          bgImage="/images/chauffeur-corporate.jpg"
          extraBottom
          actions={
            <>
              <Btn href="/armada" kind="gold btn-shine">
                Lihat Katalog Armada
              </Btn>
              <a href={consultWaHref} target="_blank" rel="noreferrer" className="btn wa-price-btn">
                Konsultasi via WhatsApp
              </a>
              <Btn href="/perusahaan" kind="outline">
                Solusi Korporat
              </Btn>
            </>
          }
        />

        {/* Executive Highlights Strip */}
        <section className="about-kpi-wrap">
          <div className="wrap about-kpi-grid">
            <div className="card about-kpi-card">
              <small>Badan Hukum Resmi</small>
              <strong>PT. Hilya Fatiyah Rachmat</strong>
              <span>Terdaftar &amp; dikelola profesional</span>
            </div>
            <div className="card about-kpi-card">
              <small>Kurasi Armada VIP</small>
              <strong>{activeUnitsCount}+ Varian Utama</strong>
              <span>Alphard HEV &amp; Hiace Premio 2024–2026</span>
            </div>
            <div className="card about-kpi-card">
              <small>Standar Durasi Sewa</small>
              <strong>12 Jam / Hari</strong>
              <span>Chauffeur berseragam &amp; fleksibel</span>
            </div>
            <div className="card about-kpi-card">
              <small>Cakupan Operasional</small>
              <strong>Medan &amp; Sumut</strong>
              <span>KNO · Berastagi · Danau Toba</span>
            </div>
          </div>
        </section>

        {/* 01. Profil & Filosofi + Visual Collage */}
        <section className="section">
          <div className="wrap about-intro-grid">
            <div className="card about-story-card">
              <span className="eyebrow">01 / Profil &amp; Filosofi Perusahaan</span>
              <h2>Lebih dari Sekadar Sewa Mobil — Kami Menjaga Reputasi Perjalanan Anda</h2>
              <p className="pre about-story-body">
                {content?.published && content.body && !content.body.includes('Konten contoh')
                  ? content.body
                  : 'HIFARA (PT. Hilya Fatiyah Rachmat) hadir di Kota Medan untuk membantu perjalanan Anda terasa lebih tenang, nyaman, dan tepat waktu.\n\nBaik untuk jemput tamu kantor di Bandara Kualanamu, acara pernikahan, perjalanan dinas, maupun liburan keluarga ke Berastagi dan Danau Toba, kami siapkan unit Toyota Alphard dan Hiace Premio yang bersih terawat.\n\nDidukung supir yang sopan, hafal rute, serta tim admin Medan yang cepat tanggap via WhatsApp, Anda tinggal duduk santai — urusan perjalanan biar kami yang tangani.'}
              </p>
              <div className="about-trust-chips">
                <span>✦ Legalitas PT Resmi</span>
                <span>✦ 100% Termasuk Supir</span>
                <span>✦ Kabin Bebas Asap Rokok</span>
                <span>✦ Layanan Admin 24/7</span>
              </div>
              <div className="actions" style={{ marginTop: 18 }}>
                <Btn href="/booking" kind="gold btn-shine">
                  Booking Unit Sekarang
                </Btn>
                <Btn href="/galeri" kind="light">
                  Lihat Galeri Kabin
                </Btn>
              </div>
            </div>

            <div className="about-collage">
              <div className="about-collage-main card">
                <img
                  src="/images/chauffeur-corporate.jpg"
                  alt="Standar pelayanan supir profesional HIFARA Medan"
                  loading="lazy"
                />
                <div className="about-collage-badge">
                  <strong>Pelayanan Ramah &amp; Profesional</strong>
                  <small>Supir berseragam formal &amp; tepat waktu</small>
                </div>
              </div>
              <div className="about-collage-sub-grid">
                <div className="about-collage-sub card">
                  <img
                    src="/images/alphard-interior.jpg"
                    alt="Kabin Executive Lounge Toyota Alphard HIFARA"
                    loading="lazy"
                  />
                </div>
                <div className="about-collage-sub card">
                  <img
                    src="/images/hiace-interior.jpg"
                    alt="Kabin VIP Captain Seat Hiace Premio HIFARA"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Visi, Misi & Nilai Inti (Dark Obsidian Glass-Neumorphism) */}
        <section className="section section-dark">
          <div className="wrap">
            <div className="section-center">
              <span className="eyebrow">02 / Arah &amp; Prinsip Bisnis</span>
              <h2>Visi, Misi &amp; Nilai Inti HIFARA</h2>
              <p>Fondasi pelayanan PT. Hilya Fatiyah Rachmat dalam melayani klien personal maupun institusi.</p>
            </div>

            <div className="about-vm-grid">
              <div className="bento-tile bento-dark about-vm-card">
                <span className="eyebrow">Visi Perusahaan</span>
                <h3>Menjadi Standar Utama Mobilitas Eksekutif di Sumatera Utara</h3>
                <p style={{ marginBottom: 0 }}>
                  Menghadirkan layanan sewa mobil mewah lengkap dengan supir yang paling dipercaya
                  oleh perusahaan, perhotelan, tamu VIP, dan keluarga di Medan serta destinasi
                  unggulan Sumatera Utara.
                </p>
              </div>

              <div className="bento-tile bento-dark about-vm-card">
                <span className="eyebrow">Misi Perusahaan</span>
                <h3>Komitmen Nyata di Setiap Kilometer</h3>
                <ul className="about-mission-list">
                  <li>Menjaga kondisi seluruh armada Alphard &amp; Hiace Premio tetap prima melalui perawatan bengkel resmi dan sterilisasi rutin.</li>
                  <li>Membina supir profesional yang disiplin waktu, berpenampilan rapi, dan menguasai etika pelayanan tamu VIP.</li>
                  <li>Menyediakan proses konsultasi dan booking yang cepat, jelas, dan responsif melalui website &amp; WhatsApp admin.</li>
                  <li>Mendukung kebutuhan perjalanan perusahaan, acara spesial, dan pariwisata dengan layanan dokumentasi profesional.</li>
                </ul>
              </div>
            </div>

            <div className="about-values-grid">
              {[
                {
                  num: '01',
                  title: 'Ketepatan Waktu',
                  desc: 'Supir tiba lebih awal di titik jemput dengan pemantauan jadwal penerbangan Kualanamu secara aktif.',
                },
                {
                  num: '02',
                  title: 'Ramah & Beretika',
                  desc: 'Seragam formal rapi, tutur bahasa sopan, membantu bagasi, dan menjaga privasi percakapan selama perjalanan.',
                },
                {
                  num: '03',
                  title: 'Kabin Steril & Prima',
                  desc: 'Inspeksi teknis, pencucian menyeluruh, dan penyegaran kabin dilakukan sebelum setiap unit diberangkatkan.',
                },
                {
                  num: '04',
                  title: 'Legalitas & Transparansi',
                  desc: 'Beroperasi resmi di bawah PT. Hilya Fatiyah Rachmat dengan ketentuan sewa 12 jam/hari yang jelas dan rapi.',
                },
              ].map((v) => (
                <div className="bento-tile bento-dark about-value-card" key={v.num}>
                  <div className="glass-icon" aria-hidden="true">{v.num}</div>
                  <h3>{v.title}</h3>
                  <p style={{ marginBottom: 0 }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Ekosistem Layanan Bisnis */}
        <section className="section section-warm">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">03 / Lini Layanan Kami</span>
                <h2>Solusi Transportasi Terintegrasi untuk Setiap Agenda</h2>
                <p>Dirancang khusus untuk kebutuhan bisnis, tamu kehormatan, acara keluarga, hingga wisata.</p>
              </div>
              <Btn href="/paket-rental" kind="light">
                Lihat Paket Layanan
              </Btn>
            </div>

            <div className="about-services-grid">
              {[
                {
                  badge: 'Perusahaan & Direksi',
                  title: 'Transportasi Perusahaan & Dinas',
                  desc: 'Layanan kendaraan direksi, kunjungan dinas, konferensi, hingga kontrak berkala perusahaan dengan dukungan administrasi resmi.',
                  href: '/perusahaan',
                  cta: 'Info Perusahaan',
                },
                {
                  badge: 'Bandara KNO',
                  title: 'Antar-Jemput Bandara Kualanamu',
                  desc: 'Penjemputan dan pengantaran Bandara Internasional Kualanamu menuju hotel atau kantor di Medan tanpa antre.',
                  href: '/booking',
                  cta: 'Booking Bandara',
                },
                {
                  badge: 'Pernikahan & Acara',
                  title: 'Mobil Pengantin Medan',
                  desc: 'Toyota Alphard bersih mengilap dengan supir berjas formal serta unit Hiace pendamping rombongan keluarga.',
                  href: '/armada',
                  cta: 'Pilih Mobil Pengantin',
                },
                {
                  badge: 'Wisata & Dokumentasi',
                  title: 'Wisata Sumut & Dokumentasi 4K',
                  desc: 'Perjalanan nyaman ke Berastagi, Danau Toba, dan Samosir—dapat dilengkapi fotografer, videografer, dan drone 4K.',
                  href: '/dokumentasi',
                  cta: 'Layanan Dokumentasi',
                },
              ].map((srv) => (
                <article className="card about-service-card" key={srv.title}>
                  <span className="ub-cat-pill">{srv.badge}</span>
                  <h3>{srv.title}</h3>
                  <p>{srv.desc}</p>
                  <Link href={srv.href} className="about-service-link">
                    {srv.cta} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04. Standar Operasional Pra-Keberangkatan */}
        <section className="section">
          <div className="wrap">
            <div className="section-center">
              <span className="eyebrow">04 / Standar Kualitas &amp; SOP</span>
              <h2>4 Tahap Kesiapan Sebelum Unit Menjemput Anda</h2>
              <p>Prosedur operasional ketat memastikan setiap unit tiba dalam kondisi terbaik.</p>
            </div>

            <div className="steps-grid">
              {[
                {
                  num: '01',
                  title: 'Inspeksi Teknis Resmi',
                  desc: 'Pemeriksaan rem, ban, AC multi-zona, kelistrikan kabin, dan riwayat servis berkala bengkel resmi.',
                },
                {
                  num: '02',
                  title: 'Sterilisasi & Detailing',
                  desc: 'Pembersihan interior-eksterior menyeluruh, sterilisasi kabin, dan kelengkapan air mineral serta tisu.',
                },
                {
                  num: '03',
                  title: 'Briefing Supir',
                  desc: 'Konfirmasi jadwal perjalanan, titik penjemputan, jadwal penerbangan, dan permintaan khusus tamu Anda.',
                },
                {
                  num: '04',
                  title: 'Dukungan Tim Admin',
                  desc: 'Tim operasional Medan siaga membantu penyesuaian jadwal atau kebutuhan tambahan selama perjalanan.',
                },
              ].map((step) => (
                <div className="step-card" key={step.num}>
                  <div className="step-top-row">
                    <span className="step-badge">{step.num}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p style={{ marginBottom: 0 }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05. Profil Legalitas, Area Layanan & Peta Lokasi */}
        <section className="section section-warm">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">05 / Identitas &amp; Wilayah Layanan</span>
                <h2>Identitas Perusahaan &amp; Kantor Operasional Medan</h2>
                <p>Berbasis di Medan dan melayani rute strategis seluruh Sumatera Utara.</p>
              </div>
            </div>

            <div className="about-profile-split">
              <div className="card about-facts-card">
                <h3>Ringkasan Profil Bisnis</h3>
                <dl className="about-facts-list">
                  <div>
                    <dt>Nama Badan Usaha</dt>
                    <dd>PT. Hilya Fatiyah Rachmat</dd>
                  </div>
                  <div>
                    <dt>Nama Brand</dt>
                    <dd>HIFARA Rental Mobil VIP</dd>
                  </div>
                  <div>
                    <dt>Fokus Armada</dt>
                    <dd>Toyota Alphard &amp; Toyota Hiace Premio VIP</dd>
                  </div>
                  <div>
                    <dt>Standar Durasi</dt>
                    <dd>12 Jam / Hari (Termasuk Supir)</dd>
                  </div>
                  <div>
                    <dt>Basis Operasional</dt>
                    <dd>{companyAddr}</dd>
                  </div>
                  <div>
                    <dt>Email Resmi</dt>
                    <dd>{companyEmail}</dd>
                  </div>
                </dl>

                <div className="about-coverage-box">
                  <small>Jangkauan Area Layanan Utama</small>
                  <div className="tag-row">
                    {[
                      'Medan Kota',
                      'Bandara Kualanamu (KNO)',
                      'Binjai & Deli Serdang',
                      'Berastagi',
                      'Parapat & Danau Toba',
                      'Pulau Samosir',
                      'Pematangsiantar',
                      'Tebing Tinggi',
                      'Bandara Silangit',
                      'Bukit Lawang',
                    ].map((area) => (
                      <span className="tag-chip" key={area}>
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="about-map-col">
                <LocationMap
                  lat={Number(s?.map_lat || OFFICIAL_MAP_LAT)}
                  lng={Number(s?.map_lng || OFFICIAL_MAP_LNG)}
                  address={companyAddr}
                  phone={cleanWa}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 06. Mitra & CTA Kemitraan */}
        <section className="section partners-strip">
          <div className="wrap">
            <div className="partners-head">
              <span className="eyebrow" style={{ marginBottom: 4 }}>
                06 / Kepercayaan Mitra &amp; Klien
              </span>
              <p style={{ marginBottom: 0 }}>
                Dipercaya korporat, jaringan hotel, wedding organizer, dan penyelenggara event di Sumatera Utara
              </p>
            </div>
            <PartnerMarquee partners={itemsPartner} />
          </div>
        </section>

        <section className="section" style={{ paddingTop: 12 }}>
          <div className="wrap">
            <div className="cta-banner cta-concierge">
              <div className="cta-concierge-copy">
                <span className="cta-live-pill">
                  <span className="wa-status-pulse" /> PT. Hilya Fatiyah Rachmat · Medan
                </span>
                <h2>Siap Bermitra atau Memesan Armada HIFARA?</h2>
                <p>
                  Pilih unit Alphard atau Hiace Premio secara langsung, atau hubungi tim admin
                  kami untuk penawaran perusahaan, pernikahan, dan perjalanan wisata.
                </p>
              </div>
              <div className="cta-concierge-actions">
                <Btn href="/booking" kind="gold btn-shine">
                  Booking Unit →
                </Btn>
                <a href={consultWaHref} target="_blank" rel="noreferrer" className="btn outline">
                  Chat WhatsApp Admin
                </a>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } else if (p === 'faq') {
    const dbContent = await list('content');
    const faqItems = buildFaqs(dbContent);
    const content = dbContent.find((x) => x.slug === 'faq');
    body = (
      <>
        <PageHero
          eyebrow="Pusat Bantuan"
          title="Pertanyaan yang Sering Diajukan"
          desc="Temukan jawaban cepat mengenai proses reservasi, penjemputan Kualanamu, pembayaran DP, hingga layanan korporat HIFARA Medan."
        />
        <section className="section">
          <div className="wrap">
            <FaqAccordion items={faqItems} />
            {content?.published && content.body && !content.body.includes('Bagaimana cara memesan?') && (
              <div className="card pre" style={{ maxWidth: 880, margin: '24px auto 0' }}>
                {content.body}
              </div>
            )}
          </div>
        </section>
      </>
    );
  } else if (['syarat-ketentuan', 'kebijakan-privasi', 'kebijakan-pembatalan'].includes(p)) {
    const content = await one('content', 'slug', p);
    const defaults: Record<string, { title: string; body: string }> = {
      'syarat-ketentuan': {
        title: 'Syarat dan Ketentuan Layanan',
        body: '1. Seluruh unit kendaraan HIFARA disewakan lengkap bersama supir profesional (tidak lepas kunci).\n2. Durasi sewa standar adalah 12 jam per hari. Untuk kebutuhan di luar durasi tersebut, silakan konsultasikan dengan admin kami.\n3. Ketersediaan unit dan penawaran harga dikonfirmasi langsung oleh tim admin HIFARA melalui WhatsApp sebelum jadwal dikunci.\n4. Biaya di luar sewa unit standar (seperti BBM, tol, parkir, tiket masuk wisata, serta akomodasi supir untuk perjalanan menginap luar kota) diinformasikan secara transparan saat konfirmasi.\n5. Demi kenyamanan bersama, seluruh kabin armada HIFARA merupakan area bebas asap rokok.',
      },
      'kebijakan-privasi': {
        title: 'Kebijakan Privasi',
        body: 'PT. Hilya Fatiyah Rachmat menghormati dan melindungi kerahasiaan data pribadi, informasi jadwal perjalanan, serta bukti transaksi pelanggan.\n\n1. Data akun digunakan khusus untuk operasional reservasi, penugasan supir, dan komunikasi layanan.\n2. Dokumen bukti transfer disimpan dalam penyimpanan privat dan hanya dapat diakses oleh pemilik akun serta admin berwenang.\n3. Kami tidak pernah memperjualbelikan atau membagikan data kontak maupun rencana perjalanan Anda kepada pihak ketiga yang tidak berkepentingan.',
      },
      'kebijakan-pembatalan': {
        title: 'Kebijakan Pembatalan & Pengembalian Dana',
        body: '1. Pengajuan pembatalan dilakukan langsung melalui Portal Pelanggan pada halaman detail reservasi.\n2. Setelah pembatalan disetujui oleh tim admin, slot kendaraan akan dilepas secara otomatis.\n3. Apabila terdapat pengembalian dana (refund) sesuai ketentuan yang berlaku, proses transfer dilakukan oleh tim keuangan PT. Hilya Fatiyah Rachmat dan dicatat secara transparan pada riwayat transaksi akun Anda.',
      },
    };
    const fallback = defaults[p];
    const useDbBody =
      content?.published &&
      content.body &&
      !content.body.includes('kebijakan resmi belum disetujui') &&
      !content.body.includes('ketentuan resmi belum ditetapkan');

    body = (
      <>
        <PageHero eyebrow="Informasi Legal" title={content?.published ? content.title : fallback.title} />
        <section className="section">
          <div className="wrap">
            <div className="card pre" style={{ maxWidth: 860, marginInline: 'auto' }}>
              {useDbBody ? content.body : fallback.body}
            </div>
          </div>
        </section>
      </>
    );
  } else {
    notFound();
  }

  return <PublicLayout notice={val(q, 'pesan')}>{body}</PublicLayout>;
}

function bookingStatus(b: Row) {
  return b.status === 'menunggu_dp' && b.hold_until && new Date(b.hold_until).getTime() <= Date.now()
    ? 'kedaluwarsa'
    : b.status;
}

function formatPeriodWib(period: unknown): string {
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

function BookingTable({ items, admin = false }: { items: Row[]; admin?: boolean }) {
  return (
    <DataTable
      heads={['Kode', 'Armada / Tujuan', 'Jadwal mulai', 'Status', 'Total']}
      items={items.map((b) => [
        <Link key="code" href={admin ? '/admin/reservasi/' + b.id : '/akun/reservasi/' + b.code}>
          {b.code}
        </Link>,
        <>
          {b.snapshot?.fleet}
          <br />
          {b.destination}
          {(b.guest_name || b.snapshot?.guest_name) && (
            <div className="crud-row-sub">
              Tamu: {b.guest_name || b.snapshot?.guest_name} ({b.guest_phone || b.snapshot?.guest_phone})
            </div>
          )}
        </>,
        waktu(b.start_at),
        <Status key="status" value={bookingStatus(b)} />,
        rupiah(b.total),
      ])}
    />
  );
}

async function PaymentTable({ items, admin = false }: { items: Row[]; admin?: boolean }) {
  const s = await db();
  const links = await Promise.all(
    items.map(async (p) => {
      const { data } = await s.storage.from('proofs').createSignedUrl(p.proof_path, 120);
      return data?.signedUrl;
    })
  );
  return (
    <DataTable
      heads={['Tanggal', 'Nominal', 'Status', 'Bukti', ...(admin ? ['Tindakan'] : [])]}
      items={items.map((p, i) => [
        waktu(p.created_at),
        rupiah(p.amount),
        <>
          <Status value={p.status} />
          <p>{p.note}</p>
        </>,
        links[i] ? (
          <a href={links[i]} target="_blank" rel="noreferrer">
            Lihat bukti
          </a>
        ) : (
          'Tidak tersedia'
        ),
        ...(admin
          ? [
              p.status === 'menunggu' ? (
                <form className="form" action={adminAction}>
                  <Hidden name="mode" value="verify" />
                  <Hidden name="id" value={p.id} />
                  <Hidden name="back" value="/admin/pembayaran" />
                  <Input name="decision" label="Keputusan" type="select">
                    <option value="accept">Terima</option>
                    <option value="reject">Tolak</option>
                  </Input>
                  <Input name="note" label="Catatan" />
                  <button>Simpan verifikasi</button>
                </form>
              ) : (
                'Sudah diperiksa'
              ),
            ]
          : []),
      ])}
    />
  );
}

async function Detail({ b, admin = false }: { b: Row; admin?: boolean }) {
  const s = await db();
  const [{ data: pay }, { data: refunds }, { data: fleetRow }, config, invBundle] = await Promise.all([
    s.from('payments').select('*').eq('booking_id', b.id).order('created_at', { ascending: false }),
    s.from('refunds').select('*').eq('booking_id', b.id),
    b.fleet_id ? s.from('fleet').select('*').eq('id', b.fleet_id).maybeSingle() : Promise.resolve({ data: null }),
    settings(),
    admin ? loadOrBuildInvoiceByCode(String(b.code)) : Promise.resolve(null),
  ]);

  const paid = (pay || []).filter((x) => x.status === 'diterima').reduce((t, x) => t + Number(x.amount), 0);
  const pending = (pay || []).filter((x) => x.status === 'menunggu').reduce((t, x) => t + Number(x.amount), 0);
  const refunded = (refunds || []).reduce((t, x) => t + Number(x.amount), 0);
  const status = bookingStatus(b);
  const back = '/admin/reservasi/' + b.id;
  const currentDpPct =
    invBundle?.invoice.dpPercent ??
    (b.dp_percent !== undefined && b.dp_percent !== null
      ? Number(b.dp_percent)
      : Number(b.total) > 0 && Number(b.dp) > 0
      ? Math.max(0, Math.min(100, Math.round((Number(b.dp) / Number(b.total)) * 100)))
      : INVOICE_COMPANY.defaultDpPercent);
  const invWaShareUrl = invBundle ? buildInvoiceShareWaUrl(invBundle.invoice) : '';
  const parsedNotes = extractRentalTypeFromNotes(String(b.notes || ''));

  const unitPhoto = (() => {
    if (fleetRow) return enrichFleetRow(fleetRow as Row).image;
    const nameLower = String(b.snapshot?.fleet || '').toLowerCase();
    const matched = showcaseVehicles.find(
      (v) =>
        nameLower.includes(v.name.toLowerCase()) ||
        (nameLower.includes('hiace') && v.category === 'vip-van') ||
        (nameLower.includes('pearl') && v.slug.includes('pearl'))
    );
    return matched?.image || '/images/hero-alphard.jpg';
  })();

  if (admin) {
    const crewList = ['terkonfirmasi', 'berlangsung'].includes(status)
      ? (await list('crew')).filter((x) => x.active)
      : [];

    return (
      <div className="detail-cockpit-wrap">
        <div className="detail-top-bar">
          <div className="detail-top-left">
            <Link href="/admin/reservasi" className="btn light btn-sm">
              ← Reservasi
            </Link>
            <h1>{b.code}</h1>
            <Status value={status} />
          </div>
        </div>

        {b.cancel_requested && <div className="alert">Pelanggan meminta pembatalan reservasi ini.</div>}

        <div className="detail-cockpit-grid">
          {/* LEFT 62%: UNIT PHOTO + COMPACT TRIP SUMMARY + METRICS + PAYMENTS */}
          <div className="detail-col-main">
            <div className="card detail-unit-card">
              <div className="detail-unit-hero">
                <div className="detail-unit-thumb">
                  <img src={unitPhoto} alt={String(b.snapshot?.fleet || 'Unit Armada HIFARA')} />
                </div>
                <div className="detail-unit-meta">
                  <h2>{b.snapshot?.fleet || 'Armada HIFARA'}</h2>
                  <div className="detail-unit-sub">
                    {b.snapshot?.package} · <strong>{b.passengers} Penumpang</strong>
                  </div>
                  {(b.guest_name || b.snapshot?.guest_name) && (
                    <div className="detail-guest-strip">
                      <strong>{b.guest_name || b.snapshot?.guest_name}</strong>
                      <span>·</span>
                      <a
                        href={'https://wa.me/' + String(b.guest_phone || b.snapshot?.guest_phone || '').replace(/\D/g, '')}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {b.guest_phone || b.snapshot?.guest_phone}
                      </a>
                      {(b.guest_email || b.snapshot?.guest_email) && (
                        <>
                          <span>·</span>
                          <span>{b.guest_email || b.snapshot?.guest_email}</span>
                        </>
                      )}
                    </div>
                  )}
                  <div className="detail-kv-grid">
                    <div>
                      <small>Jenis Penyewaan</small>
                      <strong>
                        {parsedNotes.rentalType}
                        {parsedNotes.businessName ? ` · ${parsedNotes.businessName}` : ''}
                      </strong>
                    </div>
                    <div>
                      <small>Jadwal Sewa</small>
                      <strong>
                        {waktu(b.start_at)} – {waktu(b.end_at)}
                      </strong>
                    </div>
                    <div>
                      <small>Penjemputan</small>
                      <strong>{b.pickup}</strong>
                    </div>
                    <div>
                      <small>Tujuan Perjalanan</small>
                      <strong>{b.destination}</strong>
                    </div>
                    <div className="detail-kv-span2">
                      <small>Catatan</small>
                      <strong>{parsedNotes.cleanNotes || '—'}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="detail-metric-strip">
                {[
                  ['Total', b.total],
                  [`DP (${currentDpPct}%)`, b.dp],
                  ['Diterima', paid],
                  ['Verifikasi', pending],
                  ['Sisa', Math.max(0, Number(b.total) - paid)],
                  ['Refund', refunded],
                ].map(([t, v]) => (
                  <div className="detail-metric-chip" key={String(t)}>
                    <small>{t}</small>
                    <strong>{rupiah(v)}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="card detail-payments-card">
              <div className="dash-card-head" style={{ marginBottom: 8 }}>
                <h3 style={{ margin: 0 }}>Riwayat Pembayaran</h3>
                <small>{(pay || []).length} transaksi</small>
              </div>
              <PaymentTable items={pay || []} admin />
            </div>
          </div>

          {/* RIGHT 38%: INVOICE QUICK CARD + COMPACT ACTIONS (NO DP FORM HERE) */}
          <div className="detail-col-side">
            <div className="card detail-compact-card">
              <div className="dash-card-head" style={{ marginBottom: 8 }}>
                <div>
                  <h3 style={{ margin: 0 }}>
                    {invBundle ? invBundle.invoice.invoiceNumber : `Invoice ${b.code}`}
                  </h3>
                  <small>Atur DP custom, diskon, pajak &amp; cetak PDF di Studio Invoice</small>
                </div>
              </div>
              {invBundle && (
                <form action={adminAction} style={{ marginBottom: 10 }}>
                  <Hidden name="mode" value="toggle_invoice_forwarded" />
                  <Hidden name="code" value={b.code} />
                  <Hidden name="forwarded" value={invBundle.invoice.forwardedToCustomer ? '0' : '1'} />
                  <Hidden name="back" value={back} />
                  <button
                    type="submit"
                    className={`inv-list-check-btn ${invBundle.invoice.forwardedToCustomer ? 'is-checked' : ''}`}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <span className="inv-check-box" aria-hidden="true">
                      {invBundle.invoice.forwardedToCustomer ? '✓' : ''}
                    </span>
                    <span>
                      {invBundle.invoice.forwardedToCustomer
                        ? 'Sudah Diteruskan ke Customer'
                        : 'Tandai Sudah Diteruskan'}
                    </span>
                  </button>
                </form>
              )}
              <div className="detail-side-btns">
                <Btn href={'/admin/invoice/' + b.code} kind="gold btn-shine btn-sm">
                  Buka Studio Invoice
                </Btn>
                {invWaShareUrl && (
                  <a href={invWaShareUrl} target="_blank" rel="noopener noreferrer" className="btn wa-price-btn btn-sm">
                    Share WA
                  </a>
                )}
              </div>
            </div>

            {['menunggu_penawaran', 'penawaran_tersedia'].includes(status) && (
              <form className="card form detail-compact-card" action={adminAction}>
                <h3>Penawaran Harga</h3>
                <Hidden name="mode" value="offer" />
                <Hidden name="id" value={b.id} />
                <Hidden name="back" value={back} />
                <label>
                  Total Penawaran (Rupiah)
                  <CurrencyInput name="total" defaultValue={Number(b.total) || 0} required ariaLabel="Total penawaran" />
                </label>
                <button className="btn gold btn-shine btn-sm">Kirim Penawaran</button>
              </form>
            )}

            {['menunggu_penawaran', 'penawaran_tersedia', 'menunggu_dp', 'menunggu_verifikasi', 'terkonfirmasi', 'berlangsung'].includes(status) && (
              <form className="card form detail-compact-card" action={adminAction}>
                <h3>Ubah Status</h3>
                <Hidden name="mode" value="status" />
                <Hidden name="id" value={b.id} />
                <Hidden name="back" value={back} />
                <Input name="status" label="Status Baru" type="select">
                  {status === 'terkonfirmasi' && <option value="berlangsung">Perjalanan berlangsung</option>}
                  {status === 'berlangsung' ? (
                    <option value="selesai">Selesai</option>
                  ) : (
                    <option value="dibatalkan">Batalkan reservasi</option>
                  )}
                </Input>
                <Input name="confirm" type="checkbox" label="Pastikan perubahan status sudah benar." required />
                <button className="btn light btn-sm">Simpan Status</button>
              </form>
            )}

            {['terkonfirmasi', 'berlangsung'].includes(status) && (
              <form className="card form detail-compact-card" action={adminAction}>
                <h3>Tugaskan Pengemudi / Kru</h3>
                <Hidden name="mode" value="assign" />
                <Hidden name="id" value={b.id} />
                <Hidden name="back" value={back} />
                <Input name="crew" label="Pilih Kru" type="select" required>
                  <option value="">Pilih kru</option>
                  {crewList.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name} · {x.kind}
                    </option>
                  ))}
                </Input>
                <button className="btn light btn-sm">Simpan Penugasan</button>
              </form>
            )}

            {status === 'dibatalkan' && paid > refunded && (
              <form className="card form detail-compact-card" action={adminAction}>
                <h3>Catat Pengembalian Dana</h3>
                <Hidden name="mode" value="refund" />
                <Hidden name="id" value={b.id} />
                <Hidden name="back" value={back} />
                <label>
                  Nominal Pengembalian
                  <CurrencyInput name="amount" defaultValue={0} required ariaLabel="Nominal pengembalian" />
                </label>
                <Input name="note" label="Referensi transfer / alasan" required />
                <button className="btn gold btn-sm">Catat Refund</button>
              </form>
            )}

            <form className="card form detail-compact-card detail-danger-card" action={adminAction}>
              <h3>Hapus Reservasi</h3>
              <Hidden name="mode" value="booking_delete" />
              <Hidden name="id" value={b.id} />
              <Hidden name="back" value="/admin/reservasi" />
              <Input name="confirm_del" type="checkbox" label={`Konfirmasi hapus permanen ${b.code}`} required />
              <button type="submit" className="btn danger btn-sm">
                Hapus Permanen
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stack">
      <h1>{b.code}</h1>
      <div className="card">
        <div className="detail-unit-hero" style={{ marginBottom: 14 }}>
          <div className="detail-unit-thumb">
            <img src={unitPhoto} alt={String(b.snapshot?.fleet || 'Unit Armada HIFARA')} />
          </div>
          <div className="detail-unit-meta">
            <Status value={status} />
            {b.cancel_requested && <div className="alert">Permintaan pembatalan sedang ditinjau admin.</div>}
            <h2 style={{ marginTop: 6 }}>{b.snapshot?.fleet}</h2>
            <p style={{ marginBottom: 6 }}>
              {b.snapshot?.package} · {b.passengers} penumpang · <strong>{parsedNotes.rentalType}</strong>
              {parsedNotes.businessName ? ` (${parsedNotes.businessName})` : ''}
            </p>
            <p style={{ marginBottom: 4 }}>
              <strong>Jadwal:</strong> {waktu(b.start_at)} – {waktu(b.end_at)}
            </p>
            <p style={{ marginBottom: 4 }}>
              <strong>Rute:</strong> {b.pickup} → {b.destination}
            </p>
            {parsedNotes.cleanNotes && <p className="pre">{parsedNotes.cleanNotes}</p>}
          </div>
        </div>
        {b.hold_until && status === 'menunggu_dp' && <p>Batas pembayaran: {waktu(b.hold_until)}</p>}
        <div className="detail-metric-strip">
          {[
            ['Total', b.total],
            [`DP (${currentDpPct}%)`, b.dp],
            ['Diterima', paid],
            ['Verifikasi', pending],
            ['Sisa', Math.max(0, Number(b.total) - paid)],
            ['Refund', refunded],
          ].map(([t, v]) => (
            <div className="detail-metric-chip" key={String(t)}>
              <small>{t}</small>
              <strong>{rupiah(v)}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="grid">
          {status === 'penawaran_tersedia' && (
            <form className="form card" action={customerAction}>
              <Hidden name="mode" value="accept" />
              <Hidden name="id" value={b.id} />
              <Hidden name="code" value={b.code} />
              <h3>Penawaran tersedia</h3>
              <p>Terima penawaran untuk menahan jadwal jika masih tersedia.</p>
              <button className="btn gold">Terima penawaran</button>
            </form>
          )}
          {['menunggu_dp', 'terkonfirmasi', 'berlangsung', 'selesai'].includes(status) && b.total - paid - pending > 0 && (
            <form action={customerAction} className="card form">
              <h3>Ajukan pembayaran</h3>
              <p className="pre">{config?.bank_details || 'Rekening resmi belum dikonfigurasi. Jangan melakukan transfer.'}</p>
              <Hidden name="mode" value="payment" />
              <Hidden name="id" value={b.id} />
              <Hidden name="code" value={b.code} />
              <Input
                name="amount"
                label="Nominal transfer (Rp)"
                type="number"
                value={status === 'menunggu_dp' ? b.dp : b.total - paid - pending}
                required
              />
              <Input name="proof" label="Bukti transfer (JPG, PNG, PDF)" type="file" required />
              <button className="btn gold" disabled={!config?.bank_details}>
                Unggah bukti pembayaran
              </button>
            </form>
          )}
          {!b.cancel_requested &&
            ['menunggu_penawaran', 'penawaran_tersedia', 'menunggu_dp', 'menunggu_verifikasi', 'terkonfirmasi'].includes(status) && (
              <form className="form card" action={customerAction}>
                <h3>Perlu membatalkan?</h3>
                <p>Admin akan meninjau permintaan pembatalan.</p>
                <Hidden name="mode" value="cancel" />
                <Hidden name="id" value={b.id} />
                <Hidden name="code" value={b.code} />
                <button className="btn danger">Ajukan pembatalan</button>
              </form>
            )}
      </div>

      <h2>Riwayat pembayaran</h2>
      <PaymentTable items={pay || []} admin={false} />

      <h2>Dokumen Invoice</h2>
      <div className="card">
        <p style={{ marginBottom: 12 }}>
          Total: <strong>{rupiah(b.total)}</strong> · DP ({currentDpPct}%):{' '}
          <strong>{rupiah(b.dp)}</strong> · Diterima: <strong>{rupiah(paid)}</strong> · Sisa:{' '}
          <strong>{rupiah(Math.max(0, Number(b.total) - paid))}</strong>
        </p>
        <div className="actions">
          <Btn href={'/akun/invoice/' + b.code} kind="gold btn-shine">
            Lihat &amp; Download Invoice PDF
          </Btn>
        </div>
      </div>
    </div>
  );
}

async function Invoice({ code, admin = false }: { code: string; admin?: boolean }) {
  const [loaded, cfg] = await Promise.all([loadOrBuildInvoiceByCode(code), settings()]);
  if (!loaded) notFound();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hifara-web.vercel.app';
  return (
    <InvoiceStudio
      initialInvoice={loaded.invoice}
      companyAddress={cfg?.address || OFFICIAL_ADDRESS}
      siteUrl={siteUrl}
      admin={admin}
      backHref={admin ? '/admin/invoice' : '/akun/reservasi'}
      onSave={admin ? adminAction : undefined}
    />
  );
}

async function Customer({ path, q }: { path: string[]; q: Search }) {
  const a = await requireUser();
  if (a.profile?.role === 'admin') {
    redirect('/admin');
  }
  const p = path[1] || '';
  const id = path[2];
  let body: React.ReactNode;

  if (p === 'booking') {
    const [dbFleet, cfg] = await Promise.all([list('fleet'), settings()]);
    const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
    const cleanWa = resolveAdminWa(cfg?.phone);
    body = (
      <>
        <div className="user-banner">
          <div>
            <span className="eyebrow">Booking Unit · Pelanggan VIP</span>
            <h1>Pilih Armada Toyota Alphard &amp; Hiace Premio</h1>
            <p style={{ marginBottom: 0 }}>
              Pilih unit di bawah ini untuk langsung membuka formulir booking unit (standar 12 jam/hari) dengan data akun Anda terisi otomatis.
            </p>
          </div>
        </div>
        <FleetCatalog vehicles={vehicles} showFilter waPhone={cleanWa} />
      </>
    );
  } else if (p === 'reservasi' && id) {
    const b = await one('bookings', 'code', id);
    if (!b || b.customer_id !== a.user.id) notFound();
    body = <Detail b={b} />;
  } else if (p === 'invoice' && id) {
    const b = await one('bookings', 'code', id);
    if (!b || b.customer_id !== a.user.id) notFound();
    body = <Invoice code={id} />;
  } else if (['', 'reservasi', 'penawaran'].includes(p)) {
    const bs = (await list('bookings')).filter((x) => x.customer_id === a.user.id);
    const active = bs.filter((x) =>
      ['menunggu_dp', 'menunggu_verifikasi', 'terkonfirmasi', 'berlangsung'].includes(bookingStatus(x))
    );
    body = (
      <>
        <h1>
          {p === 'reservasi'
            ? 'Reservasi saya'
            : p === 'penawaran'
            ? 'Penawaran perjalanan'
            : 'Halo, ' + (a.profile?.name || 'pelanggan') + '!'}
        </h1>
        {!p && (
          <>
            <p>Kelola perjalanan, pembayaran dan informasi akun Anda.</p>
            <div className="grid">
              {[
                ['Reservasi aktif', active.length],
                ['Perjalanan selesai', bs.filter((x) => x.status === 'selesai').length],
                ['Penawaran tersedia', bs.filter((x) => x.status === 'penawaran_tersedia').length],
              ].map(([t, v]) => (
                <div className="card metric" key={String(t)}>
                  <small>{t}</small>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          </>
        )}
        <div className="actions">
          <Btn href="/akun/booking" kind="gold btn-shine">
            + Booking Perjalanan Baru
          </Btn>
          <Btn href="/armada" kind="light">
            Jelajahi Katalog Mobil
          </Btn>
        </div>
        <section className="section">
          <BookingTable
            items={
              p === 'penawaran'
                ? bs.filter((x) => ['menunggu_penawaran', 'penawaran_tersedia'].includes(x.status))
                : p
                ? bs
                : bs.slice(0, 5)
            }
          />
        </section>
      </>
    );
  } else if (p === 'pembayaran') {
    body = (
      <>
        <h1>Pembayaran saya</h1>
        <PaymentTable items={(await list('payments')).filter((x) => x.customer_id === a.user.id)} />
        <p>Unggah bukti baru melalui detail reservasi.</p>
      </>
    );
  } else if (p === 'notifikasi') {
    const notes = await list('notifications');
    body = (
      <>
        <h1>Notifikasi</h1>
        <div className="stack">
          {notes.map((x) => (
            <div className="card" key={x.id}>
              <p>{x.message}</p>
              <small>{waktu(x.created_at)}</small>
            </div>
          ))}
        </div>
        {!notes.length && <Empty />}
      </>
    );
  } else if (p === 'profil') {
    body = (
      <>
        <h1>Profil akun</h1>
        <form className="form card" action={customerAction}>
          <Hidden name="mode" value="profile" />
          <p>Email: {a.user.email}</p>
          <Input name="name" label="Nama lengkap" value={a.profile?.name} required />
          <Input name="phone" label="WhatsApp" type="tel" value={a.profile?.phone} required />
          <button className="btn gold">Simpan profil</button>
          <Link href="/atur-ulang-kata-sandi">Ubah kata sandi</Link>
        </form>
      </>
    );
  } else if (p === 'bantuan') {
    body = (
      <>
        <h1>Bantuan pelanggan</h1>
        <form className="form card" action={customerAction}>
          <Hidden name="mode" value="inquiry" />
          <Input
            name="message"
            label="Pertanyaan atau permintaan perubahan jadwal (sertakan kode reservasi)"
            type="textarea"
            required
          />
          <button className="btn gold">Kirim pesan</button>
        </form>
        <section className="section">
          <h2>Riwayat pesan</h2>
          <DataTable
            heads={['Pesan', 'Tanggal', 'Status']}
            items={(await list('inquiries'))
              .filter((x) => x.customer_id === a.user.id)
              .map((x) => [x.message, waktu(x.created_at), <Status key="s" value={x.status} />])}
          />
        </section>
      </>
    );
  } else {
    notFound();
  }

  return (
    <Portal admin={false} section={p} notice={val(q, 'pesan')}>
      {body}
    </Portal>
  );
}

function ModuleForm({ page, data }: { page: string; data?: Row }) {
  const m = modules[page];
  const hasGroups = m.fields.some((f) => f.group);
  const groupNames = hasGroups
    ? Array.from(new Set(m.fields.map((f) => f.group || 'Umum')))
    : [''];

  const SOCIAL_PLATFORM_MAP: Record<string, 'instagram' | 'tiktok' | 'facebook' | 'youtube'> = {
    instagram_url: 'instagram',
    tiktok_url: 'tiktok',
    facebook_url: 'facebook',
    youtube_url: 'youtube',
  };

  const renderField = (f: Field) => {
    if (page === 'pengaturan' && (f.name === 'map_lat' || f.name === 'map_lng')) {
      return null;
    }
    if (page === 'pengaturan' && f.name === 'address') {
      return (
        <div key={f.name} className="field-span-2">
          <OfficeMapPickerField
            defaultAddress={String(data?.address || '')}
            defaultLat={Number(data?.map_lat)}
            defaultLng={Number(data?.map_lng)}
          />
        </div>
      );
    }
    if (page === 'pengaturan' && SOCIAL_PLATFORM_MAP[f.name]) {
      return (
        <div key={f.name}>
          <SocialUsernameField
            name={f.name}
            platform={SOCIAL_PLATFORM_MAP[f.name]}
            defaultValue={String(data?.[f.name] || '')}
          />
        </div>
      );
    }
    return (
      <div key={f.name} className={f.span === 2 || f.name === 'image_url' ? 'field-span-2' : ''}>
        {f.name === 'image_url' ? (
          <ImageDropField
            name={f.name}
            label="Foto / Gambar (Tarik & Lepas atau Pilih Preset)"
            defaultValue={data?.[f.name] || ''}
          />
        ) : (
          <Input
            name={f.name}
            label={f.label}
            type={f.type}
            value={data?.[f.name]}
            required={f.required}
            placeholder={f.placeholder}
          />
        )}
      </div>
    );
  };

  return (
    <div className="module-form-shell">
      <form className="form card admin-compact-card" action={adminAction}>
        <div className="dash-card-head" style={{ marginBottom: 4 }}>
          <div>
            <h3>{data ? 'Perbarui ' + m.title : 'Tambah ' + m.title + ' Baru'}</h3>
            <small>{m.subtitle}</small>
          </div>
        </div>
        <Hidden name="mode" value="save" />
        <Hidden name="page" value={page} />
        <Hidden name="id" value={data?.id} />
        <Hidden name="back" value={'/admin/' + page} />

        {hasGroups ? (
          <div className="settings-groups">
            {groupNames.map((gName) => (
              <fieldset className="settings-fieldset" key={gName}>
                <legend>{gName}</legend>
                <div className="admin-form-grid">
                  {m.fields.filter((f) => (f.group || 'Umum') === gName).map(renderField)}
                </div>
              </fieldset>
            ))}
          </div>
        ) : (
          <div className="admin-form-grid">{m.fields.map(renderField)}</div>
        )}

        <div className="admin-form-actions">
          <button className="btn gold btn-shine" type="submit">
            {data ? 'Simpan Perubahan' : '+ Tambah ke Database'}
          </button>
        </div>
      </form>

      {data && m.canDelete && (
        <form action={adminAction} className="delete-bar">
          <Hidden name="mode" value="delete" />
          <Hidden name="page" value={page} />
          <Hidden name="id" value={data.id} />
          <Hidden name="back" value={'/admin/' + page} />
          <small>Hapus permanen item ini dari database Supabase:</small>
          <button type="submit" className="btn danger btn-sm">
            Hapus Data
          </button>
        </form>
      )}
    </div>
  );
}

async function Admin({ path, q }: { path: string[]; q: Search }) {
  await requireAdmin();
  const p = path[1] || '';
  const id = path[2];
  let body: React.ReactNode;

  if (modules[p]) {
    const m = modules[p];
    const rawItems = await list(m.table);
    const items =
      p === 'konten'
        ? rawItems.filter((x) => {
            const sl = String(x.slug || '');
            return sl !== 'site-config-ext' && !sl.startsWith('inv-');
          })
        : rawItems;
    const mergedSettings = p === 'pengaturan' ? await settings() : null;
    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>{m.title}</h1>
            <p style={{ marginBottom: 0 }}>{m.subtitle}</p>
          </div>
        </div>
        {p === 'pengaturan' ? (
          mergedSettings || items[0] ? (
            <ModuleForm page={p} data={mergedSettings || items[0]} />
          ) : (
            <Empty>Jalankan migrasi database terlebih dahulu.</Empty>
          )
        ) : (
          <AdminCrudManager
            page={p}
            title={m.title}
            subtitle={m.subtitle}
            fields={m.fields}
            canDelete={m.canDelete}
            items={items}
            action={adminAction}
          />
        )}
      </>
    );
  } else if (p === 'reservasi' && id) {
    const b = await one('bookings', 'id', id);
    if (!b) notFound();
    body = <Detail b={b} admin />;
  } else if (p === 'invoice' && id) {
    body = <Invoice code={id} admin />;
  } else if (p === '' || p === 'laporan') {
    const [bookings, payments, refunds, fleet, savedInvoices, rawRequests] = await Promise.all([
      list('bookings'),
      list('payments'),
      list('refunds'),
      list('fleet'),
      listAllSavedInvoices(),
      safeBookingRequests(),
    ]);
    const rawMonth = val(q, 'month');
    const month = /^\d{4}-\d{2}$/.test(rawMonth) ? rawMonth : '';
    const from = month ? '' : val(q, 'from');
    const to = month ? '' : val(q, 'to');

    let effFrom = from;
    let effTo = to;
    if (month) {
      const [yy, mm] = month.split('-').map(Number);
      const lastDay = new Date(yy, mm, 0).getDate();
      effFrom = `${month}-01`;
      effTo = `${month}-${String(lastDay).padStart(2, '0')}`;
    }

    const isFiltered = Boolean(effFrom || effTo);
    const toJakartaYmd = (iso: string) =>
      new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });

    const filter = (x: Row) => {
      const d = toJakartaYmd(x.created_at);
      return (!effFrom || d >= effFrom) && (!effTo || d <= effTo);
    };
    const bs = bookings.filter(filter);
    const ps = payments.filter(filter);
    const rs = refunds.filter(filter);
    const returned = rs.reduce((t, x) => t + Number(x.amount), 0);

    // Hitung total pemasukan (DP + Pelunasan) terintegrasi dari Portal Payments & Studio Invoice/Pembayaran
    const portalPaidByBooking: Record<string, number> = {};
    for (const py of ps) {
      if (py.status !== 'diterima') continue;
      const bid = String(py.booking_id);
      portalPaidByBooking[bid] = (portalPaidByBooking[bid] || 0) + Number(py.amount || 0);
    }

    const handledCodes = new Set<string>();
    let totalReceivedUnified = 0;
    let totalOutstandingUnified = 0;

    for (const b of bs) {
      const code = String(b.code || '');
      handledCodes.add(code);
      const saved = savedInvoices[code];
      const portalPaid = portalPaidByBooking[String(b.id)] || 0;
      const invTotals = saved ? calcInvoiceTotals(saved) : null;
      const effectivePaid = Math.max(portalPaid, invTotals ? invTotals.paidAmount : 0);
      const effectiveTotal = invTotals && invTotals.grandTotal > 0 ? invTotals.grandTotal : Number(b.total || 0);
      totalReceivedUnified += effectivePaid;
      if (
        ['menunggu_dp', 'menunggu_verifikasi', 'terkonfirmasi', 'berlangsung', 'selesai'].includes(
          bookingStatus(b)
        )
      ) {
        totalOutstandingUnified += Math.max(0, effectiveTotal - effectivePaid);
      }
    }

    // Tambahkan pemasukan & sisa tagihan dari invoice permintaan booking WA (yang di luar tabel bookings)
    for (const [code, inv] of Object.entries(savedInvoices)) {
      if (handledCodes.has(code)) continue;
      const invDate = inv.paymentUpdatedAt
        ? toJakartaYmd(inv.paymentUpdatedAt)
        : inv.invoiceDate || '';
      if (effFrom && invDate && invDate < effFrom) continue;
      if (effTo && invDate && invDate > effTo) continue;
      const t = calcInvoiceTotals(inv);
      totalReceivedUnified += t.paidAmount;
      totalOutstandingUnified += t.totalPayment;
    }

    const received = totalReceivedUnified;
    const outstanding = totalOutstandingUnified;
    const unpaidInvoiceCount = Object.values(savedInvoices).filter((inv) => {
      const t = calcInvoiceTotals(inv);
      return t.grandTotal > 0 && t.totalPayment > 0;
    }).length;
    const totalBookingsDisplay = bs.length + rawRequests.filter((r) => filter({ created_at: r.created_at })).length;
    const counts = Object.entries(
      bs.reduce((a: Record<string, number>, b) => {
        const k = bookingStatus(b);
        a[k] = (a[k] || 0) + 1;
        return a;
      }, {})
    );

    // Build 7-point trend series adaptive to selected month or custom range
    const dayFormatter = new Intl.DateTimeFormat('id-ID', { weekday: 'short', timeZone: 'Asia/Jakarta' });
    const shortDateFormatter = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      timeZone: 'Asia/Jakarta',
    });
    const seriesLabels: string[] = [];
    const bookingSeries: number[] = [];
    const paymentSeries: number[] = [];

    if (effFrom && effTo && effFrom <= effTo) {
      const startDt = new Date(`${effFrom}T00:00:00+07:00`);
      const endDt = new Date(`${effTo}T23:59:59+07:00`);
      const totalDays = Math.max(1, Math.round((endDt.getTime() - startDt.getTime()) / 86400000));
      const buckets = Math.min(7, totalDays);
      const stepMs = (endDt.getTime() - startDt.getTime()) / buckets;

      for (let i = 0; i < buckets; i++) {
        const bStart = new Date(startDt.getTime() + i * stepMs);
        const bEnd = new Date(startDt.getTime() + (i + 1) * stepMs);
        const kStart = toJakartaYmd(bStart.toISOString());
        const kEnd = toJakartaYmd(new Date(bEnd.getTime() - 1000).toISOString());
        seriesLabels.push(
          kStart === kEnd
            ? shortDateFormatter.format(bStart)
            : `${bStart.getDate()}-${new Date(bEnd.getTime() - 1000).getDate()}`
        );
        bookingSeries.push(
          bs.filter((b) => {
            const d = toJakartaYmd(b.created_at);
            return d >= kStart && d <= kEnd;
          }).length
        );
        paymentSeries.push(
          ps.filter((x) => {
            const d = toJakartaYmd(x.created_at);
            return d >= kStart && d <= kEnd;
          }).length
        );
      }
    } else {
      const now = Date.now();
      const last7Keys: string[] = [];
      for (let i = 6; i >= 0; i--) {
        const dt = new Date(now - i * 86400000);
        last7Keys.push(toJakartaYmd(dt.toISOString()));
        seriesLabels.push(dayFormatter.format(dt));
      }
      last7Keys.forEach((k) => {
        bookingSeries.push(bs.filter((b) => toJakartaYmd(b.created_at) === k).length);
        paymentSeries.push(ps.filter((x) => toJakartaYmd(x.created_at) === k).length);
      });
    }

    // Build 6-month bar series anchored to selected month/end date or today
    const monthFormatter = new Intl.DateTimeFormat('id-ID', { month: 'short', timeZone: 'Asia/Jakarta' });
    const monthKeys: string[] = [];
    const monthLabels: string[] = [];
    const anchorDate = month
      ? new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)) - 1, 1)
      : effTo
      ? new Date(`${effTo}T12:00:00+07:00`)
      : new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(anchorDate.getFullYear(), anchorDate.getMonth() - i, 1);
      monthKeys.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
      monthLabels.push(monthFormatter.format(d));
    }
    const monthCounts = monthKeys.map(
      (mk) => bookings.filter((b) => toJakartaYmd(b.created_at).startsWith(mk)).length
    );

    const palette = ['#34d399', '#38bdf8', '#f0cf70', '#fb7185', '#a78bfa', '#f97316'];
    const statusSegments = counts.map(([k, v], i) => ({
      label: label(k),
      value: v,
      color: palette[i % palette.length],
    }));

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>{p === 'laporan' ? 'Laporan & Analitik Bisnis' : 'Ringkasan Bisnis HIFARA'}</h1>
            <p style={{ marginBottom: 0 }}>
              Pemantauan real-time transaksi, armada, dan antrean verifikasi dari database Supabase.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Btn href="/admin/pembayaran" kind="light btn-sm">
              Kelola Pembayaran
            </Btn>
            <Btn href="/admin/reservasi" kind="gold btn-sm">
              + Kelola Reservasi
            </Btn>
          </div>
        </div>

        <AdminPeriodFilter
          basePath={p === 'laporan' ? '/admin/laporan' : '/admin'}
          activeMonth={month}
          activeFrom={from}
          activeTo={to}
          totalMatched={totalBookingsDisplay}
        />

        <AdminAnalytics
          receivedNet={Math.max(0, received - returned)}
          bookingCount={totalBookingsDisplay}
          outstanding={outstanding}
          activeFleet={fleet.filter((x) => x.active).length}
          pendingPayments={ps.filter((x) => x.status === 'menunggu').length + unpaidInvoiceCount}
          pendingQuotes={bs.filter((x) => x.status === 'menunggu_penawaran').length}
          cancelRequests={bs.filter((x) => x.cancel_requested).length}
          seriesLabels={seriesLabels}
          bookingSeries={bookingSeries}
          paymentSeries={paymentSeries}
          monthLabels={monthLabels}
          monthCounts={monthCounts}
          statusSegments={statusSegments}
        />

        <section className="section">
          <div className="dash-card-head" style={{ marginBottom: 12 }}>
            <div>
              <h2>Reservasi {isFiltered || p ? 'pada periode terpilih' : 'terbaru'}</h2>
              <small>Menampilkan {isFiltered || p ? bs.length : Math.min(bs.length, 8)} dari {bs.length} reservasi</small>
            </div>
            <Btn href="/admin/reservasi" kind="light btn-sm">
              Lihat Semua →
            </Btn>
          </div>
          <BookingTable items={isFiltered || p ? bs : bs.slice(0, 8)} admin />
        </section>
      </>
    );
  } else if (['reservasi', 'penawaran', 'invoice', 'refund'].includes(p)) {
    const [bs, rawReqs, savedInvoices] = await Promise.all([
      list('bookings'),
      p === 'reservasi' || p === 'invoice' ? safeBookingRequests() : Promise.resolve([] as Row[]),
      p === 'reservasi' || p === 'invoice'
        ? listAllSavedInvoices()
        : Promise.resolve({} as Record<string, InvoiceRecord>),
    ]);
    if (p === 'reservasi') {
      const reqItems: BookingRequestRow[] = rawReqs.map((r) => {
        const inv = savedInvoices[String(r.code || '')];
        return {
          booking_id: String(r.booking_id),
          code: String(r.code || ''),
          vehicle_name: String(r.vehicle_name || ''),
          vehicle_slug: String(r.vehicle_slug || ''),
          customer_name: String(r.customer_name || ''),
          customer_phone: String(r.customer_phone || ''),
          customer_email: String(r.customer_email || ''),
          pickup_location: String(r.pickup_location || ''),
          destination: String(r.destination || ''),
          start_date: String(r.start_date || ''),
          end_date: String(r.end_date || ''),
          start_time: String(r.start_time || ''),
          end_time: String(r.end_time || ''),
          additional_services: Array.isArray(r.additional_services)
            ? r.additional_services.map(String)
            : [],
          customer_notes: String(r.customer_notes || ''),
          status: String(r.status || 'Permintaan Baru'),
          created_label: waktu(r.created_at),
          invoiceNumber: inv?.invoiceNumber,
          invoiceForwarded: !!inv?.forwardedToCustomer,
        };
      });

      const bookingItems: BookingItem[] = bs.map((b) => {
        const st = bookingStatus(b);
        const inv = savedInvoices[String(b.code || '')];
        const dpPct =
          inv?.dpPercent ??
          (b.dp_percent !== undefined && b.dp_percent !== null
            ? Number(b.dp_percent)
            : Number(b.total) > 0 && Number(b.dp) > 0
            ? Math.round((Number(b.dp) / Number(b.total)) * 100)
            : INVOICE_COMPANY.defaultDpPercent);
        return {
          id: String(b.id),
          code: String(b.code || ''),
          fleet: String(b.snapshot?.fleet || 'Armada HIFARA'),
          packageName: String(b.snapshot?.package || 'Paket Rental'),
          destination: String(b.destination || '—'),
          pickup: String(b.pickup || '—'),
          startLabel: waktu(b.start_at),
          endLabel: waktu(b.end_at),
          status: st,
          statusLabel: label(st),
          totalLabel: rupiah(b.total),
          dpLabel: rupiah(b.dp),
          dpPercent: dpPct,
          invoiceNumber: inv?.invoiceNumber,
          invoiceForwarded: !!inv?.forwardedToCustomer,
          passengers: Number(b.passengers || 0),
          notes: String(b.notes || ''),
          guestName: String(b.guest_name || b.snapshot?.guest_name || ''),
          guestPhone: String(b.guest_phone || b.snapshot?.guest_phone || ''),
          cancelRequested: !!b.cancel_requested,
        };
      });
      body = (
        <div className="reservasi-workspace">
          <div className="dash-card-head reservasi-top-head">
            <div>
              <h1>Manajemen Reservasi &amp; Permintaan Booking</h1>
              <p style={{ marginBottom: 0 }}>
                Kelola permintaan WhatsApp dan reservasi terkonfirmasi secara ringkas dan terstruktur.
              </p>
            </div>
            <OfflineBookingTrigger modalSlot={<BookingForm q={q} admin />} />
          </div>
          <div className="reservasi-split-grid">
            <AdminRequestsBoard requests={reqItems} action={adminAction} />
            <AdminBookingsBoard items={bookingItems} action={adminAction} />
          </div>
        </div>
      );
    } else if (p === 'invoice') {
      const todayYmd = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
      const { data: allPays } = await (await db())
        .from('payments')
        .select('booking_id, amount')
        .eq('status', 'diterima');
      const paidByBooking: Record<string, number> = {};
      for (const py of allPays || []) {
        const bid = String(py.booking_id);
        paidByBooking[bid] = (paidByBooking[bid] || 0) + Number(py.amount || 0);
      }

      let autoSeq = Object.keys(savedInvoices).length;
      const invoiceRows: AdminInvoiceRow[] = [];

      for (const b of bs) {
        const code = String(b.code || '');
        const saved = savedInvoices[code];
        const total = Number(b.total || 0);
        const dpPct =
          saved?.dpPercent ??
          (b.dp_percent !== undefined && b.dp_percent !== null
            ? Number(b.dp_percent)
            : total > 0 && Number(b.dp) > 0
            ? Math.round((Number(b.dp) / total) * 100)
            : INVOICE_COMPANY.defaultDpPercent);
        const paidAmt = saved ? saved.paidAmount : paidByBooking[String(b.id)] || 0;
        const invNum = saved?.invoiceNumber || formatInvoiceNumber(todayYmd, ++autoSeq);
        const totals = saved
          ? calcInvoiceTotals(saved)
          : {
              grandTotal: total,
              dpAmount: Math.round((total * dpPct) / 100),
              totalPayment: Math.max(0, total - paidAmt),
              dpPct,
              paidAmount: paidAmt,
              paymentStatus: (total > 0 && paidAmt >= total
                ? 'LUNAS'
                : paidAmt > 0
                ? 'DP DITERIMA'
                : 'MENUNGGU PEMBAYARAN') as 'LUNAS' | 'DP DITERIMA' | 'MENUNGGU PEMBAYARAN',
            };
        const customerName =
          saved?.customerName ||
          String(b.guest_name || b.snapshot?.guest_name || 'Pelanggan Terdaftar');
        const customerPhone =
          saved?.customerPhone || String(b.guest_phone || b.snapshot?.guest_phone || '');
        const itemSummary = `${b.snapshot?.fleet || 'Armada HIFARA'} · ${b.destination || 'Medan'}`;

        invoiceRows.push({
          sourceType: 'booking',
          sourceCode: code,
          invoiceNumber: invNum,
          isSaved: !!saved,
          customerName,
          customerPhone,
          itemSummary,
          invoiceDate: saved?.invoiceDate || todayYmd,
          grandTotal: totals.grandTotal,
          totalPayment: totals.totalPayment,
          dpPercent: totals.dpPct,
          dpAmount: totals.dpAmount,
          paidAmount: totals.paidAmount,
          paymentStatus: totals.paymentStatus,
          forwarded: !!saved?.forwardedToCustomer,
          forwardedAtLabel: saved?.forwardedAt ? waktu(saved.forwardedAt) : '',
          waShareUrl: saved
            ? buildInvoiceShareWaUrl(saved)
            : buildInvoiceShareWaUrl({
                sourceType: 'booking',
                sourceCode: code,
                sourceId: String(b.id),
                invoiceNumber: invNum,
                invoiceDate: todayYmd,
                dueDate: todayYmd,
                customerName,
                customerPhone,
                billToAddress: String(b.pickup || 'Medan'),
                billToCity: 'Medan, Sumatera Utara',
                items: [{ id: '1', description: itemSummary, qty: 1, unit: 'hari', price: total }],
                dpPercent: dpPct,
                discountPercent: 0,
                taxPercent: 0,
                paidAmount: paidAmt,
                bankName: INVOICE_COMPANY.bankName,
                bankAccount: INVOICE_COMPANY.bankAccount,
                bankHolder: INVOICE_COMPANY.bankHolder,
                paymentTerms: '',
                notes: '',
                forwardedToCustomer: false,
                forwardedAt: null,
              }),
        });
      }

      for (const r of rawReqs) {
        const code = String(r.code || '');
        if (!code || invoiceRows.some((x) => x.sourceCode === code)) continue;
        const saved = savedInvoices[code];
        const invNum = saved?.invoiceNumber || formatInvoiceNumber(todayYmd, ++autoSeq);
        const totals = saved
          ? calcInvoiceTotals(saved)
          : {
              grandTotal: 0,
              dpAmount: 0,
              totalPayment: 0,
              dpPct: 20,
              paidAmount: 0,
              paymentStatus: 'MENUNGGU PEMBAYARAN' as const,
            };
        const customerName = saved?.customerName || String(r.customer_name || 'Pelanggan HIFARA');
        const customerPhone = saved?.customerPhone || String(r.customer_phone || '');
        const itemSummary = `${r.vehicle_name || 'Armada HIFARA'} · ${r.destination || 'Medan'}`;

        invoiceRows.push({
          sourceType: 'request',
          sourceCode: code,
          invoiceNumber: invNum,
          isSaved: !!saved,
          customerName,
          customerPhone,
          itemSummary,
          invoiceDate: saved?.invoiceDate || todayYmd,
          grandTotal: totals.grandTotal,
          totalPayment: totals.totalPayment,
          dpPercent: totals.dpPct,
          dpAmount: totals.dpAmount,
          paidAmount: totals.paidAmount,
          paymentStatus: totals.paymentStatus,
          forwarded: !!saved?.forwardedToCustomer,
          forwardedAtLabel: saved?.forwardedAt ? waktu(saved.forwardedAt) : '',
          waShareUrl: saved
            ? buildInvoiceShareWaUrl(saved)
            : buildInvoiceShareWaUrl({
                sourceType: 'request',
                sourceCode: code,
                sourceId: String(r.booking_id),
                invoiceNumber: invNum,
                invoiceDate: todayYmd,
                dueDate: String(r.start_date || todayYmd),
                customerName,
                customerPhone,
                billToAddress: String(r.pickup_location || 'Medan'),
                billToCity: 'Medan, Sumatera Utara',
                items: [{ id: '1', description: itemSummary, qty: 1, unit: 'hari', price: 0 }],
                dpPercent: 20,
                discountPercent: 0,
                taxPercent: 0,
                paidAmount: 0,
                bankName: INVOICE_COMPANY.bankName,
                bankAccount: INVOICE_COMPANY.bankAccount,
                bankHolder: INVOICE_COMPANY.bankHolder,
                paymentTerms: '',
                notes: '',
                forwardedToCustomer: false,
                forwardedAt: null,
              }),
        });
      }

      body = (
        <>
          <div className="dash-card-head" style={{ marginBottom: 10 }}>
            <div>
              <h1>Manajemen Invoice &amp; Cetak PDF</h1>
              <p style={{ marginBottom: 0 }}>
                Buat invoice, atur DP custom, download PDF, share WA customer, dan pantau status pembayaran.
              </p>
            </div>
            <Btn href="/admin/pembayaran" kind="gold btn-sm">
              Kelola Pembayaran →
            </Btn>
          </div>
          <AdminInvoicesBoard rows={invoiceRows} action={adminAction} />
        </>
      );
    } else {
      body = (
        <>
          <h1>{adminNav.find((x) => x[0] === p)?.[1]}</h1>
          <section className="section">
            <BookingTable
              items={bs.filter((x) =>
                p === 'penawaran'
                  ? ['menunggu_penawaran', 'penawaran_tersedia'].includes(x.status)
                  : p === 'refund'
                  ? x.status === 'dibatalkan'
                  : true
              )}
              admin
            />
          </section>
          {p === 'penawaran' && (
            <>
              <h2>Permintaan perusahaan dan kontak</h2>
              <DataTable
                heads={['Nama', 'Jenis', 'Permintaan', 'Status', 'Tindakan']}
                items={(await list('inquiries')).map((x) => [
                  x.name,
                  x.kind,
                  x.message,
                  <Status key="s" value={x.status} />,
                  x.status === 'baru' ? (
                    <form action={adminAction}>
                      <Hidden name="mode" value="inquiry" />
                      <Hidden name="id" value={x.id} />
                      <Hidden name="back" value="/admin/penawaran" />
                      <button>Tandai ditangani</button>
                    </form>
                  ) : (
                    'Ditangani'
                  ),
                ])}
              />
            </>
          )}
          {p === 'refund' && (
            <>
              <h2>Pengembalian dana tercatat</h2>
              <DataTable
                heads={['Reservasi', 'Nominal', 'Catatan', 'Tanggal']}
                items={(await list('refunds')).map((x) => [
                  <Link key="b" href={'/admin/reservasi/' + x.booking_id}>
                    Detail
                  </Link>,
                  rupiah(x.amount),
                  x.note,
                  waktu(x.created_at),
                ])}
              />
            </>
          )}
        </>
      );
    }
  } else if (p === 'pembayaran') {
    const [bs, rawReqs, savedInvoices, portalPayments] = await Promise.all([
      list('bookings'),
      safeBookingRequests(),
      listAllSavedInvoices(),
      list('payments'),
    ]);

    const todayYmd = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
    const portalPaidByBooking: Record<string, number> = {};
    for (const py of portalPayments) {
      if (py.status !== 'diterima') continue;
      const bid = String(py.booking_id);
      portalPaidByBooking[bid] = (portalPaidByBooking[bid] || 0) + Number(py.amount || 0);
    }

    let autoSeq = Object.keys(savedInvoices).length;
    const hubItems: PaymentHubItem[] = [];

    for (const b of bs) {
      const code = String(b.code || '');
      if (!code) continue;
      const saved = savedInvoices[code];
      const total = Number(b.total || 0);
      const dpPct =
        saved?.dpPercent ??
        (b.dp_percent !== undefined && b.dp_percent !== null
          ? Number(b.dp_percent)
          : total > 0 && Number(b.dp) > 0
          ? Math.round((Number(b.dp) / total) * 100)
          : INVOICE_COMPANY.defaultDpPercent);
      const portalPaid = portalPaidByBooking[String(b.id)] || 0;
      const invNum = saved?.invoiceNumber || formatInvoiceNumber(todayYmd, ++autoSeq);
      const parsed = extractRentalTypeFromNotes(String(b.notes || ''));
      const totals = saved
        ? calcInvoiceTotals({
            ...saved,
            paidAmount: Math.max(saved.paidAmount || 0, portalPaid),
          })
        : calcInvoiceTotals({
            items: [{ id: '1', description: '', qty: 1, unit: 'hari', price: total }],
            discountPercent: 0,
            taxPercent: 0,
            dpPercent: dpPct,
            paidAmount: portalPaid,
          });

      const startYmd =
        saved?.rentalStartDate ||
        (b.start_at
          ? new Date(b.start_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
          : todayYmd);
      const endYmd =
        saved?.rentalEndDate ||
        (b.end_at
          ? new Date(b.end_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
          : startYmd);

      hubItems.push({
        sourceType: 'booking',
        sourceCode: code,
        sourceId: String(b.id),
        invoiceNumber: invNum,
        customerName:
          saved?.customerName ||
          String(b.guest_name || b.snapshot?.guest_name || 'Pelanggan Terdaftar'),
        businessName: saved?.businessName || parsed.businessName,
        customerPhone:
          saved?.customerPhone || String(b.guest_phone || b.snapshot?.guest_phone || ''),
        rentalType: saved?.rentalType || parsed.rentalType,
        unitSummary: `${b.snapshot?.fleet || 'Armada HIFARA'} · ${b.destination || 'Medan'}`,
        rentalStartDate: startYmd,
        rentalEndDate: endYmd,
        grandTotal: totals.grandTotal,
        dpPercent: totals.dpPct,
        dpTarget: totals.dpAmount,
        dpPaid: totals.dpPaid,
        settlementPaid: totals.settlementPaid,
        totalPaid: totals.paidAmount,
        remaining: totals.totalPayment,
        paymentStatus: totals.paymentStatus,
        dpProofUrl: saved?.dpProofUrl || '',
        settlementProofUrl: saved?.settlementProofUrl || '',
        paymentNote: saved?.paymentNote || '',
        paymentUpdatedLabel: saved?.paymentUpdatedAt ? waktu(saved.paymentUpdatedAt) : '',
      });
    }

    for (const r of rawReqs) {
      const code = String(r.code || '');
      if (!code || hubItems.some((x) => x.sourceCode === code)) continue;
      const saved = savedInvoices[code];
      const invNum = saved?.invoiceNumber || formatInvoiceNumber(todayYmd, ++autoSeq);
      const parsed = extractRentalTypeFromNotes(String(r.customer_notes || ''));
      const totals = saved
        ? calcInvoiceTotals(saved)
        : calcInvoiceTotals({
            items: [{ id: '1', description: '', qty: 1, unit: 'hari', price: 0 }],
            discountPercent: 0,
            taxPercent: 0,
            dpPercent: 20,
            paidAmount: 0,
          });

      hubItems.push({
        sourceType: 'request',
        sourceCode: code,
        sourceId: String(r.booking_id),
        invoiceNumber: invNum,
        customerName: saved?.customerName || String(r.customer_name || 'Pelanggan HIFARA'),
        businessName: saved?.businessName || parsed.businessName,
        customerPhone: saved?.customerPhone || String(r.customer_phone || ''),
        rentalType: saved?.rentalType || parsed.rentalType,
        unitSummary: `${r.vehicle_name || 'Armada HIFARA'} · ${r.destination || 'Medan'}`,
        rentalStartDate: saved?.rentalStartDate || String(r.start_date || todayYmd),
        rentalEndDate: saved?.rentalEndDate || String(r.end_date || r.start_date || todayYmd),
        grandTotal: totals.grandTotal,
        dpPercent: totals.dpPct,
        dpTarget: totals.dpAmount,
        dpPaid: totals.dpPaid,
        settlementPaid: totals.settlementPaid,
        totalPaid: totals.paidAmount,
        remaining: totals.totalPayment,
        paymentStatus: totals.paymentStatus,
        dpProofUrl: saved?.dpProofUrl || '',
        settlementProofUrl: saved?.settlementProofUrl || '',
        paymentNote: saved?.paymentNote || '',
        paymentUpdatedLabel: saved?.paymentUpdatedAt ? waktu(saved.paymentUpdatedAt) : '',
      });
    }

    const pendingPortalCount = portalPayments.filter((x) => x.status === 'menunggu').length;

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 10 }}>
          <div>
            <h1>Kelola Pembayaran &amp; Rekap Pemasukan</h1>
            <p style={{ marginBottom: 0 }}>
              Kelola DP, pelunasan, upload bukti transfer, dan pantau total pemasukan terintegrasi dengan Invoice &amp; Dashboard.
            </p>
          </div>
          <Btn href="/admin/invoice" kind="light btn-sm">
            Daftar Invoice →
          </Btn>
        </div>
        <AdminPaymentsHub
          items={hubItems}
          action={adminAction}
          portalPendingCount={pendingPortalCount}
          portalVerificationSlot={
            portalPayments.length ? <PaymentTable items={portalPayments} admin /> : undefined
          }
        />
      </>
    );
  } else if (p === 'perawatan') {
    redirect('/admin/kalender');
  } else if (p === 'kalender') {
    const [fleet, rawSlots, cfg, crewRows, bookingRows, assignmentRows] = await Promise.all([
      list('fleet'),
      list('slots'),
      settings(),
      list('crew'),
      list('bookings'),
      list('assignments'),
    ]);
    const bufferMins = Number(cfg?.buffer_minutes ?? 120);
    const holdMins = Number(cfg?.hold_minutes ?? 120);
    const activeAllSlots = rawSlots.filter(
      (x) => x.active && (!x.expires_at || new Date(x.expires_at).getTime() > Date.now())
    );
    const slots = activeAllSlots;
    const bookedSlotsCount = activeAllSlots.filter((x) => !!x.booking_id).length;
    const opsBlockCount = activeAllSlots.filter((x) => !x.booking_id).length;
    const activeAssignments = assignmentRows.filter((x) => x.active);
    const fleetMap = new Map(fleet.map((f) => [String(f.id), enrichFleetRow(f)]));
    const crewMap = new Map(crewRows.map((c) => [String(c.id), c]));
    const bookingMap = new Map(bookingRows.map((b) => [String(b.id), b]));

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 12 }}>
          <div>
            <h1>Kalender &amp; Agenda Armada</h1>
            <p style={{ marginBottom: 0 }}>
              Pantau seluruh slot aktif, blokir operasional, dan penugasan kru dalam zona waktu WIB tanpa bentrok.
            </p>
          </div>
        </div>

        <div className="admin-mini-stats is-compact-4" style={{ marginBottom: 14 }}>
          <div className="dash-card admin-mini-stat">
            <small>Total Slot Aktif</small>
            <strong style={{ color: '#f0cf70' }}>{activeAllSlots.length}</strong>
          </div>
          <div className="dash-card admin-mini-stat">
            <small>Booking Terjadwal</small>
            <strong style={{ color: '#34d399' }}>{bookedSlotsCount}</strong>
          </div>
          <div className="dash-card admin-mini-stat">
            <small>Blokir Operasional</small>
            <strong style={{ color: '#fb923c' }}>{opsBlockCount}</strong>
          </div>
          <div className="dash-card admin-mini-stat">
            <small>Penugasan Kru Aktif</small>
            <strong style={{ color: '#38bdf8' }}>{activeAssignments.length}</strong>
          </div>
        </div>

        <div className="two">
          <form className="form card" action={adminAction}>
            <div className="dash-card-head" style={{ marginBottom: 4 }}>
              <div>
                <h3>Blokir Jadwal Kendaraan</h3>
                <small>Otomatis mengunci unit agar tidak bisa dipesan pada rentang waktu ini.</small>
              </div>
            </div>
            <Hidden name="mode" value="block" />
            <Hidden name="back" value="/admin/kalender" />
            <Input name="fleet" label="Pilih Armada" type="select" required>
              <option value="">— Pilih kendaraan —</option>
              {fleet.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name} ({x.capacity} Seat)
                </option>
              ))}
            </Input>
            <div className="two">
              <Input name="start" label="Mulai (WIB)" type="datetime-local" required />
              <Input name="end" label="Selesai (WIB)" type="datetime-local" required />
            </div>
            <Hidden name="kind" value="blokir" />
            <Input
              name="note"
              label="Catatan Jadwal"
              placeholder="Contoh: Blokir persiapan armada VIP / acara khusus"
            />
            <button className="btn gold btn-shine">+ Simpan Blokir Jadwal</button>
          </form>

          <div className="card rules-bento">
            <div className="dash-card-head" style={{ marginBottom: 4 }}>
              <div>
                <h3>Aturan &amp; Proteksi Jadwal</h3>
                <small>Ditegakkan otomatis di level database PostgreSQL</small>
              </div>
              <Btn href="/admin/pengaturan" kind="light btn-sm">
                Ubah Aturan
              </Btn>
            </div>

            <div className="rules-badges">
              <span className="rule-chip">✦ Anti-Bentrok Aktif</span>
              <span className="rule-chip">Jeda Persiapan: {bufferMins} Menit</span>
              <span className="rule-chip">Batas Hold DP: {holdMins} Menit</span>
            </div>

            <div className="rule-item">
              <div className="rule-ico">01</div>
              <div>
                <strong>Tolak Bentrok Otomatis</strong>
                <p>
                  Setiap reservasi baru maupun blokir perawatan/operasional yang beririsan pada
                  unit yang sama ditolak otomatis oleh database (exclusion constraint).
                </p>
              </div>
            </div>

            <div className="rule-item">
              <div className="rule-ico">02</div>
              <div>
                <strong>Pelepasan Slot Hold Kedaluwarsa</strong>
                <p>
                  Transaksi yang melewati batas waktu pembayaran DP ({holdMins} menit) otomatis
                  berstatus kedaluwarsa dan slotnya dibuka kembali bagi pelanggan baru.
                </p>
              </div>
            </div>

            <div className="rule-item">
              <div className="rule-ico">03</div>
              <div>
                <strong>Jeda Persiapan Pasca-Perjalanan</strong>
                <p>
                  Setiap perjalanan yang selesai otomatis memiliki jeda persiapan selama{' '}
                  <strong>{bufferMins} menit</strong> untuk pencucian, sterilisasi kabin, dan
                  inspeksi sebelum jadwal berikutnya.
                </p>
              </div>
            </div>

            <div className="rule-item">
              <div className="rule-ico">04</div>
              <div>
                <strong>Validasi Penugasan Kru</strong>
                <p>
                  Pengemudi dan kru dokumentasi juga dilindungi dari jadwal ganda pada rentang
                  waktu yang bertabrakan.
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="section" style={{ paddingBottom: 16 }}>
          <div className="dash-card-head" style={{ marginBottom: 14 }}>
            <div>
              <h2>Daftar Slot Jadwal Armada Aktif</h2>
              <small>{slots.length} slot aktif tercatat saat ini</small>
            </div>
          </div>
          <DataTable
            heads={['Armada', 'Rentang Waktu (WIB)', 'Jenis Slot', 'Catatan & Tindakan']}
            items={slots.map((x) => {
              const unit = fleetMap.get(String(x.fleet_id));
              const bRef = x.booking_id ? bookingMap.get(String(x.booking_id)) : null;
              const pillColor =
                x.kind === 'perawatan'
                  ? '#fb923c'
                  : x.booking_id
                  ? '#34d399'
                  : '#38bdf8';
              return [
                <div className="slot-fleet-cell" key="f">
                  {unit?.image && <img src={unit.image} alt={unit.name} className="slot-fleet-thumb" />}
                  <div>
                    <strong className="crud-row-title">{unit?.name || x.fleet_id}</strong>
                    {unit?.category && <div className="crud-row-sub">{unit.category}</div>}
                  </div>
                </div>,
                <div key="t">
                  <strong style={{ fontSize: 13 }}>{formatPeriodWib(x.period)}</strong>
                  {x.expires_at && (
                    <div className="crud-row-sub">Hold hingga: {waktu(x.expires_at)}</div>
                  )}
                </div>,
                <span
                  key="k"
                  className="cms-cat-pill"
                  style={{ borderColor: pillColor, color: pillColor }}
                >
                  {label(x.kind)}
                </span>,
                x.booking_id ? (
                  <div className="crud-row-actions" style={{ justifyContent: 'flex-start' }} key="r">
                    <Link href={'/admin/reservasi/' + x.booking_id} className="btn gold btn-sm">
                      {bRef?.code ? `Buka ${bRef.code}` : 'Buka Reservasi'} →
                    </Link>
                  </div>
                ) : (
                  <form className="slot-unblock-form" action={adminAction} key="u">
                    <Hidden name="mode" value="unblock" />
                    <Hidden name="id" value={x.id} />
                    <Hidden name="back" value={'/admin/' + p} />
                    {x.note && <div className="crud-row-sub" style={{ marginBottom: 6 }}>{x.note}</div>}
                    <div className="slot-unblock-row">
                      <label className="check" style={{ margin: 0 }}>
                        <input name="confirm" type="checkbox" required />
                        <span>Konfirmasi</span>
                      </label>
                      <button type="submit" className="btn danger btn-sm">
                        Buka Blokir
                      </button>
                    </div>
                  </form>
                ),
              ];
            })}
          />
        </section>

        {p === 'kalender' && (
          <section className="section" style={{ paddingTop: 10 }}>
            <div className="dash-card-head" style={{ marginBottom: 14 }}>
              <div>
                <h2>Penugasan Pengemudi &amp; Kru Aktif</h2>
                <small>Sinkron otomatis dari setiap reservasi yang ditugaskan.</small>
              </div>
              <Btn href="/admin/pengemudi-kru" kind="light btn-sm">
                Kelola Data Kru →
              </Btn>
            </div>
            <DataTable
              heads={['Kru / Pengemudi', 'Reservasi Terkait', 'Rentang Tugas (WIB)']}
              items={activeAssignments.map((x) => {
                const c = crewMap.get(String(x.crew_id));
                const b = bookingMap.get(String(x.booking_id));
                const initials = String(c?.name || 'KR')
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w: string) => w[0]?.toUpperCase() || '')
                  .join('');
                return [
                  <div className="slot-fleet-cell" key="c">
                    <div className="crew-avatar-badge">{initials}</div>
                    <div>
                      <strong className="crud-row-title">{c?.name || x.crew_id}</strong>
                      <div className="crud-row-sub">
                        {c?.kind || 'Kru HIFARA'}
                        {c?.phone ? ` · ${c.phone}` : ''}
                      </div>
                    </div>
                  </div>,
                  <div key="r">
                    <Link href={'/admin/reservasi/' + x.booking_id} className="crud-row-title">
                      {b?.code || 'Buka Reservasi'}
                    </Link>
                    {b?.destination && <div className="crud-row-sub">{b.destination}</div>}
                  </div>,
                  <span key="p" style={{ fontSize: 13 }}>
                    {formatPeriodWib(x.period)}
                  </span>,
                ];
              })}
            />
          </section>
        )}
      </>
    );
  } else if (p === 'pelanggan') {
    const items = (await list('profiles')).filter((x) => x.role === 'customer');
    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>Database Pelanggan</h1>
            <p style={{ marginBottom: 0 }}>
              Daftar akun pelanggan terdaftar di HIFARA Medan. Untuk tambah/edit/hapus akun, buka menu Pengguna &amp; Hak Akses.
            </p>
          </div>
          <Btn href="/admin/pengguna" kind="gold btn-sm">
            Kelola Pengguna →
          </Btn>
        </div>
        <DataTable
          heads={['Nama', 'WhatsApp', 'Peran', 'Tanggal Daftar']}
          items={items.map((x) => [
            x.name || '—',
            x.phone || '—',
            'Pelanggan',
            waktu(x.created_at),
          ])}
        />
      </>
    );
  } else if (p === 'pengguna') {
    const me = await requireAdmin();
    const s = await db();
    const rpcRes = await s.rpc('admin_list_users');
    let managedUsers: ManagedUser[] = [];
    let migrationReady = false;

    if (!rpcRes.error && Array.isArray(rpcRes.data)) {
      migrationReady = true;
      managedUsers = (rpcRes.data as Row[]).map((u) => ({
        id: String(u.id),
        email: String(u.email || ''),
        name: String(u.name || ''),
        phone: String(u.phone || ''),
        role: u.role === 'admin' ? 'admin' : 'customer',
        isMaster: Boolean(u.is_master),
        avatarUrl: String(u.avatar_url || ''),
        emailConfirmed: Boolean(u.email_confirmed),
        createdLabel: waktu(u.created_at),
      }));
    } else {
      const profiles = await list('profiles');
      const adminsSorted = profiles
        .filter((x) => x.role === 'admin')
        .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
      const fallbackMasterId = adminsSorted[0]?.id ? String(adminsSorted[0].id) : '';
      managedUsers = profiles.map((u) => ({
        id: String(u.id),
        email: u.id === me.user.id ? String(me.user.email || '') : '',
        name: String(u.name || ''),
        phone: String(u.phone || ''),
        role: u.role === 'admin' ? 'admin' : 'customer',
        isMaster: Boolean(u.is_master) || String(u.id) === fallbackMasterId,
        avatarUrl: String(u.avatar_url || ''),
        emailConfirmed: true,
        createdLabel: waktu(u.created_at),
      }));
    }

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>Pengguna &amp; Hak Akses</h1>
            <p style={{ marginBottom: 0 }}>
              Tambah akun pengguna baru, kelola peran admin/pelanggan, reset kata sandi, dan lindungi akun Admin Master.
            </p>
          </div>
        </div>
        <AdminUsersManager
          users={managedUsers}
          currentUserId={me.user.id}
          migrationReady={migrationReady}
          action={adminAction}
        />
      </>
    );
  } else if (p === 'profil') {
    const me = await requireAdmin();
    body = (
      <>
        <h1>Profil &amp; Foto Pengelola</h1>
        <p>Ubah nama tampilan, nomor WhatsApp, atau foto profil admin Anda di dashboard.</p>
        <div className="two">
          <div className="card" style={{ textAlign: 'center' }}>
            <img
              src={me.profile?.avatar_url || '/images/avatar-admin.jpg'}
              alt="Foto Profil Admin"
              className="admin-profile-preview"
            />
            <h3>{me.profile?.name || 'Admin HIFARA'}</h3>
            <p style={{ marginBottom: 8 }}>{me.user.email}</p>
            <span className="rule-chip">Administrator</span>
            <div className="actions" style={{ justifyContent: 'center', marginTop: 18 }}>
              <Btn href="/atur-ulang-kata-sandi" kind="light btn-sm">
                Ubah Kata Sandi
              </Btn>
            </div>
          </div>

          <form className="form card admin-compact-card" action={adminAction} encType="multipart/form-data">
            <h3>Perbarui Informasi Profil</h3>
            <Hidden name="mode" value="admin_profile" />
            <div className="admin-form-grid">
              <Input name="name" label="Nama Lengkap Admin" value={me.profile?.name} required />
              <Input name="phone" label="No. WhatsApp" type="tel" value={me.profile?.phone} />
              <div className="field-span-2">
                <AvatarCropField
                  name="avatar_url"
                  label="Foto Profil Admin (Crop 1:1 · Zoom & Geser)"
                  defaultValue={me.profile?.avatar_url || '/images/avatar-admin.jpg'}
                />
              </div>
            </div>
            <button className="btn gold btn-shine" type="submit">
              Simpan Profil Admin
            </button>
          </form>
        </div>
      </>
    );
  } else if (p === 'media') {
    const s = await db();
    const { data } = await s.storage.from('media').list('', {
      limit: 100,
      sortBy: { column: 'created_at', order: 'desc' },
    });
    const mediaItems = (data || [])
      .filter((x) => x.name !== '.emptyFolderPlaceholder')
      .map((x) => ({
        name: x.name,
        url: s.storage.from('media').getPublicUrl(x.name).data.publicUrl,
        createdAt: x.created_at || undefined,
      }));
    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>Galeri &amp; Media Library</h1>
            <p style={{ marginBottom: 0 }}>
              Unggah gambar dengan drag &amp; drop, pratinjau penuh, salin URL CDN sekali klik, dan kelola file storage Supabase.
            </p>
          </div>
        </div>
        <AdminMediaLibrary items={mediaItems} action={adminAction} />
      </>
    );
  } else if (p === 'audit') {
    body = (
      <>
        <h1>Riwayat audit</h1>
        <DataTable
          heads={['Tanggal', 'Tabel', 'Operasi', 'Aktor', 'Detail']}
          items={(await list('audit')).map((x) => [
            waktu(x.created_at),
            x.table_name,
            x.operation,
            x.actor || 'Sistem',
            <details key="d">
              <summary>Lihat perubahan</summary>
              <pre className="pre">
                {JSON.stringify({ sebelum: x.before_data, sesudah: x.after_data }, null, 2)}
              </pre>
            </details>,
          ])}
        />
      </>
    );
  } else {
    notFound();
  }

  return (
    <Portal admin section={p} notice={val(q, 'pesan')}>
      {body}
    </Portal>
  );
}

const PAGE_META: Record<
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

export async function generateMetadata({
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

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<Search>;
}) {
  const { path = [] } = await params;
  const q = await searchParams;
  if (path[0] === 'akun') return <Customer path={path} q={q} />;
  if (path[0] === 'admin' && path[1] !== 'masuk') return <Admin path={path} q={q} />;
  return <PublicPage path={path} q={q} />;
}
