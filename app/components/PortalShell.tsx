'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import AlertModal from './AlertModal';

export type PortalAlertItem = {
  id?: string;
  txCode?: string;
  customerName?: string;
  title: string;
  desc: string;
  href: string;
  count?: number;
  tone?: 'gold' | 'blue' | 'red' | 'green';
  channel?: 'booking' | 'ticket';
  category?: 'booking' | 'action' | 'ticket';
  orderStatus?: string;
  statusLabel?: string;
  timeLabel?: string;
  isNew?: boolean;
};

const NOTIF_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'action', label: 'Perlu Aksi' },
  { key: 'aktif', label: 'Aktif' },
  { key: 'arsip', label: 'Selesai & Batal' },
];

const TICKET_NOTIF_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'aktif', label: 'Aktif' },
  { key: 'selesai', label: 'Selesai' },
];

type NavSubItem = {
  slug: string;
  label: string;
  href: string;
};

type NavGroup = {
  id: string;
  section?: string;
  label: string;
  icon:
    | 'dashboard'
    | 'ops'
    | 'partner'
    | 'catalog'
    | 'driver'
    | 'fuel'
    | 'finance'
    | 'analytics'
    | 'cms'
    | 'system'
    | 'bookings'
    | 'account'
    | 'support';
  directHref?: string;
  directSlug?: string;
  items: NavSubItem[];
};

const adminGroups: NavGroup[] = [
  {
    id: 'dashboard',
    section: 'UTAMA',
    label: 'Dashboard',
    icon: 'dashboard',
    directHref: '/admin',
    directSlug: '',
    items: [{ slug: '', label: 'Dashboard', href: '/admin' }],
  },
  {
    id: 'pemesanan',
    section: 'OPERASIONAL',
    label: 'Kelola Pemesanan',
    icon: 'ops',
    items: [
      { slug: 'reservasi', label: 'Reservasi', href: '/admin/reservasi' },
      { slug: 'invoice', label: 'Invoice & Tagihan', href: '/admin/invoice' },
      { slug: 'pembayaran', label: 'Pembayaran', href: '/admin/pembayaran' },
      { slug: 'monitoring', label: 'Monitoring Layanan', href: '/admin/monitoring' },
    ],
  },
  {
    id: 'mitra-r2r',
    label: 'Kemitraan R2R',
    icon: 'partner',
    directHref: '/admin/mitra-r2r',
    directSlug: 'mitra-r2r',
    items: [{ slug: 'mitra-r2r', label: 'Kemitraan R2R', href: '/admin/mitra-r2r' }],
  },
  {
    id: 'support-ticket',
    label: 'Chat & Ticket',
    icon: 'support',
    directHref: '/admin/tiket',
    directSlug: 'tiket',
    items: [{ slug: 'tiket', label: 'Chat & Ticket', href: '/admin/tiket' }],
  },
  {
    id: 'unit-layanan',
    label: 'Kelola Unit & Layanan',
    icon: 'catalog',
    items: [
      { slug: 'armada', label: 'Unit Kendaraan', href: '/admin/armada' },
      { slug: 'paket', label: 'Paket Rental', href: '/admin/paket' },
      { slug: 'layanan-tambahan', label: 'Layanan Tambahan', href: '/admin/layanan-tambahan' },
    ],
  },
  {
    id: 'kelola-driver',
    label: 'Kelola Driver',
    icon: 'driver',
    items: [
      { slug: 'driver', label: 'Data Driver', href: '/admin/driver' },
      { slug: 'log-driver', label: 'Log Aktivitas Driver', href: '/admin/log-driver' },
      { slug: 'upah-driver', label: 'Upah Driver', href: '/admin/upah-driver' },
    ],
  },
  {
    id: 'kelola-bbm',
    label: 'Kelola BBM',
    icon: 'fuel',
    directHref: '/admin/kelola-bbm',
    directSlug: 'kelola-bbm',
    items: [{ slug: 'kelola-bbm', label: 'Kelola BBM', href: '/admin/kelola-bbm' }],
  },
  {
    id: 'keuangan',
    section: 'KEUANGAN & ANALISIS',
    label: 'Keuangan',
    icon: 'finance',
    items: [
      { slug: 'rekap-pemasukan', label: 'Rekap Pemasukan', href: '/admin/rekap-pemasukan' },
      { slug: 'rekap-pengeluaran', label: 'Rekap Pengeluaran', href: '/admin/rekap-pengeluaran' },
      { slug: 'laporan', label: 'Laporan Keuangan', href: '/admin/laporan' },
    ],
  },
  {
    id: 'data-analisis',
    label: 'Data Analisis',
    icon: 'analytics',
    items: [
      { slug: 'pelanggan', label: 'Database Pelanggan', href: '/admin/pelanggan' },
      {
        slug: 'analisis-pemesanan',
        label: 'Analisis Pemesanan',
        href: '/admin/analisis-pemesanan',
      },
    ],
  },
  {
    id: 'konten-cms',
    section: 'WEBSITE & SISTEM',
    label: 'Konten & CMS',
    icon: 'cms',
    items: [
      { slug: 'promo', label: 'Promo & Campaign', href: '/admin/promo' },
      { slug: 'konten', label: 'Konten Website', href: '/admin/konten' },
      { slug: 'faq', label: 'FAQ', href: '/admin/faq' },
      { slug: 'media', label: 'Galeri & Media', href: '/admin/media' },
    ],
  },
  {
    id: 'sistem',
    label: 'Pengaturan Sistem',
    icon: 'system',
    items: [
      { slug: 'pengguna', label: 'Akses Pengguna', href: '/admin/pengguna' },
      { slug: 'pengaturan', label: 'Pengaturan Bisnis', href: '/admin/pengaturan' },
    ],
  },
];

