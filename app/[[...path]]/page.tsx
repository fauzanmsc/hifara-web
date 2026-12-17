import Estimate from '../estimate';
import SiteHeader from '../components/SiteHeader';
import AlertModal from '../components/AlertModal';
import HeroSlider from '../components/HeroSlider';
import PortalShell, { type PortalAlertItem } from '../components/PortalShell';
import AdminAnalytics from '../components/AdminAnalytics';
import AdminPeriodFilter from '../components/AdminPeriodFilter';
import ImageDropField from '../components/ImageDropField';
import GoogleLoginButton from '../components/GoogleLoginButton';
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
  ['perawatan', 'Perawatan'],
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

function PageHero({
  eyebrow,
  title,
  desc,
  actions,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {desc && <p>{desc}</p>}
        {actions && <div className="actions">{actions}</div>}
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

async function settings() {
  return await one('settings', 'id', 'main');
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
  const mapped = dbPackages.map((p, i) => {
    const fallback = showcasePackages.find((s) => s.slug === p.slug) || showcasePackages[i % showcasePackages.length];
    return {
      slug: String(p.slug),
      name: String(p.name),
      badge: p.quote_only ? 'Penawaran Khusus' : fallback.badge,
      duration: p.quote_only ? 'Sesuai Itinerary (12 Jam/Hari)' : 'Standar 12 Jam / Hari · Chauffeur',
      quote_only: !!p.quote_only,
      description: p.description || fallback.description,
      features: fallback.features,
      image: imgs[i % imgs.length],
      dbId: String(p.id),
    };
  });
  const used = new Set(mapped.map((m) => m.slug));
  const extra = showcasePackages
    .filter((s) => !used.has(s.slug) && mapped.length < 3)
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
  if (!rows.length) return showcaseFaqs;
  return rows.map((r) => ({
    category: 'Informasi',
    q: String(r.title || ''),
    a: String(r.body || ''),
  }));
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

function SocialLinks({ s }: { s: Row | null }) {
  const links = [
    {
      name: 'Instagram',
      href: s?.instagram_url || 'https://instagram.com',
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
      href: s?.tiktok_url || 'https://tiktok.com',
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: s?.facebook_url || 'https://facebook.com',
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: s?.youtube_url || 'https://youtube.com',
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
          rel="noreferrer"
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
          <div className="grid">
            <div>
              <Brand theme="light" />
              <p>
                <strong>PT. Hilya Fatiyah Rachmat (Medan)</strong> — Layanan transportasi premium
                Toyota Alphard Executive &amp; Hiace Premio VIP untuk Medan, Bandara Kualanamu
                (KNO), Berastagi &amp; Danau Toba.
              </p>
              <p>{s?.address || 'Medan Kota, Sumatera Utara — Melayani Kualanamu & Seluruh Sumatera Utara.'}</p>
              {s?.phone && /^62\d{7,14}$/.test(s.phone) && (
                <a href={'https://wa.me/' + s.phone} target="_blank" rel="noreferrer">
                  WhatsApp Concierge Medan
                </a>
              )}
              {s?.email && <p>{s.email}</p>}
              <SocialLinks s={s} />
            </div>

            <div>
              <h3>Armada &amp; Layanan</h3>
              <Link href="/armada">Katalog Armada</Link>
              <Link href="/armada/toyota-alphard-hev-executive">Toyota Alphard HEV</Link>
              <Link href="/armada/toyota-hiace-premio-luxury-vip">Hiace Premio VIP 9 Seat</Link>
              <Link href="/paket-rental">Paket Rental</Link>
              <Link href="/dokumentasi">Layanan Dokumentasi</Link>
            </div>

            <div>
              <h3>Jelajahi</h3>
              <Link href="/galeri">Galeri Kabin &amp; Perjalanan</Link>
              <Link href="/perusahaan">Layanan Korporat</Link>
              <Link href="/tentang-kami">Tentang HIFARA</Link>
              <Link href="/faq">Pertanyaan Umum (FAQ)</Link>
              <Link href="/kontak">Hubungi &amp; Lokasi Medan</Link>
              <Link href="/lacak-reservasi">Lacak Reservasi</Link>
            </div>

            <div>
              <h3>Informasi &amp; Portal</h3>
              <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>
              <Link href="/kebijakan-privasi">Kebijakan Privasi</Link>
              <Link href="/kebijakan-pembatalan">Kebijakan Pembatalan</Link>
              <Link href="/masuk">Portal Pelanggan</Link>
              <Link href="/admin/masuk">Masuk Pengelola (Admin)</Link>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} HIFARA Medan · PT. Hilya Fatiyah Rachmat. Seluruh hak cipta dilindungi.</span>
            <span>Medan · Kualanamu (KNO) · Berastagi · Danau Toba</span>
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
      userRole={admin ? 'Administrator · Medan' : 'Pelanggan VIP'}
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
                  Perjalanan Berkelas. <span className="gold-text">Tanpa Kompromi.</span>
                </>
              )}
            </h1>
            <p className="hero-lead">
              {s?.hero_subtitle ||
                'Sewa Toyota Alphard & Hiace Premio VIP di Medan dengan chauffeur profesional. Siap untuk Bandara Kualanamu (KNO), bisnis, wedding, dan Danau Toba.'}
            </p>
            <div className="actions">
              <Btn href="/reservasi" kind="gold btn-shine">
                Cek Ketersediaan
              </Btn>
              <Btn href="/armada" kind="outline">
                Lihat Armada
              </Btn>
            </div>
            <div className="hero-metrics">
              <div className="hero-metric">
                <strong>2024–2026</strong>
                <span>Unit Terawat Resmi</span>
              </div>
              <div className="hero-metric">
                <strong>100% VIP</strong>
                <span>Chauffeur Medan &amp; KNO</span>
              </div>
              <div className="hero-metric">
                <strong>Real-Time</strong>
                <span>Jadwal Pasti</span>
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
              Dipercaya Korporat &amp; Hotel Medan
            </span>
            <p style={{ marginBottom: 0 }}>Pilihan tamu bisnis, perhotelan, dan event di Sumatera Utara</p>
          </div>
          <PartnerMarquee partners={itemsPartner} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">01 / Katalog Armada</span>
              <h2>Armada Alphard &amp; Hiace Premio</h2>
              <p>
                Pilih unit favorit, intip detail kabin, atau tanya cepat via WhatsApp.
              </p>
            </div>
            <Btn href="/armada" kind="light">
              Semua Armada ({vehicles.length})
            </Btn>
          </div>
          <FleetCatalog vehicles={vehicles} showFilter homeLimit={3} waPhone={cleanWa} />
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">02 / Standar HIFARA</span>
            <h2>Standar Perjalanan Eksekutif</h2>
            <p>
              Kabin steril, chauffeur terlatih, dan ketepatan waktu di setiap penjemputan.
            </p>
          </div>

          <div className="bento-luxury">
            <div className="bento-tile bento-span-7 bento-photo-tile">
              <img src="/images/chauffeur-corporate.jpg" alt="Chauffeur VIP HIFARA" loading="lazy" />
              <div className="bento-photo-overlay">
                <span className="eyebrow">01 · Hospitality VIP</span>
                <h3>Chauffeur Profesional &amp; Ramah</h3>
                <p style={{ marginBottom: 0 }}>
                  Berseragam rapi, paham rute Medan–Kualanamu–Danau Toba, dan siap menyambut tamu penting Anda.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-5">
              <div>
                <span className="eyebrow">02 · Kurasi Unit</span>
                <div className="bento-big-num">2024–2026</div>
                <h3>Unit Generasi Terbaru</h3>
                <p>
                  Servis berkala bengkel resmi dan sterilisasi kabin sebelum setiap keberangkatan.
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
                <h3>Jadwal Anti-Bentrok</h3>
                <p style={{ marginBottom: 0 }}>
                  Slot armada dan pengemudi dikunci otomatis secara real-time untuk kepastian unit Anda.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-4">
              <div>
                <div className="glass-icon" aria-hidden="true">04</div>
                <h3>Kabin First-Class</h3>
                <p style={{ marginBottom: 0 }}>
                  Captain Seat Ottoman, hiburan kabin, dan privasi nyaman untuk kerja maupun istirahat.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-4">
              <div>
                <div className="glass-icon" aria-hidden="true">05</div>
                <h3>Resmi &amp; Transparan</h3>
                <p style={{ marginBottom: 0 }}>
                  Dikelola PT. Hilya Fatiyah Rachmat dengan tarif jelas dan invoice siap cetak.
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
              <span className="eyebrow">03 / Paket Perjalanan</span>
              <h2>Paket Sesuai Agenda Anda</h2>
              <p>
                Airport transfer Kualanamu, wedding, dinas korporat, hingga wisata Danau Toba.
              </p>
            </div>
            <Btn href="/paket-rental" kind="light">
              Semua Paket
            </Btn>
          </div>

          <div className="grid">
            {pkgs.slice(0, 4).map((p) => (
              <article className="pkg-card" key={p.slug}>
                <div className="pkg-media">
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <span className="glass-badge badge-gold">{p.badge}</span>
                </div>
                <div className="pkg-body">
                  <small className="muted">{p.duration}</small>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="pkg-foot">
                    <div className="pkg-price">
                      <small>Durasi Sewa Standar</small>
                      <strong>12 Jam / Hari</strong>
                    </div>
                    <div className="pkg-cta-row">
                      <a
                        href={buildPriceInquiryUrl(cleanWa, p.name)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn wa-price-btn pkg-cta-primary"
                      >
                        <span>Chat Info Harga</span>
                      </a>
                      <Btn href="/armada" kind="gold btn-shine pkg-cta-secondary">
                        Booking Unit
                      </Btn>
                    </div>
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
              <span className="eyebrow">04 / Layanan Dokumentasi</span>
              <h2>Abadikan Momen Perjalanan</h2>
              <p>
                Tambahkan fotografer, videografer sinematik, atau drone 4K langsung saat booking.
              </p>
            </div>
            <Btn href="/dokumentasi" kind="light">
              Semua Layanan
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
              <span className="eyebrow">05 / Galeri Kabin</span>
              <h2>Kenyamanan di Setiap Detail</h2>
              <p>Sentuh foto untuk melihat pratinjau layar penuh.</p>
            </div>
            <Btn href="/galeri" kind="light">
              Galeri Lengkap
            </Btn>
          </div>
          <GalleryGrid items={galleryPreview} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">06 / Alur Reservasi</span>
            <h2>Pesan dalam 4 Langkah Mudah</h2>
            <p>Cepat, transparan, dan langsung terkonfirmasi tanpa ribet.</p>
          </div>
          <div className="steps-grid">
            {[
              {
                num: '01',
                title: 'Pilih Unit Armada',
                desc: 'Jelajahi Toyota Alphard & Hiace Premio VIP lalu klik Booking Unit sesuai kebutuhan Anda.',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
                    <circle cx="7.5" cy="17.5" r="1.5" />
                    <circle cx="16.5" cy="17.5" r="1.5" />
                  </svg>
                ),
              },
              {
                num: '02',
                title: 'Isi Jadwal & Rute',
                desc: 'Tentukan lokasi penjemputan, tujuan, tanggal, jam (standar 12 jam/hari), serta layanan tambahan.',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                    <path d="m9 16 2 2 4-4" />
                  </svg>
                ),
              },
              {
                num: '03',
                title: 'Konfirmasi via WhatsApp',
                desc: 'Tim HIFARA segera mengonfirmasi ketersediaan armada dan memberikan penawaran harga terbaik.',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                ),
              },
              {
                num: '04',
                title: 'Siap Berangkat',
                desc: 'Chauffeur berseragam tiba lebih awal di lokasi jemput atau Bandara Kualanamu.',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                  </svg>
                ),
              },
            ].map((step) => (
              <div className="step-card" key={step.num}>
                <div className="step-top-row">
                  <div className="step-icon-box" aria-hidden="true">
                    {step.icon}
                  </div>
                  <span className="step-badge">{step.num}</span>
                </div>
                <h3>{step.title}</h3>
                <p style={{ marginBottom: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">07 / Testimoni Klien</span>
            <h2>Kata Klien HIFARA Medan</h2>
            <p>Pengalaman nyata klien bisnis, keluarga, dan tamu VIP di Sumatera Utara.</p>
          </div>
          <TestimonialCarousel items={itemsTesti} />
        </div>
      </section>

      <section className="section section-warm">
        <div className="wrap faq-layout">
          <div className="faq-intro">
            <span className="eyebrow">08 / Tanya Jawab</span>
            <h2>Pertanyaan Umum</h2>
            <p>
              Jawaban singkat seputar booking, penjemputan Kualanamu, rute Danau Toba, dan dokumentasi.
            </p>
            <div className="faq-concierge-mini">
              <img src="/images/avatar-admin.jpg" alt="Concierge HIFARA Medan" />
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
            lat={Number(s?.map_lat || 3.5952)}
            lng={Number(s?.map_lng || 98.6722)}
            address={s?.address || 'Medan Kota, Sumatera Utara — Melayani Bandara Kualanamu (KNO), Berastagi & Danau Toba'}
            phone={cleanWa}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="cta-banner cta-concierge">
            <div className="cta-concierge-copy">
              <span className="cta-live-pill">
                <span className="wa-status-pulse" /> Concierge Medan · Online 24/7
              </span>
              <h2>Siap Berangkat dengan Nyaman?</h2>
              <p>
                Kunci jadwal Alphard atau Hiace Premio secara online, atau konsultasi langsung via WhatsApp.
              </p>
            </div>
            <div className="cta-concierge-actions">
              <Btn href="/reservasi" kind="gold btn-shine">
                Reservasi Online →
              </Btn>
              <a
                href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                  'Halo Concierge HIFARA Medan, saya ingin konsultasi sewa armada.'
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
  const admin = mode === 'admin';
  return (
    <div className="auth-portal">
      <AlertModal message={notice} />
      <aside className="auth-visual">
        <img src="/images/hero-alphard.jpg" alt="HIFARA Luxury Mobility Medan" className="auth-visual-bg" />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-inner">
          <Link href="/" className="brand" aria-label="Kembali ke Beranda">
            <img src="/hifara-light.svg" alt="HIFARA" className="brand-logo" />
          </Link>
          <div className="auth-visual-copy">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              {admin ? 'Executive Operations · Medan' : 'PT. Hilya Fatiyah Rachmat · Medan'}
            </span>
            <h1>
              {admin ? (
                <>
                  Panel Kendali <span className="gold-text">HIFARA.</span>
                </>
              ) : (
                <>
                  Perjalanan VIP <span className="gold-text">Dalam Genggaman.</span>
                </>
              )}
            </h1>
            <p>
              {admin
                ? 'Kelola armada Alphard & Hiace Premio, jadwal anti-bentrok, pembayaran DP, laporan analitik, dan seluruh konten website secara real-time.'
                : 'Cek ketersediaan armada real-time, kunci jadwal tanpa bentrok, unggah bukti DP aman, dan cetak dokumen tagihan langsung dari portal pelanggan.'}
            </p>
          </div>
          <div className="auth-visual-foot">
            <span>Medan · Bandara Kualanamu (KNO) · Berastagi · Danau Toba</span>
          </div>
        </div>
      </aside>

      <main className="auth-panel">
        <div className="auth-mobile-hero">
          <img src="/images/hero-alphard.jpg" alt="" aria-hidden="true" className="auth-mobile-hero-bg" />
          <div className="auth-mobile-hero-overlay" />
          <div className="auth-mobile-hero-inner">
            <div className="auth-mobile-hero-bar">
              <Link href="/" className="auth-mobile-back">
                ← Beranda
              </Link>
              <span className="mobile-live-tag">
                <span className="wa-status-pulse" /> Medan
              </span>
            </div>
            <img src="/hifara-light.svg" alt="HIFARA" className="auth-mobile-hero-logo" />
            <p className="auth-mobile-hero-sub">
              {admin
                ? 'Executive Operations Dashboard'
                : 'Luxury Chauffeur · Alphard & Hiace Premio'}
            </p>
          </div>
        </div>

        <div className="auth-panel-top">
          <Link href="/" className="auth-back-link">
            ← Kembali ke Website
          </Link>
        </div>

        <section className="auth-card-modern">
          <div className="auth-sheet-handle" aria-hidden="true" />
          <span className="eyebrow">{admin ? 'Portal Pengelola (Admin)' : 'Portal Pelanggan HIFARA'}</span>
          <h2>
            {register
              ? 'Buat Akun Pelanggan'
              : reset
              ? 'Lupa Kata Sandi'
              : update
              ? 'Atur Ulang Kata Sandi'
              : admin
              ? 'Masuk Dashboard Admin'
              : 'Masuk ke Akun Anda'}
          </h2>
          <p className="auth-sub">
            {admin
              ? 'Gunakan akun email & kata sandi admin atau masuk cepat dengan Google.'
              : 'Kelola booking Alphard & Hiace Premio, penawaran, dan tagihan perjalanan Anda.'}
          </p>

          <form action={authAction} className="form">
            <Hidden name="mode" value={mode} />
            <Hidden name="next" value={val(q, 'next')} />
            {register && (
              <div className="two">
                <Input name="name" label="Nama lengkap" required placeholder="Nama Anda" />
                <Input name="phone" label="Nomor WhatsApp" type="tel" required placeholder="0812..." />
              </div>
            )}
            {!update && <Input name="email" label="Alamat Email" type="email" required placeholder="nama@email.com" />}
            {!reset && (
              <PasswordInput
                name="password"
                label="Kata sandi (minimal 8 karakter)"
                required
                placeholder="Masukkan kata sandi Anda"
              />
            )}
            {register && (
              <>
                <p style={{ fontSize: 13, margin: 0 }}>
                  Dengan mendaftar Anda menyetujui <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link> dan{' '}
                  <Link href="/kebijakan-privasi">Kebijakan Privasi</Link>.
                </p>
                <Input name="consent" label="Saya menyetujui syarat dan kebijakan privasi." type="checkbox" required />
              </>
            )}
            <button className="btn gold btn-shine" style={{ width: '100%' }}>
              {register ? 'Daftar Sekarang' : reset ? 'Kirim Tautan Reset' : update ? 'Simpan Kata Sandi' : 'Masuk'}
            </button>
          </form>

          {!reset && !update && (
            <>
              <div className="auth-divider">
                <span>atau lanjutkan dengan</span>
              </div>
              <GoogleLoginButton
                next={admin ? '/admin' : val(q, 'next') || '/akun'}
                label={register ? 'Daftar dengan Google' : admin ? 'Masuk Admin dengan Google' : 'Masuk dengan Google'}
              />
            </>
          )}

          <div className="auth-links-foot">
            {!register && !reset && !update && (
              <>
                <Link href="/lupa-kata-sandi">Lupa kata sandi?</Link>
                {!admin ? (
                  <Link href={'/daftar?next=' + encodeURIComponent(val(q, 'next') || '/akun')}>
                    Belum punya akun? <strong>Daftar</strong>
                  </Link>
                ) : (
                  <Link href="/masuk">Login sebagai Pelanggan</Link>
                )}
              </>
            )}
            {register && (
              <Link href="/masuk">
                Sudah memiliki akun? <strong>Masuk</strong>
              </Link>
            )}
            {(reset || update) && <Link href="/masuk">← Kembali ke Halaman Masuk</Link>}
          </div>
        </section>
      </main>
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
        Reservasi online belum dibuka di pengaturan admin. Hubungi concierge kami melalui halaman{' '}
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
          <Input name="passengers" label="Jumlah penumpang" type="number" value={pass || 1} required />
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
        <AlertModal message={val(q, 'pesan')} />
        <div className="auth-card-modern" style={{ textAlign: 'center' }}>
          <Link href="/" className="brand" style={{ justifyContent: 'center', marginBottom: 16 }}>
            <img src="/hifara-dark.svg" alt="HIFARA" className="brand-logo" />
          </Link>
          <span className="eyebrow">Verifikasi Akun</span>
          <h2>Periksa Email Anda</h2>
          <p className="auth-sub">
            Buka tautan verifikasi yang baru saja dikirim ke alamat email Anda untuk mengaktifkan
            akun HIFARA.
          </p>
          <div className="actions" style={{ justifyContent: 'center' }}>
            <Btn href="/masuk" kind="gold">
              Kembali ke Halaman Masuk
            </Btn>
            <Btn href="/" kind="light">
              Beranda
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
                <p>Durasi sewa standar 12 jam per hari bersama chauffeur profesional HIFARA Medan.</p>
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
          eyebrow="Paket Rental HIFARA"
          title={id ? filtered[0].name : 'Pilihan Paket Perjalanan Eksklusif'}
          desc="Durasi sewa standar adalah 12 jam per hari. Untuk informasi harga dan penawaran khusus perjalanan Anda, hubungi admin kami via WhatsApp."
        />
        <section className="section">
          <div className="wrap grid">
            {filtered.map((pkg) => (
              <article className="pkg-card" key={pkg.slug}>
                <div className="pkg-media">
                  <img src={pkg.image} alt={pkg.name} />
                  <span className="glass-badge badge-gold">{pkg.badge}</span>
                </div>
                <div className="pkg-body">
                  <small className="muted">{pkg.duration}</small>
                  <h3>{pkg.name}</h3>
                  <p>{pkg.description}</p>
                  <ul className="check-list" style={{ marginBottom: 18 }}>
                    {pkg.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <div className="pkg-foot">
                    <div className="pkg-price">
                      <small>Standar Durasi Sewa</small>
                      <strong>12 Jam / Hari</strong>
                    </div>
                    <div className="pkg-cta-row">
                      <a
                        href={buildPriceInquiryUrl(cleanWa, pkg.name)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn wa-price-btn pkg-cta-primary"
                      >
                        <span>Chat untuk Info Harga</span>
                      </a>
                      <Btn href="/booking" kind="gold btn-shine pkg-cta-secondary">
                        Booking Unit
                      </Btn>
                    </div>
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
  } else if (p === 'perusahaan' || p === 'kontak') {
    const a = await identity();
    const s = await settings();
    const isCorp = p === 'perusahaan';

    body = (
      <>
        <PageHero
          eyebrow={isCorp ? 'Corporate Mobility Solution' : 'Concierge & Kontak'}
          title={isCorp ? 'Layanan Transportasi Perusahaan & VIP' : 'Hubungi Tim HIFARA'}
          desc={
            isCorp
              ? 'Solusi armada terjadwal untuk kunjungan direksi, tamu diplomatik, konferensi, hingga kontrak bulanan PT. Hilya Fatiyah Rachmat.'
              : 'Konsultasikan rencana perjalanan, penjemputan bandara, atau kebutuhan armada rombongan Anda bersama kami.'
          }
        />
        <section className="section">
          <div className="wrap two">
            <div className="stack">
              <div className="card">
                <img
                  src="/images/chauffeur-corporate.jpg"
                  alt="Chauffeur profesional HIFARA melayani tamu korporat"
                  style={{ marginBottom: 18 }}
                />
                <span className="eyebrow">PT. Hilya Fatiyah Rachmat</span>
                <h3>{isCorp ? 'Keunggulan Kemitraan Korporat' : 'Informasi Kontak Resmi'}</h3>
                {isCorp ? (
                  <ul className="check-list">
                    <li>Alokasi armada prioritas Toyota Alphard HEV &amp; Hiace Premio VIP</li>
                    <li>Dedicated Account Coordinator untuk manajemen jadwal multi-unit</li>
                    <li>Ringkasan tagihan resmi &amp; riwayat transaksi terpusat di portal</li>
                    <li>Tersedia dukungan kru dokumentasi event &amp; perjalanan dinas</li>
                  </ul>
                ) : (
                  <>
                    <p>{s?.address || 'Medan Kota, Sumatera Utara — Melayani Kualanamu (KNO), Berastagi & Danau Toba.'}</p>
                    <p>Email: {s?.email || 'concierge@hifara.id'}</p>
                    <p>Jam Layanan Operasional: Setiap Hari, 24 Jam (Dengan Reservasi)</p>
                    <SocialLinks s={s} />
                  </>
                )}
                {s?.phone && /^62\d{7,14}$/.test(s.phone) && (
                  <div className="actions">
                    <Btn href={'https://wa.me/' + s.phone} kind="gold">
                      Hubungi WhatsApp Resmi
                    </Btn>
                  </div>
                )}
              </div>
            </div>

            <div className="card">
              <span className="eyebrow">Formulir Permintaan</span>
              <h3>{isCorp ? 'Ajukan Penawaran Korporat' : 'Kirim Pesan ke Concierge'}</h3>
              {a ? (
                <form className="form" action={customerAction}>
                  <Hidden name="mode" value="inquiry" />
                  <Hidden name="kind" value={p} />
                  <Input
                    name="message"
                    label={
                      isCorp
                        ? 'Detail Perusahaan, PIC, Jadwal, Jumlah Unit (Alphard/Hiace) & Rute'
                        : 'Tulis pertanyaan atau rencana perjalanan Anda'
                    }
                    type="textarea"
                    required
                  />
                  <button className="btn gold">Kirim Permintaan</button>
                </form>
              ) : (
                <div>
                  <p>
                    Masuk ke akun Anda agar setiap permintaan penawaran dan balasan tim HIFARA
                    tercatat rapi di Portal Pelanggan.
                  </p>
                  <div className="actions">
                    <Btn href={'/masuk?next=/' + p} kind="gold">
                      Masuk untuk Mengirim Pesan
                    </Btn>
                    <Btn href={'/daftar?next=/' + p} kind="light">
                      Daftar Akun Baru
                    </Btn>
                  </div>
                </div>
              )}
            </div>
          </div>
          {!isCorp && (
            <div className="wrap" style={{ marginTop: 32 }}>
              <LocationMap
                lat={Number(s?.map_lat || 3.5952)}
                lng={Number(s?.map_lng || 98.6722)}
                address={s?.address || 'Medan Kota, Sumatera Utara'}
                phone={s?.phone || ''}
              />
            </div>
          )}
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
    const companyEmail = s?.email || 'concierge@hifara.id';
    const companyAddr =
      s?.address || 'Medan Kota, Sumatera Utara — Melayani Bandara Kualanamu (KNO), Berastagi & Danau Toba';
    const consultWaHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
      'Halo Admin HIFARA! Saya ingin mengetahui profil layanan dan penawaran kerja sama transportasi dari PT. Hilya Fatiyah Rachmat.'
    )}`;

    body = (
      <>
        <PageHero
          eyebrow="Company Profile · PT. Hilya Fatiyah Rachmat"
          title={content?.published && content.title ? content.title : 'HIFARA — Executive Mobility Partner di Medan'}
          desc="Mitra transportasi premium resmi berbasis di Kota Medan yang menghadirkan Toyota Alphard & Hiace Premio VIP dengan standar hospitality bintang lima."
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
                  : 'HIFARA (PT. Hilya Fatiyah Rachmat) hadir di Kota Medan sebagai solusi mobilitas eksekutif yang memadukan kemewahan armada dengan ketenangan layanan.\n\nKami memahami bahwa setiap perjalanan—baik penjemputan direksi di Bandara Kualanamu, kunjungan tamu korporat, hari sakral pernikahan, maupun perjalanan keluarga menuju Berastagi dan Danau Toba—membawa standar citra dan kenyamanan yang tidak bisa ditawar.\n\nMelalui kurasi unit Toyota Alphard dan Toyota Hiace Premio generasi terbaru, pengemudi terlatih beretika hospitality, serta koordinasi concierge yang responsif, HIFARA memastikan perjalanan Anda terasa nyaman, tepat waktu, dan berkesan sejak awal hingga tiba di tujuan.'}
              </p>
              <div className="about-trust-chips">
                <span>✦ Legalitas PT Resmi</span>
                <span>✦ 100% Chauffeur-Driven</span>
                <span>✦ Kabin Bebas Asap Rokok</span>
                <span>✦ Concierge Medan 24/7</span>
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
                  alt="Standar hospitality chauffeur profesional HIFARA Medan"
                  loading="lazy"
                />
                <div className="about-collage-badge">
                  <strong>Hospitality Bintang Lima</strong>
                  <small>Chauffeur berseragam formal &amp; tepat waktu</small>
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
                  Menghadirkan layanan transportasi mewah berbasis chauffeur yang paling dipercaya
                  oleh perusahaan, perhotelan, tamu VVIP, dan keluarga di Medan serta destinasi
                  unggulan Sumatera Utara.
                </p>
              </div>

              <div className="bento-tile bento-dark about-vm-card">
                <span className="eyebrow">Misi Perusahaan</span>
                <h3>Komitmen Nyata di Setiap Kilometer</h3>
                <ul className="about-mission-list">
                  <li>Menjaga kondisi seluruh armada Alphard &amp; Hiace Premio tetap prima melalui perawatan bengkel resmi dan sterilisasi rutin.</li>
                  <li>Membina pengemudi profesional yang disiplin waktu, berpenampilan rapi, dan menguasai protokol pelayanan tamu VIP.</li>
                  <li>Menyediakan proses konsultasi dan booking yang cepat, jelas, dan responsif melalui sistem digital &amp; WhatsApp concierge.</li>
                  <li>Mendukung kebutuhan perjalanan korporat, acara spesial, dan pariwisata dengan layanan dokumentasi profesional.</li>
                </ul>
              </div>
            </div>

            <div className="about-values-grid">
              {[
                {
                  num: '01',
                  title: 'Ketepatan Waktu',
                  desc: 'Chauffeur tiba lebih awal di titik jemput dengan pemantauan jadwal penerbangan Kualanamu secara aktif.',
                },
                {
                  num: '02',
                  title: 'Etika & Hospitality',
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
                  badge: 'Korporat & Direksi',
                  title: 'Executive Corporate Mobility',
                  desc: 'Layanan kendaraan direksi, kunjungan dinas, konferensi, hingga kontrak berkala perusahaan dengan dukungan administrasi resmi.',
                  href: '/perusahaan',
                  cta: 'Info Korporat',
                },
                {
                  badge: 'Bandara KNO',
                  title: 'VIP Airport Transfer Kualanamu',
                  desc: 'Penjemputan dan pengantaran Bandara Internasional Kualanamu menuju hotel atau kantor di Medan tanpa antre.',
                  href: '/booking',
                  cta: 'Booking Transfer',
                },
                {
                  badge: 'Wedding & Event',
                  title: 'Luxury Wedding Car Medan',
                  desc: 'Toyota Alphard bersih mengilap dengan chauffeur berjas formal serta unit Hiace pendamping rombongan keluarga.',
                  href: '/armada',
                  cta: 'Pilih Unit Wedding',
                },
                {
                  badge: 'Wisata & Kreatif',
                  title: 'Touring Sumut & Dokumentasi 4K',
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
                  title: 'Briefing Chauffeur',
                  desc: 'Konfirmasi itinerary, titik penjemputan, jadwal penerbangan, dan protokol layanan khusus tamu Anda.',
                },
                {
                  num: '04',
                  title: 'Monitoring Concierge',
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
                    <dd>HIFARA Luxury Mobility</dd>
                  </div>
                  <div>
                    <dt>Fokus Armada</dt>
                    <dd>Toyota Alphard &amp; Toyota Hiace Premio VIP</dd>
                  </div>
                  <div>
                    <dt>Standar Durasi</dt>
                    <dd>12 Jam / Hari (Chauffeur-Driven)</dd>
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
                  lat={Number(s?.map_lat || 3.5952)}
                  lng={Number(s?.map_lng || 98.6722)}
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
                  Pilih unit Alphard atau Hiace Premio secara langsung, atau hubungi tim concierge
                  kami untuk penawaran korporat, wedding, dan perjalanan wisata.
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
        body: '1. Seluruh unit kendaraan HIFARA disewakan bersama pengemudi profesional (chauffeur-driven).\n2. Durasi sewa standar adalah 12 jam per hari. Untuk kebutuhan di luar durasi tersebut, silakan konsultasikan dengan admin kami.\n3. Ketersediaan unit dan penawaran harga dikonfirmasi langsung oleh tim admin HIFARA melalui WhatsApp sebelum jadwal dikunci.\n4. Biaya di luar sewa unit standar (seperti BBM, tol, parkir, tiket masuk wisata, serta akomodasi pengemudi untuk perjalanan menginap luar kota) diinformasikan secara transparan saat konfirmasi.\n5. Demi kenyamanan bersama, seluruh kabin armada HIFARA merupakan area bebas asap rokok.',
      },
      'kebijakan-privasi': {
        title: 'Kebijakan Privasi',
        body: 'PT. Hilya Fatiyah Rachmat menghormati dan melindungi kerahasiaan data pribadi, informasi jadwal perjalanan, serta bukti transaksi pelanggan.\n\n1. Data akun digunakan khusus untuk operasional reservasi, penugasan pengemudi, dan komunikasi layanan.\n2. Dokumen bukti transfer disimpan dalam penyimpanan privat dan hanya dapat diakses oleh pemilik akun serta pengelola terverifikasi MFA.\n3. Kami tidak pernah memperjualbelikan atau membagikan data kontak maupun itinerary perjalanan Anda kepada pihak ketiga yang tidak berkepentingan.',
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
  const { data: pay } = await s
    .from('payments')
    .select('*')
    .eq('booking_id', b.id)
    .order('created_at', { ascending: false });
  const { data: refunds } = await s.from('refunds').select('*').eq('booking_id', b.id);
  const paid = (pay || []).filter((x) => x.status === 'diterima').reduce((t, x) => t + Number(x.amount), 0);
  const pending = (pay || []).filter((x) => x.status === 'menunggu').reduce((t, x) => t + Number(x.amount), 0);
  const refunded = (refunds || []).reduce((t, x) => t + Number(x.amount), 0);
  const status = bookingStatus(b);
  const back = '/admin/reservasi/' + b.id;
  const config = await settings();

  return (
    <div className="stack">
      <h1>{b.code}</h1>
      <div className="card">
        <Status value={status} />
        {b.cancel_requested && <div className="alert">Pelanggan meminta pembatalan.</div>}
        <h2>{b.snapshot?.fleet}</h2>
        {(b.guest_name || b.snapshot?.guest_name) && (
          <div className="guest-admin-info">
            <span className="rule-chip">Pesanan Tamu (Tanpa Login)</span>
            <p style={{ margin: '8px 0 4px' }}>
              <strong>Pemesan:</strong> {b.guest_name || b.snapshot?.guest_name} ·{' '}
              <strong>WA:</strong>{' '}
              <a
                href={'https://wa.me/' + String(b.guest_phone || b.snapshot?.guest_phone || '').replace(/\D/g, '')}
                target="_blank"
                rel="noreferrer"
              >
                {b.guest_phone || b.snapshot?.guest_phone}
              </a>
              {(b.guest_email || b.snapshot?.guest_email) && (
                <>
                  {' '}· <strong>Email:</strong> {b.guest_email || b.snapshot?.guest_email}
                </>
              )}
            </p>
          </div>
        )}
        <p>
          {b.snapshot?.package} · {b.passengers} penumpang
        </p>
        <p>
          <strong>Jadwal:</strong> {waktu(b.start_at)} – {waktu(b.end_at)}
        </p>
        <p>
          <strong>Penjemputan:</strong> {b.pickup}
        </p>
        <p>
          <strong>Tujuan:</strong> {b.destination}
        </p>
        <p className="pre">{b.notes}</p>
        {b.hold_until && status === 'menunggu_dp' && <p>Batas pembayaran: {waktu(b.hold_until)}</p>}
        <div className="grid">
          {[
            ['Total', b.total],
            ['DP', b.dp],
            ['Diterima', paid],
            ['Menunggu verifikasi', pending],
            ['Sisa tagihan', Math.max(0, b.total - paid)],
            ['Refund tercatat', refunded],
          ].map(([t, v]) => (
            <div className="card metric compact" key={String(t)}>
              <small>{t}</small>
              <strong>{rupiah(v)}</strong>
            </div>
          ))}
        </div>
      </div>

      {admin ? (
        <div className="grid">
          {['menunggu_penawaran', 'penawaran_tersedia'].includes(status) && (
            <form className="card form" action={adminAction}>
              <h3>Penawaran harga</h3>
              <Hidden name="mode" value="offer" />
              <Hidden name="id" value={b.id} />
              <Hidden name="back" value={back} />
              <Input name="total" label="Total penawaran (Rp)" type="number" value={b.total} required />
              <button>Kirim penawaran</button>
            </form>
          )}
          {['menunggu_penawaran', 'penawaran_tersedia', 'menunggu_dp', 'menunggu_verifikasi', 'terkonfirmasi', 'berlangsung'].includes(status) && (
            <form className="card form" action={adminAction}>
              <h3>Ubah status</h3>
              <Hidden name="mode" value="status" />
              <Hidden name="id" value={b.id} />
              <Hidden name="back" value={back} />
              <Input name="status" label="Status baru" type="select">
                {status === 'terkonfirmasi' && <option value="berlangsung">Perjalanan berlangsung</option>}
                {status === 'berlangsung' ? (
                  <option value="selesai">Selesai</option>
                ) : (
                  <option value="dibatalkan">Batalkan reservasi</option>
                )}
              </Input>
              <Input name="confirm" type="checkbox" label="Saya memastikan perubahan ini benar." required />
              <button>Simpan status</button>
            </form>
          )}
          {['terkonfirmasi', 'berlangsung'].includes(status) && (
            <form className="card form" action={adminAction}>
              <h3>Tugaskan pengemudi atau kru</h3>
              <Hidden name="mode" value="assign" />
              <Hidden name="id" value={b.id} />
              <Hidden name="back" value={back} />
              <Input name="crew" label="Kru" type="select" required>
                <option value="">Pilih kru</option>
                {(await list('crew'))
                  .filter((x) => x.active)
                  .map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name} · {x.kind}
                    </option>
                  ))}
              </Input>
              <button>Simpan penugasan</button>
            </form>
          )}
          {status === 'dibatalkan' && paid > refunded && (
            <form className="card form" action={adminAction}>
              <h3>Catat refund yang sudah ditransfer</h3>
              <Hidden name="mode" value="refund" />
              <Hidden name="id" value={b.id} />
              <Hidden name="back" value={back} />
              <Input name="amount" label="Nominal" type="number" required />
              <Input name="note" label="Referensi transfer / alasan" required />
              <button>Catat pengembalian</button>
            </form>
          )}
        </div>
      ) : (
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
      )}

      <h2>Riwayat pembayaran</h2>
      <PaymentTable items={pay || []} admin={admin} />

      <h2>Dokumen transaksi</h2>
      <div className="card">
        <h3>Ringkasan tagihan {b.code}</h3>
        <p>PT. Hilya Fatiyah Rachmat · HIFARA</p>
        <p>
          Total: {rupiah(b.total)} | Diterima: {rupiah(paid)} | Pengembalian: {rupiah(refunded)}
        </p>
        <p>Gunakan menu cetak browser untuk menyimpan ringkasan sebagai PDF. Ini bukan faktur pajak.</p>
        <Btn href={(admin ? '/admin/invoice/' : '/akun/invoice/') + b.code} kind="light">
          Buka dokumen cetak
        </Btn>
      </div>
    </div>
  );
}

async function Invoice({ code }: { code: string }) {
  const b = await one('bookings', 'code', code);
  if (!b) notFound();
  const s = await db();
  const { data: pay } = await s.from('payments').select('*').eq('booking_id', b.id).eq('status', 'diterima');
  const total = (pay || []).reduce((t, x) => t + Number(x.amount), 0);
  return (
    <div className="card">
      <Brand theme="dark" />
      <h1>Ringkasan tagihan</h1>
      <p>PT. Hilya Fatiyah Rachmat</p>
      <p>Nomor referensi: {b.code}</p>
      <p>
        {b.snapshot?.fleet} · {b.snapshot?.package}
      </p>
      <p>
        {waktu(b.start_at)} – {waktu(b.end_at)}
      </p>
      <DataTable
        heads={['Keterangan', 'Nominal']}
        items={[
          ['Total reservasi', rupiah(b.total)],
          ['DP', rupiah(b.dp)],
          ['Pembayaran terverifikasi', rupiah(total)],
          ['Sisa', rupiah(Math.max(0, b.total - total))],
        ]}
      />
      <p className="no-print">Cetak halaman ini melalui menu browser (Ctrl/Cmd+P), lalu pilih simpan PDF.</p>
    </div>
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

  const renderField = (f: Field) => (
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
    const items = await list(m.table);
    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>{m.title}</h1>
            <p style={{ marginBottom: 0 }}>{m.subtitle}</p>
          </div>
        </div>
        {p === 'pengaturan' ? (
          items[0] ? (
            <ModuleForm page={p} data={items[0]} />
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
    body = <Invoice code={id} />;
  } else if (p === '' || p === 'laporan') {
    const [bookings, payments, refunds, fleet] = await Promise.all([
      list('bookings'),
      list('payments'),
      list('refunds'),
      list('fleet'),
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
    const received = ps.filter((x) => x.status === 'diterima').reduce((t, x) => t + Number(x.amount), 0);
    const returned = rs.reduce((t, x) => t + Number(x.amount), 0);
    const outstanding = bs
      .filter((x) =>
        ['menunggu_dp', 'menunggu_verifikasi', 'terkonfirmasi', 'berlangsung', 'selesai'].includes(bookingStatus(x))
      )
      .reduce(
        (t, x) =>
          t +
          Math.max(
            0,
            Number(x.total) -
              payments
                .filter((y) => y.booking_id === x.id && y.status === 'diterima')
                .reduce((s, y) => s + Number(y.amount), 0)
          ),
        0
      );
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
          <Btn href="/admin/reservasi" kind="gold btn-sm">
            + Kelola Reservasi
          </Btn>
        </div>

        <AdminPeriodFilter
          basePath={p === 'laporan' ? '/admin/laporan' : '/admin'}
          activeMonth={month}
          activeFrom={from}
          activeTo={to}
          totalMatched={bs.length}
        />

        <AdminAnalytics
          receivedNet={received - returned}
          bookingCount={bs.length}
          outstanding={outstanding}
          activeFleet={fleet.filter((x) => x.active).length}
          pendingPayments={ps.filter((x) => x.status === 'menunggu').length}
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
    const [bs, rawReqs] = await Promise.all([
      list('bookings'),
      p === 'reservasi' ? safeBookingRequests() : Promise.resolve([] as Row[]),
    ]);
    if (p === 'reservasi') {
      const reqItems: BookingRequestRow[] = rawReqs.map((r) => ({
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
      }));

      const bookingItems: BookingItem[] = bs.map((b) => {
        const st = bookingStatus(b);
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
          passengers: Number(b.passengers || 0),
          notes: String(b.notes || ''),
          guestName: String(b.guest_name || b.snapshot?.guest_name || ''),
          guestPhone: String(b.guest_phone || b.snapshot?.guest_phone || ''),
          cancelRequested: !!b.cancel_requested,
        };
      });
      body = (
        <>
          <div className="dash-card-head" style={{ marginBottom: 14 }}>
            <div>
              <h1>Manajemen Reservasi &amp; Permintaan Booking</h1>
              <p style={{ marginBottom: 0 }}>
                Kelola permintaan cek ketersediaan via WhatsApp, ubah status permintaan, serta pantau reservasi terkonfirmasi dan invoice.
              </p>
            </div>
          </div>
          <AdminRequestsBoard requests={reqItems} action={adminAction} />
          <div className="dash-card-head" style={{ marginBottom: 10 }}>
            <div>
              <h2 style={{ margin: 0 }}>Reservasi Terkonfirmasi &amp; Riwayat Transaksi</h2>
              <small>Data transaksi historis dan reservasi offline internal dengan pengelolaan tarif.</small>
            </div>
          </div>
          <AdminBookingsBoard items={bookingItems} offlineModalSlot={<BookingForm q={q} admin />} />
        </>
      );
    } else {
      body = (
        <>
          <h1>{adminNav.find((x) => x[0] === p)?.[1]}</h1>
          <section className="section">
            {p === 'invoice' ? (
              <DataTable
                heads={['Kode', 'Total', 'Dokumen']}
                items={bs.map((x) => [
                  x.code,
                  rupiah(x.total),
                  <Link href={'/admin/invoice/' + x.code} key="i">
                    Buka dokumen
                  </Link>,
                ])}
              />
            ) : (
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
            )}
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
    body = (
      <>
        <h1>Verifikasi pembayaran</h1>
        <p>Periksa mutasi rekening perusahaan sebelum menerima pembayaran.</p>
        <PaymentTable items={await list('payments')} admin />
      </>
    );
  } else if (p === 'kalender' || p === 'perawatan') {
    const [fleet, rawSlots, cfg, crewRows, bookingRows, assignmentRows] = await Promise.all([
      list('fleet'),
      list('slots'),
      settings(),
      list('crew'),
      list('bookings'),
      p === 'kalender' ? list('assignments') : Promise.resolve([] as Row[]),
    ]);
    const bufferMins = Number(cfg?.buffer_minutes ?? 120);
    const holdMins = Number(cfg?.hold_minutes ?? 120);
    const activeAllSlots = rawSlots.filter(
      (x) => x.active && (!x.expires_at || new Date(x.expires_at).getTime() > Date.now())
    );
    const slots = activeAllSlots.filter((x) => p !== 'perawatan' || x.kind === 'perawatan');
    const bookedSlotsCount = activeAllSlots.filter((x) => !!x.booking_id).length;
    const maintenanceSlotsCount = activeAllSlots.filter((x) => x.kind === 'perawatan').length;
    const opsBlockCount = activeAllSlots.filter((x) => !x.booking_id && x.kind !== 'perawatan').length;
    const activeAssignments = assignmentRows.filter((x) => x.active);
    const fleetMap = new Map(fleet.map((f) => [String(f.id), enrichFleetRow(f)]));
    const crewMap = new Map(crewRows.map((c) => [String(c.id), c]));
    const bookingMap = new Map(bookingRows.map((b) => [String(b.id), b]));

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>{p === 'kalender' ? 'Kalender & Agenda Armada' : 'Perawatan & Servis Kendaraan'}</h1>
            <p style={{ marginBottom: 0 }}>
              {p === 'kalender'
                ? 'Pantau seluruh slot aktif, blokir operasional, dan penugasan kru dalam zona waktu WIB tanpa bentrok.'
                : 'Jadwalkan servis berkala, inspeksi kabin, dan blokir perawatan agar armada selalu prima.'}
            </p>
          </div>
          <Btn href={p === 'kalender' ? '/admin/perawatan' : '/admin/kalender'} kind="light btn-sm">
            {p === 'kalender' ? 'Buka Perawatan →' : '← Kalender Penuh'}
          </Btn>
        </div>

        <div className="admin-mini-stats" style={{ marginBottom: 20 }}>
          {p === 'kalender' ? (
            <>
              <div className="dash-card admin-mini-stat">
                <small>Total Slot Aktif</small>
                <strong style={{ color: '#f0cf70' }}>{activeAllSlots.length}</strong>
              </div>
              <div className="dash-card admin-mini-stat">
                <small>Booking Terjadwal</small>
                <strong style={{ color: '#34d399' }}>{bookedSlotsCount}</strong>
              </div>
              <div className="dash-card admin-mini-stat">
                <small>Perawatan / Blokir Ops</small>
                <strong style={{ color: '#fb923c' }}>{maintenanceSlotsCount + opsBlockCount}</strong>
              </div>
              <div className="dash-card admin-mini-stat">
                <small>Penugasan Kru Aktif</small>
                <strong style={{ color: '#38bdf8' }}>{activeAssignments.length}</strong>
              </div>
            </>
          ) : (
            <>
              <div className="dash-card admin-mini-stat">
                <small>Slot Servis Aktif</small>
                <strong style={{ color: '#fb923c' }}>{maintenanceSlotsCount}</strong>
              </div>
              <div className="dash-card admin-mini-stat">
                <small>Armada Aktif Siap Jalan</small>
                <strong style={{ color: '#34d399' }}>{fleet.filter((f) => f.active).length} Unit</strong>
              </div>
              <div className="dash-card admin-mini-stat">
                <small>Jeda Sterilisasi Otomatis</small>
                <strong style={{ color: '#f0cf70' }}>{bufferMins} Menit</strong>
              </div>
            </>
          )}
        </div>

        <div className="two">
          <form className="form card" action={adminAction}>
            <div className="dash-card-head" style={{ marginBottom: 4 }}>
              <div>
                <h3>{p === 'perawatan' ? 'Jadwalkan Servis / Perawatan' : 'Blokir Jadwal Kendaraan'}</h3>
                <small>Otomatis mengunci unit agar tidak bisa dipesan pada rentang waktu ini.</small>
              </div>
            </div>
            <Hidden name="mode" value="block" />
            <Hidden name="back" value={'/admin/' + p} />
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
            <Input
              name="kind"
              label="Jenis Blokir"
              type="select"
              value={p === 'perawatan' ? 'perawatan' : 'blokir'}
            >
              <option value="perawatan">Perawatan / Servis Berkala</option>
              <option value="blokir">Blokir Operasional Internal</option>
            </Input>
            <Input
              name="note"
              label="Catatan Jadwal / Bengkel"
              placeholder="Contoh: Servis 20.000 km Auto2000 Gatot Subroto"
            />
            <button className="btn gold btn-shine">
              {p === 'perawatan' ? '+ Simpan Jadwal Perawatan' : '+ Simpan Blokir Jadwal'}
            </button>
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
              <h2>{p === 'perawatan' ? 'Daftar Jadwal Perawatan Aktif' : 'Daftar Slot Jadwal Armada Aktif'}</h2>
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
            <span className="rule-chip">Administrator · Medan</span>
            <div className="actions" style={{ justifyContent: 'center', marginTop: 18 }}>
              <Btn href="/atur-ulang-kata-sandi" kind="light btn-sm">
                Ubah Kata Sandi
              </Btn>
            </div>
          </div>

          <form className="form card admin-compact-card" action={adminAction}>
            <h3>Perbarui Informasi Profil</h3>
            <Hidden name="mode" value="admin_profile" />
            <div className="admin-form-grid">
              <Input name="name" label="Nama Lengkap Admin" value={me.profile?.name} required />
              <Input name="phone" label="No. WhatsApp" type="tel" value={me.profile?.phone} />
              <div className="field-span-2">
                <ImageDropField
                  name="avatar_url"
                  label="Foto Profil Admin (Default tersedia, bisa diganti)"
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
    title: 'HIFARA Medan — Sewa Alphard & Hiace Premio VIP',
    ogTitle: 'Sewa Alphard & Hiace VIP Medan',
    desc: 'Rental Toyota Alphard & Hiace Premio dengan chauffeur profesional untuk Medan, Bandara Kualanamu (KNO), Berastagi & Danau Toba.',
    tag: 'HIFARA MEDAN',
    img: 'hero',
  },
  armada: {
    title: 'Katalog Armada VIP',
    ogTitle: 'Armada Alphard & Hiace Premio',
    desc: 'Pilihan Toyota Alphard HEV & Hiace Premio VIP terawat resmi dengan chauffeur berseragam di Medan.',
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
    desc: 'Mengenal HIFARA Medan — standar baru layanan chauffeur dan rental mobil mewah di Sumatera Utara.',
    tag: 'TENTANG KAMI',
    img: 'pearl',
  },
  kontak: {
    title: 'Kontak & Concierge Medan',
    ogTitle: 'Hubungi Concierge HIFARA',
    desc: 'Konsultasi cepat sewa Alphard & Hiace Premio Medan via WhatsApp atau formulir concierge kami.',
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
    title: 'Masuk Akun',
    ogTitle: 'Portal Pelanggan HIFARA',
    desc: 'Masuk untuk memantau reservasi, unggah bukti DP, dan akses riwayat perjalanan Anda.',
    tag: 'PORTAL AKUN',
    img: 'hero',
    noindex: true,
  },
  daftar: {
    title: 'Daftar Akun',
    ogTitle: 'Buat Akun HIFARA',
    desc: 'Daftar akun pelanggan untuk booking cepat dan pemantauan jadwal perjalanan VIP.',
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
    title: 'Panel Pengelola',
    ogTitle: 'Admin Dashboard HIFARA',
    desc: 'Sistem operasional reservasi, armada, dan laporan PT. Hilya Fatiyah Rachmat.',
    tag: 'PANEL ADMIN',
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
  const fullTitle = p ? `${title} | HIFARA Medan` : title;

  return {
    title: p ? title : { absolute: title },
    description: desc,
    robots: meta.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: 'HIFARA Medan',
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