const partnerGroups: NavGroup[] = [
  {
    id: 'r2r-main',
    section: 'DASHBOARD MITRA R2R',
    label: 'Booking Unit Tersedia',
    icon: 'catalog',
    directHref: '/akun/mitra/booking',
    directSlug: 'mitra-booking',
    items: [{ slug: 'mitra-booking', label: 'Booking Unit Tersedia', href: '/akun/mitra/booking' }],
  },
  {
    id: 'r2r-units',
    label: 'Unit & Riwayat Sewa',
    icon: 'ops',
    directHref: '/akun/mitra/unit',
    directSlug: 'mitra-unit',
    items: [{ slug: 'mitra-unit', label: 'Unit & Riwayat Sewa', href: '/akun/mitra/unit' }],
  },
  {
    id: 'r2r-billing',
    label: 'Tagihan & Pembayaran',
    icon: 'finance',
    directHref: '/akun/mitra/tagihan',
    directSlug: 'mitra-tagihan',
    items: [{ slug: 'mitra-tagihan', label: 'Tagihan & Pembayaran', href: '/akun/mitra/tagihan' }],
  },
  {
    id: 'r2r-acc',
    section: 'BISNIS & DUKUNGAN',
    label: 'Akun Bisnis',
    icon: 'partner',
    items: [
      { slug: 'profil', label: 'Logo & Profil Bisnis', href: '/akun/profil' },
      { slug: 'bantuan', label: 'Chat & Ticket Admin', href: '/akun/bantuan' },
    ],
  },
];

const customerGroups: NavGroup[] = [
  {
    id: 'cust-main',
    section: 'PERJALANAN SAYA',
    label: 'Dashboard User',
    icon: 'dashboard',
    items: [
      { slug: '', label: 'Ringkasan Saya', href: '/akun' },
      { slug: 'booking', label: 'Booking Armada', href: '/akun/booking' },
      { slug: 'reservasi', label: 'Riwayat Reservasi', href: '/akun/reservasi' },
      { slug: 'penawaran', label: 'Penawaran Harga', href: '/akun/penawaran' },
      { slug: 'pembayaran', label: 'Pembayaran & DP', href: '/akun/pembayaran' },
    ],
  },
  {
    id: 'cust-r2r',
    section: 'KEMITRAAN R2R',
    label: 'Mitra R2R',
    icon: 'partner',
    directHref: '/akun/mitra',
    directSlug: 'mitra',
    items: [{ slug: 'mitra', label: 'Dashboard Mitra R2R', href: '/akun/mitra' }],
  },
  {
    id: 'cust-acc',
    section: 'AKUN & BANTUAN',
    label: 'Pengaturan Akun',
    icon: 'account',
    items: [
      { slug: 'profil', label: 'Profil Saya', href: '/akun/profil' },
      { slug: 'bantuan', label: 'Chat & Ticket Admin', href: '/akun/bantuan' },
    ],
  },
];

function MenuIcon({ name }: { name: NavGroup['icon'] }) {
  switch (name) {
    case 'dashboard':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z" />
        </svg>
      );
    case 'ops':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case 'partner':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'catalog':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="16.5" cy="17.5" r="1.5" />
        </svg>
      );
    case 'driver':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.2" />
          <path d="M12 14.2V21M3.5 9.5h17" />
        </svg>
      );
    case 'fuel':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 22V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
          <path d="M14 13h2a2 2 0 0 1 2 2v3a2 2 0 0 0 4 0v-7l-3-3" />
          <line x1="2" y1="22" x2="16" y2="22" />
        </svg>
      );
    case 'analytics':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'cms':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      );
    case 'finance':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20" />
        </svg>
      );
    case 'system':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z" />
        </svg>
      );
    case 'support':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    default:
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
  }
}

export default function PortalShell({
  admin,
  portalMode,
  section,
  userName,
  userRole,
  userEmail,
  userAvatar = '',
  alerts = [],
  notice,
  logoutSlot,
  children,
}: {
  admin: boolean;
  portalMode?: 'admin' | 'partner' | 'customer';
  section: string;
  userName: string;
  userRole: string;
  userEmail: string;
  userAvatar?: string;
  alerts?: PortalAlertItem[];
  notice: string;
  logoutSlot: React.ReactNode;
  children: React.ReactNode;
}) {
  const mode: 'admin' | 'partner' | 'customer' = portalMode || (admin ? 'admin' : 'customer');
  const isPartner = mode === 'partner';
  const groups = admin ? adminGroups : isPartner ? partnerGroups : customerGroups;
  const activeGroupId =
    groups.find((g) => g.items.some((it) => it.slug === section))?.id || groups[0].id;

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adminTheme, setAdminTheme] = useState<'dark' | 'light'>('dark');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    groups.forEach((g) => {
      initial[g.id] = g.id === activeGroupId || g.id === groups[0].id;
    });
    return initial;
  });
  const [search, setSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifChannel, setNotifChannel] = useState<'booking' | 'ticket'>('booking');
  const [notifFilter, setNotifFilter] = useState('all');
  const [ticketFilter, setTicketFilter] = useState('all');
  const [profileOpen, setProfileOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const profileWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setOpenGroups((prev) => ({ ...prev, [activeGroupId]: true }));
    setMobileOpen(false);
    setProfileOpen(false);
  }, [activeGroupId, section]);

  useEffect(() => {
    if (!profileOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (profileWrapRef.current && target && !profileWrapRef.current.contains(target)) {
        setProfileOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProfileOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [profileOpen]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('hifara_sidebar_collapsed');
      if (saved === '1') setCollapsed(true);
      const savedTheme = window.localStorage.getItem('hifara_admin_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') setAdminTheme(savedTheme);
    } catch {
      /* ignore */
    }
  }, []);

  function toggleAdminTheme() {
    setAdminTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem('hifara_admin_theme', next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  function toggleCollapse() {
    setCollapsed((v) => {
      const next = !v;
      try {
        window.localStorage.setItem('hifara_sidebar_collapsed', next ? '1' : '0');
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  function toggleGroup(id: string) {
    if (collapsed) {
      setCollapsed(false);
      setOpenGroups((prev) => ({ ...prev, [id]: true }));
      return;
    }
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const allItems = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const searchMatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return allItems.filter((it) => it.label.toLowerCase().includes(q)).slice(0, 6);
  }, [search, allItems]);

  const resolvedAvatar =
    userAvatar ||
    (admin ? '/images/avatar-admin-cs.svg' : isPartner ? '/images/r2r-logo-nusantara.png' : '');
  const bookingAlerts = useMemo(
    () => alerts.filter((a) => (a.channel || (a.category === 'ticket' ? 'ticket' : 'booking')) === 'booking'),
    [alerts]
  );
  const ticketAlerts = useMemo(
    () => alerts.filter((a) => (a.channel || (a.category === 'ticket' ? 'ticket' : 'booking')) === 'ticket'),
    [alerts]
  );

  const bookingNewCount = useMemo(
    () =>
      bookingAlerts.reduce((sum, a) => {
        if (a.category === 'action') return sum + (a.count ?? 1);
        if (a.isNew) return sum + 1;
        return sum;
      }, 0),
    [bookingAlerts]
  );

  const ticketNewCount = useMemo(
    () =>
      ticketAlerts.reduce((sum, a) => {
        if (a.category === 'action') return sum + (a.count ?? 1);
        if (a.isNew) return sum + 1;
        return sum;
      }, 0),
    [ticketAlerts]
  );

  const totalBadge = bookingNewCount + ticketNewCount;

  const matchesNotifFilter = (a: PortalAlertItem, key: string) => {
    if (key === 'all') return true;
    const st = a.orderStatus || '';
    if (key === 'action') {
      return (
        !!a.isNew ||
        a.category === 'action' ||
        ['menunggu_dp', 'menunggu_verifikasi', 'menunggu_penawaran', 'penawaran_tersedia', 'minta_batal'].includes(st)
      );
    }
    if (key === 'aktif') return st === 'terkonfirmasi' || st === 'berlangsung';
    if (key === 'arsip') return ['selesai', 'dibatalkan', 'kedaluwarsa', 'minta_batal'].includes(st);
    return true;
  };

  const matchesTicketFilter = (a: PortalAlertItem, key: string) => {
    if (key === 'all') return true;
    const st = a.orderStatus || '';
    if (key === 'aktif') return st !== 'resolved';
    if (key === 'selesai') return st === 'resolved';
    return true;
  };

  const filteredAlerts = useMemo(() => {
    if (notifChannel === 'ticket') {
      return ticketAlerts.filter((a) => matchesTicketFilter(a, ticketFilter));
    }
    return admin ? bookingAlerts.filter((a) => matchesNotifFilter(a, notifFilter)) : bookingAlerts;
  }, [notifChannel, ticketAlerts, bookingAlerts, admin, notifFilter, ticketFilter]);

  const initials = (userName || 'HF')
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() || '')
    .join('');

  const themeClass =
    adminTheme === 'light'
      ? 'is-admin-theme is-admin-light'
      : 'is-admin-theme is-admin-dark';
  const sidebarLogoSrc = adminTheme === 'light' ? '/hifara-dark.svg' : '/hifara-light.svg';
  const sidebarLogomarkSrc =
    adminTheme === 'light'
      ? '/images/logomark-hifara-dark.svg'
      : '/images/logomark-hifara-light.svg';

  const mobileTabs = admin
    ? [
        { slug: '', label: 'Beranda', href: '/admin', icon: 'dashboard' as const },
        { slug: 'reservasi', label: 'Reservasi', href: '/admin/reservasi', icon: 'ops' as const },
        { slug: 'invoice', label: 'Invoice', href: '/admin/invoice', icon: 'finance' as const },
        { slug: 'armada', label: 'Armada', href: '/admin/armada', icon: 'catalog' as const },
      ]
    : isPartner
    ? [
        { slug: 'mitra-booking', label: 'Booking', href: '/akun/mitra/booking', icon: 'catalog' as const },
        { slug: 'mitra-unit', label: 'Unit Sewa', href: '/akun/mitra/unit', icon: 'ops' as const },
        { slug: 'mitra-tagihan', label: 'Tagihan', href: '/akun/mitra/tagihan', icon: 'finance' as const },
        { slug: 'profil', label: 'Bisnis', href: '/akun/profil', icon: 'partner' as const },
      ]
    : [
        { slug: '', label: 'Beranda', href: '/akun', icon: 'dashboard' as const },
        { slug: 'booking', label: 'Booking', href: '/akun/booking', icon: 'catalog' as const },
        { slug: 'reservasi', label: 'Reservasi', href: '/akun/reservasi', icon: 'ops' as const },
        { slug: 'profil', label: 'Profil', href: '/akun/profil', icon: 'account' as const },
      ];

  return (
    <div className={`dash-shell ${collapsed ? 'is-collapsed' : ''} ${themeClass}`}>
      <AlertModal message={notice} />

      {mobileOpen && (
        <div
          className="dash-mobile-scrim"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`dash-sidebar ${mobileOpen ? 'is-mobile-open' : ''}`}>
        <div className="dash-brand-bar">
          <Link
            href={admin ? '/admin' : isPartner ? '/akun/mitra/booking' : '/akun'}
            className="dash-brand-link"
            aria-label="HIFARA Dashboard"
          >
            {collapsed ? (
              <img src={sidebarLogomarkSrc} alt="HIFARA" className="dash-brand-mini-img" />
            ) : (
              <img src={sidebarLogoSrc} alt="HIFARA" className="dash-brand-img" />
            )}
          </Link>
          <button
            type="button"
            className="dash-sidebar-close-mobile"
            onClick={() => setMobileOpen(false)}
            aria-label="Tutup menu"
          >
            ×
          </button>
        </div>

        <div className="dash-nav-scroll">
          {groups.map((group) => {
            const isDirect = Boolean(group.directHref);
            const isOpen = !!openGroups[group.id];
            const hasActive = isDirect
              ? section === group.directSlug
              : group.items.some((i) => i.slug === section);
            return (
              <div className="dash-group" key={group.id}>
                {group.section && !collapsed && (
                  <div className="dash-group-label">{group.section}</div>
                )}
                {isDirect && group.directHref ? (
                  <Link
                    href={group.directHref}
                    className={`dash-group-trigger ${hasActive ? 'is-active' : ''}`}
                    title={group.label}
                  >
                    <span className="dash-ico">
                      <MenuIcon name={group.icon} />
                    </span>
                    {!collapsed && <span className="dash-group-name">{group.label}</span>}
                  </Link>
                ) : (
                  <>
                    <button
                      type="button"
                      className={`dash-group-trigger ${hasActive ? 'is-active' : ''}`}
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={isOpen}
                      title={group.label}
                    >
                      <span className="dash-ico">
                        <MenuIcon name={group.icon} />
                      </span>
                      {!collapsed && (
                        <>
                          <span className="dash-group-name">{group.label}</span>
                          <span className={`dash-chevron ${isOpen ? 'open' : ''}`}>›</span>
                        </>
                      )}
                    </button>

                    {!collapsed && isOpen && (
                      <div className="dash-sublist">
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`dash-sublink ${item.slug === section ? 'active' : ''}`}
                          >
                            <span className="dash-subdot" />
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        <div className="dash-sidebar-foot">
          <Link href="/" className="dash-foot-link" title="Lihat Website Publik">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            {!collapsed && <span>Lihat Website</span>}
          </Link>
        </div>
      </aside>

      <div className="dash-body">
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              type="button"
              className="dash-mobile-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Buka menu navigasi"
            >
              ☰
            </button>

            <button
              type="button"
              className="dash-desktop-toggle"
              onClick={toggleCollapse}
              title={collapsed ? 'Perbesar menu sidebar' : 'Perkecil menu sidebar'}
              aria-label={collapsed ? 'Perbesar menu sidebar' : 'Perkecil menu sidebar'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <line x1="9" y1="3" x2="9" y2="21" />
                {collapsed ? <path d="m13 9 3 3-3 3" /> : <path d="m15 9-3 3 3 3" />}
              </svg>
            </button>

            <div className="dash-search-box">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari menu, reservasi, armada..."
                aria-label="Cari menu dashboard"
              />
              {searchMatches.length > 0 && (
                <div className="dash-search-drop">
                  {searchMatches.map((m) => (
                    <Link
                      key={m.href}
                      href={m.href}
                      onClick={() => setSearch('')}
                    >
                      {m.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="dash-topbar-right">
            <button
              type="button"
              role="switch"
              aria-checked={adminTheme === 'light'}
              className={`theme-sky-switch ${adminTheme === 'light' ? 'is-light' : 'is-dark'}`}
              onClick={toggleAdminTheme}
              title={adminTheme === 'dark' ? 'Beralih ke Mode Terang (Light)' : 'Beralih ke Mode Gelap (Dark)'}
              aria-label="Ubah tema gelap atau terang"
            >
              <span className="theme-sky-stars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="theme-sky-clouds" aria-hidden="true">
                <i />
                <i />
              </span>
              <span className="theme-sky-thumb" aria-hidden="true">
                <svg
                  className="theme-thumb-moon"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                <svg
                  className="theme-thumb-sun"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" fill="currentColor" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </span>
            </button>
            {!admin && section !== 'mitra-booking' && section !== 'booking' && (
              <Link
                href={isPartner ? '/akun/mitra/booking' : '/akun/booking'}
                className="btn gold btn-sm dash-topbar-book-btn"
              >
                {isPartner ? '+ Booking Unit R2R' : '+ Booking Armada'}
              </Link>
            )}
            <Link href="/" className="dash-icon-btn" title="Buka Website Publik" aria-label="Buka Website Publik">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
              </svg>
            </Link>

            <button
              type="button"
              className="dash-icon-btn"
              onClick={() => setNotifOpen(true)}
              title="Notifikasi & Tindakan"
              aria-label="Notifikasi"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              {totalBadge > 0 && <span className="dash-badge">{totalBadge > 99 ? '99+' : totalBadge}</span>}
            </button>

            <div className="dash-profile-wrap" ref={profileWrapRef}>
              <button
                type="button"
                className="dash-profile-btn"
                onClick={() => setProfileOpen((v) => !v)}
                aria-expanded={profileOpen}
              >
                <span className="dash-avatar-wrap" aria-hidden="true">
                  <span className="dash-avatar">
                    {resolvedAvatar ? (
                      <img src={resolvedAvatar} alt={userName || 'Profil'} className="dash-avatar-img" />
                    ) : (
                      initials || 'HF'
                    )}
                  </span>
                  {admin && <span className="dash-online-dot" title="Admin Online" />}
                </span>
                <span className="dash-profile-meta">
                  <strong>{userName || (admin ? 'Admin HIFARA' : 'Pelanggan')}</strong>
                  <small>{admin ? 'Administrator' : userRole}</small>
                </span>
              </button>

              {profileOpen && (
                <div className="dash-profile-drop">
                  <div className="dash-profile-head">
                    <strong>{userName || 'HIFARA User'}</strong>
                    <small>{userEmail}</small>
                  </div>
                  <Link
                    href={admin ? '/admin/profil' : '/akun/profil'}
                    className="dash-profile-menu-item"
                    onClick={() => setProfileOpen(false)}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span>{isPartner ? 'Edit Logo & Profil Bisnis' : 'Lihat Profil'}</span>
                  </Link>
                  {admin && (
                    <Link
                      href="/admin/pengaturan"
                      className="dash-profile-menu-item"
                      onClick={() => setProfileOpen(false)}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z" />
                      </svg>
                      <span>Pengaturan Bisnis</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    className="dash-profile-logout-item"
                    onClick={() => {
                      setProfileOpen(false);
                      setConfirmLogout(true);
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span>Keluar dari Akun</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="dash-main">
          <div className="dash-breadcrumb">
            <span>
              {admin
                ? 'Dashboard Admin'
                : isPartner
                ? 'Dashboard Mitra Rental (R2R)'
                : 'Portal Pelanggan'}
            </span>
            <span>/</span>
            <strong>
              {section === 'profil'
                ? isPartner
                  ? 'Profil Bisnis & PIC'
                  : 'Lihat Profil'
                : allItems.find((i) => i.slug === section)?.label ||
                  (isPartner ? 'Dashboard Mitra R2R' : 'Dashboard')}
            </strong>
          </div>
          {children}
        </main>

        <footer className="dash-footer">
          <span>© {new Date().getFullYear()} HIFARA · PT. Hilya Fatiyah Rachmat</span>
          <span>Executive Operations System</span>
        </footer>
      </div>

      {/* MOBILE APP BOTTOM NAVIGATION BAR */}
      <nav className="dash-mobile-tabbar no-print" aria-label="Navigasi cepat mobile">
        {mobileTabs.map((t) => {
          const isAct = section === t.slug;
          return (
            <Link key={t.href} href={t.href} className={`dash-mob-tab ${isAct ? 'active' : ''}`}>
              <span className="dash-mob-ico">
                <MenuIcon name={t.icon} />
              </span>
              <span>{t.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          className={`dash-mob-tab ${mobileOpen ? 'active' : ''}`}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="dash-mob-ico">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </span>
          <span>Menu</span>
        </button>
      </nav>

      {confirmLogout && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dash-logout-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmLogout(false);
          }}
        >
          <div className="modal-card modal-alert tone-warning">
            <div className="modal-icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </div>
            <h3 id="dash-logout-title">Yakin Ingin Keluar?</h3>
            <p className="modal-text">
              Sesi {admin ? 'Dashboard Admin' : 'Portal Pelanggan'} Anda akan diakhiri dan Anda
              akan kembali ke halaman beranda HIFARA.
            </p>
            <div className="modal-actions modal-actions-row">
              <button
                type="button"
                className="btn light"
                onClick={() => setConfirmLogout(false)}
              >
                Batal
              </button>
              <div className="logout-confirm-slot">{logoutSlot}</div>
            </div>
          </div>
        </div>
      )}

      {notifOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dash-notif-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setNotifOpen(false);
          }}
        >
          <div className="modal-card modal-notif">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup notifikasi"
              onClick={() => setNotifOpen(false)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="notif-modal-head">
              <div className="notif-head-orb" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
              </div>
              <div className="notif-head-copy">
                <h3 id="dash-notif-title">
                  {admin
                    ? 'Pusat Notifikasi Admin'
                    : isPartner
                    ? 'Notifikasi Mitra Rental (R2R)'
                    : 'Notifikasi Saya'}
                </h3>
                <p className="notif-head-sub">
                  {bookingAlerts.length} pemesanan · {ticketAlerts.length} ticket &amp; chat
                </p>
              </div>
            </div>

            {/* 2-Channel Switcher: Pemesanan vs Ticket & Chat */}
            <div className="notif-channel-switch" role="tablist" aria-label="Pilih kategori notifikasi">
              <button
                type="button"
                role="tab"
                aria-selected={notifChannel === 'booking'}
                className={`notif-channel-btn ${notifChannel === 'booking' ? 'is-active' : ''}`}
                onClick={() => setNotifChannel('booking')}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <span>Pemesanan</span>
                <span className={`notif-channel-badge ${bookingNewCount > 0 ? 'has-new' : ''}`}>
                  {bookingNewCount > 0 ? bookingNewCount : bookingAlerts.length}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={notifChannel === 'ticket'}
                className={`notif-channel-btn ${notifChannel === 'ticket' ? 'is-active' : ''}`}
                onClick={() => setNotifChannel('ticket')}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span>Ticket &amp; Chat</span>
                <span className={`notif-channel-badge ${ticketNewCount > 0 ? 'has-new' : ''}`}>
                  {ticketNewCount > 0 ? ticketNewCount : ticketAlerts.length}
                </span>
              </button>
            </div>

            {notifChannel === 'booking' && admin && bookingAlerts.length > 0 && (
              <div className="notif-filter-bar" role="tablist" aria-label="Filter notifikasi pemesanan">
                {NOTIF_FILTERS.map((f) => {
                  const cnt = bookingAlerts.filter((a) => matchesNotifFilter(a, f.key)).length;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      role="tab"
                      aria-selected={notifFilter === f.key}
                      className={`notif-filter-pill ${notifFilter === f.key ? 'active' : ''}`}
                      onClick={() => setNotifFilter(f.key)}
                    >
                      <span>{f.label}</span>
                      <span className="notif-filter-cnt">{cnt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {notifChannel === 'ticket' && ticketAlerts.length > 0 && (
              <div className="notif-filter-bar" role="tablist" aria-label="Filter notifikasi ticket dan chat">
                {TICKET_NOTIF_FILTERS.map((f) => {
                  const cnt = ticketAlerts.filter((a) => matchesTicketFilter(a, f.key)).length;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      role="tab"
                      aria-selected={ticketFilter === f.key}
                      className={`notif-filter-pill ${ticketFilter === f.key ? 'active' : ''}`}
                      onClick={() => setTicketFilter(f.key)}
                    >
                      <span>{f.label}</span>
                      <span className="notif-filter-cnt">{cnt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {filteredAlerts.length ? (
              <div className="notif-list">
                {filteredAlerts.map((a, i) => {
                  const tone = a.tone || 'gold';
                  return (
                    <Link
                      key={(a.id || a.title) + i}
                      href={a.href}
                      className={`notif-row tone-${tone}`}
                      onClick={() => setNotifOpen(false)}
                    >
                      <span className={`notif-ico-orb tone-${tone}`} aria-hidden="true">
                        {tone === 'red' ? (
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                          </svg>
                        ) : tone === 'green' ? (
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        ) : tone === 'blue' ? (
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                          </svg>
                        ) : (
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                          </svg>
                        )}
                      </span>
                      <div className="notif-row-main">
                        <div className="notif-row-head">
                          {a.txCode && <span className="notif-tx-code">{a.txCode}</span>}
                          <strong className="notif-customer-name">
                            {a.customerName || a.title}
                          </strong>
                          {a.isNew && <span className="notif-new-dot">Baru</span>}
                        </div>
                        <p className="notif-unit-line">
                          {a.txCode && (
                            a.channel === 'ticket' ? (
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                              </svg>
                            ) : (
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
                                <circle cx="7.5" cy="17.5" r="1.5" />
                                <circle cx="16.5" cy="17.5" r="1.5" />
                              </svg>
                            )
                          )}
                          <span>{a.desc}</span>
                        </p>
                        {(a.timeLabel || a.statusLabel) && (
                          <div className="notif-row-meta">
                            {a.timeLabel && (
                              <small className="notif-time-stamp">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <circle cx="12" cy="12" r="10" />
                                  <polyline points="12 6 12 12 16 14" />
                                </svg>
                                {a.timeLabel}
                              </small>
                            )}
                            {a.statusLabel && (
                              <span className={`notif-status-tag tone-${tone}`}>
                                {a.statusLabel}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      {a.count !== undefined ? (
                        <span className="notif-count">{a.count}</span>
                      ) : (
                        <span className="notif-go-orb" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="modal-text">
                {notifChannel === 'ticket'
                  ? 'Belum ada notifikasi ticket atau chat pada filter ini.'
                  : bookingAlerts.length
                  ? 'Tidak ada notifikasi pemesanan pada filter status ini.'
                  : 'Semua antrean pemesanan sudah bersih. Tidak ada notifikasi baru saat ini.'}
              </p>
            )}
            <div className="modal-actions modal-actions-row">
              {notifChannel === 'ticket' ? (
                <Link
                  href={admin ? '/admin/tiket' : '/akun/bantuan'}
                  className="btn light"
                  onClick={() => setNotifOpen(false)}
                >
                  Buka Pusat Ticket &amp; Chat →
                </Link>
              ) : (
                <Link
                  href={
                    admin
                      ? '/admin/reservasi'
                      : isPartner
                      ? '/akun/mitra/unit'
                      : '/akun/reservasi'
                  }
                  className="btn light"
                  onClick={() => setNotifOpen(false)}
                >
                  {admin
                    ? 'Semua Reservasi →'
                    : isPartner
                    ? 'Unit & Riwayat Sewa →'
                    : 'Riwayat Reservasi →'}
                </Link>
              )}
              <button type="button" className="btn gold" onClick={() => setNotifOpen(false)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
