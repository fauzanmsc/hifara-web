import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FleetCatalog from "../components/FleetCatalog";
import PartnerR2RDashboard, { type PartnerDispatchInfo } from "../components/PartnerR2RDashboard";
import R2RApplicationForm from "../components/R2RApplicationForm";
import AvatarCropField from "../components/AvatarCropField";
import SupportTicketCenter from "../components/SupportTicketCenter";
import { ProofPreviewButton } from "../components/MediaPreviewModal";
import FileDropPreviewField from "../components/FileDropPreviewField";
import ChangePasswordModal from "../components/ChangePasswordModal";
import { requireUser, waktu } from "../../lib/db";
import { listAllSavedInvoices } from "../../lib/invoice-store";
import { listServiceDispatches } from "../../lib/ops-store";
import { serviceStatusLabel } from "../../lib/ops-types";
import { buildR2RBillingLedger, r2rPartnerStatusLabel } from "../../lib/r2r";
import { getR2RPartnerByUserId, listR2RPayments } from "../../lib/r2r-store";
import { listSupportTickets } from "../../lib/support-tickets-store";
import { enrichFleetRow } from "../../lib/showcase";
import { resolveAdminWa } from "../../lib/whatsapp";
import { customerAction, r2rPartnerAction, supportTicketAction } from "../actions";
import {
  Btn,
  DataTable,
  Empty,
  Hidden,
  Input,
  Status,
  bookingStatus,
  buildCatalogVehicles,
  list,
  listWhere,
  one,
  publicAddonsList,
  publicPackagesList,
  settings,
  type Search,
  val,
} from "./shared";
import { BookingTable, Detail, Invoice, PaymentTable, Portal } from "./PortalShared";

export async function Customer({ path, q }: { path: string[]; q: Search }) {
  const a = await requireUser();
  if (a.profile?.role === 'admin') {
    redirect('/admin');
  }
  const p = path[1] || '';
  const id = path[2];
  const r2rPartner = await getR2RPartnerByUserId(a.user.id);
  const isApprovedPartner = r2rPartner?.status === 'approved';

  // Akun Mitra Rental (R2R) aktif bertindak sebagai Bisnis -> langsung masuk halaman Booking Unit Mitra
  if (isApprovedPartner && p === '') {
    redirect('/akun/mitra/booking');
  }

  // Backward-compatibility redirect dari URL lama /akun/mitra-r2r/... ke /akun/mitra/...
  if (p === 'mitra-r2r') {
    const legacyTab = val(q, 'tab');
    const sub =
      id && ['booking', 'unit', 'tagihan'].includes(id)
        ? id
        : legacyTab === 'unit' || legacyTab === 'tagihan'
        ? legacyTab
        : '';
    redirect(sub ? `/akun/mitra/${sub}` : '/akun/mitra');
  }

  let body: React.ReactNode;
  let activeSection = p;

  if (p === 'mitra') {
    const [partner, cfg] = [r2rPartner, await settings()];
    const cleanWa = resolveAdminWa(cfg?.phone);

    if (partner && partner.status === 'approved') {
      // Redirect /akun/mitra atau ?tab=... ke route halaman sendiri
      if (!id || !['booking', 'unit', 'tagihan'].includes(id)) {
        const legacyTab = val(q, 'tab');
        const targetSub =
          legacyTab === 'unit' || legacyTab === 'tagihan' ? legacyTab : 'booking';
        redirect(`/akun/mitra/${targetSub}`);
      }

      const activeView = id as 'booking' | 'unit' | 'tagihan';
      activeSection =
        activeView === 'unit'
          ? 'mitra-unit'
          : activeView === 'tagihan'
          ? 'mitra-tagihan'
          : 'mitra-booking';
      const [userBookings, r2rPays, savedInvoices, dbFleet, dbPackages, dbAddons, dispatches] =
        await Promise.all([
          listWhere('bookings', 'customer_id', a.user.id),
          listR2RPayments({ userId: a.user.id }),
          listAllSavedInvoices(),
          list('fleet'),
          publicPackagesList(),
          publicAddonsList(),
          listServiceDispatches(),
        ]);

      const todayYmd = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
      const { items: billingItems, summary } = buildR2RBillingLedger({
        bookings: userBookings,
        partners: [partner],
        payments: r2rPays,
        invoices: savedInvoices,
        todayYmd,
      });

      const dispatchesByCode: Record<string, PartnerDispatchInfo> = {};
      for (const [dispatchCode, d] of Object.entries(dispatches)) {
        const firstUnit = d.units?.[0];
        dispatchesByCode[dispatchCode] = {
          driverName: firstUnit?.driverName || '',
          driverPhone: firstUnit?.driverPhone || '',
          plateNumber: firstUnit?.plateNumber || '',
          monitoringStatus: serviceStatusLabel(d.status),
        };
      }

      const activeFleet = dbFleet
        .filter((x) => x.active)
        .map((x) => {
          const e = enrichFleetRow(x);
          return {
            id: String(x.id),
            name: String(x.name || e.name),
            capacity: Number(x.capacity || e.capacity || 6),
            category: String(e.category || 'Executive Fleet'),
            image: String(e.image || '/images/alphard-executive.jpg'),
          };
        });

      body = (
        <PartnerR2RDashboard
          partner={partner}
          summary={summary}
          billingItems={billingItems}
          fleet={activeFleet}
          packages={dbPackages
            .filter((x) => x.active)
            .map((pk) => ({
              id: String(pk.id),
              name: String(pk.name || 'Paket Rental'),
              price: Number(pk.price || 0),
              quoteOnly: Boolean(pk.quote_only),
            }))}
          addons={dbAddons
            .filter((x) => x.active)
            .map((ad) => ({
              id: String(ad.id),
              name: String(ad.name || 'Layanan Tambahan'),
              price: Number(ad.price || 0),
            }))}
          dispatchesByCode={dispatchesByCode}
          bankDetails={String(cfg?.bank_details || '')}
          adminWa={cleanWa}
          view={activeView}
          action={r2rPartnerAction}
        />
      );
    } else {
      body = (
        <div className="r2r-gate-wrap">
          <div className="r2r-hero-banner">
            <div className="r2r-hero-copy">
              <div className="r2r-hero-badges">
                <span className="r2r-term-badge">Kemitraan R2R · Rental to Rental</span>
                {partner && (
                  <span className={`r2r-bill-pill is-${partner.status === 'rejected' || partner.status === 'suspended' ? 'overdue' : 'menunggu_validasi'}`}>
                    {r2rPartnerStatusLabel(partner.status)}
                  </span>
                )}
              </div>
              <h1>Dashboard Kemitraan R2R HIFARA</h1>
              <p>
                Booking langsung unit tersedia di HIFARA, pantau riwayat pemakaian unit, dan kelola
                tagihan kemitraan Anda dalam satu dashboard khusus.
              </p>
            </div>
          </div>

          {partner?.status === 'pending' ? (
            <div className="dash-card r2r-panel r2r-status-card">
              <span className="eyebrow">Status Pengajuan</span>
              <h2>Pengajuan Kemitraan Sedang Ditinjau Admin HIFARA</h2>
              <p>
                Data usaha <strong>{partner.companyName}</strong> ({partner.businessType}) atas nama
                PIC <strong>{partner.picName}</strong> telah kami terima. Akses Dashboard Khusus
                Mitra R2R akan terbuka otomatis segera setelah disetujui oleh Admin HIFARA.
              </p>
              <div className="r2r-status-meta">
                <div>
                  <small>Nama CV / PT / Bisnis</small>
                  <strong>{partner.companyName}</strong>
                </div>
                <div>
                  <small>Alamat Kantor</small>
                  <strong>
                    {partner.officeAddress}
                    {partner.city ? `, ${partner.city}` : ''}
                  </strong>
                </div>
                <div>
                  <small>PIC &amp; WhatsApp</small>
                  <strong>
                    {partner.picName} · {partner.picPhone}
                  </strong>
                </div>
              </div>
            </div>
          ) : partner?.status === 'suspended' ? (
            <div className="dash-card r2r-panel r2r-status-card is-danger">
              <span className="eyebrow">Akses Ditangguhkan</span>
              <h2>Kemitraan R2R {partner.companyName} Sedang Ditangguhkan</h2>
              <p>
                {partner.approvalNote ||
                  'Akses booking R2R sementara ditangguhkan oleh Admin HIFARA. Silakan hubungi tim admin untuk klarifikasi atau penyelesaian tagihan.'}
              </p>
              <div className="actions">
                <a
                  href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                    `Halo Admin HIFARA, saya ${partner.picName} (${partner.companyName}) ingin menanyakan status penangguhan Kemitraan R2R.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn gold btn-sm"
                >
                  Hubungi Admin HIFARA via WA
                </a>
              </div>
            </div>
          ) : (
            <div className="dash-card r2r-panel r2r-apply-card">
              {partner?.status === 'rejected' && (
                <div className="r2r-overdue-alert" style={{ marginBottom: 18 }}>
                  <div>
                    <strong>Pengajuan Sebelumnya Ditolak</strong>
                    <p style={{ marginBottom: 0 }}>
                      {partner.approvalNote ||
                        'Silakan perbaiki data profil usaha Anda di bawah ini lalu kirim ulang pengajuan.'}
                    </p>
                  </div>
                </div>
              )}
              <R2RApplicationForm
                action={r2rPartnerAction}
                defaultName={a.profile?.name || ''}
                defaultPhone={a.profile?.phone || ''}
                defaultEmail={a.user.email || ''}
                existing={partner}
                backPath="/akun/mitra"
              />
            </div>
          )}
        </div>
      );
    }
  } else if (p === 'booking') {
    const [dbFleet, cfg] = await Promise.all([list('fleet'), settings()]);
    const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
    const cleanWa = resolveAdminWa(cfg?.phone);
    body = (
      <div className="r2r-dash">
        <div className="r2r-hero-banner">
          <div className="r2r-hero-copy">
            <div className="r2r-hero-badges">
              <span className="r2r-live-badge">
                <span className="r2r-live-dot" aria-hidden="true" />
                Booking Unit · Pelanggan VIP
              </span>
            </div>
            <h1>Pilih Armada Toyota Alphard &amp; Hiace Premio</h1>
            <p>
              Pilih unit di bawah ini untuk langsung membuka formulir booking unit (standar 12
              jam/hari) dengan data akun Anda terisi otomatis.
            </p>
          </div>
        </div>
        <FleetCatalog vehicles={vehicles} showFilter waPhone={cleanWa} />
      </div>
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
    const bs = await listWhere('bookings', 'customer_id', a.user.id);
    const active = bs.filter((x) =>
      ['menunggu_dp', 'menunggu_verifikasi', 'terkonfirmasi', 'berlangsung'].includes(bookingStatus(x))
    );
    const doneCount = bs.filter((x) => x.status === 'selesai').length;
    const offerCount = bs.filter((x) => x.status === 'penawaran_tersedia').length;

    body = (
      <div className="r2r-dash">
        <div className="r2r-hero-banner">
          <div className="r2r-hero-copy">
            <div className="r2r-hero-badges">
              <span className="r2r-live-badge">
                <span className="r2r-live-dot" aria-hidden="true" />
                Portal Pelanggan HIFARA
              </span>
              {r2rPartner?.status === 'pending' && (
                <span className="r2r-bill-pill is-menunggu_validasi">
                  Pengajuan Mitra R2R Diproses
                </span>
              )}
            </div>
            <h1>
              {p === 'reservasi'
                ? 'Riwayat Reservasi Saya'
                : p === 'penawaran'
                ? 'Penawaran Perjalanan'
                : 'Selamat Datang, ' + (a.profile?.name || 'Pelanggan') + '!'}
            </h1>
            <p>
              Kelola jadwal perjalanan, status pembayaran, invoice resmi, dan informasi akun Anda
              dalam satu dashboard terintegrasi.
            </p>
          </div>
          <div className="r2r-hero-actions">
            <Btn href="/akun/booking" kind="gold btn-shine btn-sm">
              + Booking Armada
            </Btn>
            <Btn href="/akun/mitra" kind="outline btn-sm">
              {r2rPartner?.status === 'pending'
                ? 'Cek Status Mitra R2R'
                : 'Daftar Kemitraan R2R'}
            </Btn>
          </div>
        </div>

        {!p && (
          <div className="r2r-kpi-grid is-3-col">
            <div className="r2r-kpi-card">
              <span className="r2r-kpi-ico is-blue" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 17h2a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.4-1.9L18 10l-2.4-3.6A2 2 0 0 0 14 5.5H8.5a2 2 0 0 0-1.7 1L4.6 10l-1.9.9A2 2 0 0 0 2 12.7V16a1 1 0 0 0 1 1h2" />
                  <circle cx="7.5" cy="17" r="2" />
                  <circle cx="16.5" cy="17" r="2" />
                </svg>
              </span>
              <div>
                <small>Reservasi Aktif</small>
                <strong>{active.length} Perjalanan</strong>
              </div>
            </div>

            <div className="r2r-kpi-card">
              <span className="r2r-kpi-ico is-green" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </span>
              <div>
                <small>Perjalanan Selesai</small>
                <strong>{doneCount} Trip</strong>
              </div>
            </div>

            <div className="r2r-kpi-card">
              <span className="r2r-kpi-ico is-gold" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </span>
              <div>
                <small>Penawaran Tersedia</small>
                <strong>{offerCount} Penawaran</strong>
              </div>
            </div>
          </div>
        )}

        <section className="dash-card r2r-panel">
          <div className="r2r-panel-head">
            <div>
              <span className="eyebrow">Daftar Reservasi</span>
              <h3>{p ? 'Seluruh Data Reservasi' : 'Reservasi Terbaru Anda'}</h3>
            </div>
            <Btn href="/armada" kind="light btn-sm">
              Jelajahi Katalog Mobil ↗
            </Btn>
          </div>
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
      </div>
    );
  } else if (p === 'pembayaran') {
    const userPayments = await listWhere('payments', 'customer_id', a.user.id);
    body = (
      <div className="r2r-dash">
        <div className="r2r-hero-banner">
          <div className="r2r-hero-copy">
            <div className="r2r-hero-badges">
              <span className="r2r-term-badge">Riwayat Transaksi</span>
            </div>
            <h1>Pembayaran Saya</h1>
            <p>
              Pantau status verifikasi pembayaran Anda. Untuk mengunggah bukti transfer baru, buka
              halaman detail reservasi terkait.
            </p>
          </div>
          <div className="r2r-hero-actions">
            <Btn href="/akun/reservasi" kind="gold btn-sm">
              Buka Daftar Reservasi →
            </Btn>
          </div>
        </div>
        <section className="dash-card r2r-panel">
          <div className="r2r-panel-head">
            <div>
              <span className="eyebrow">Daftar Pembayaran</span>
              <h3>Riwayat Bukti Transfer ({userPayments.length})</h3>
            </div>
          </div>
          <PaymentTable items={userPayments} />
        </section>
      </div>
    );
  } else if (p === 'notifikasi') {
    const notes = await list('notifications');
    body = (
      <div className="r2r-dash">
        <div className="r2r-hero-banner">
          <div className="r2r-hero-copy">
            <div className="r2r-hero-badges">
              <span className="r2r-live-badge">
                <span className="r2r-live-dot" aria-hidden="true" />
                {isApprovedPartner ? 'Notifikasi Mitra Rental (R2R)' : 'Pusat Notifikasi'}
              </span>
            </div>
            <h1>Notifikasi &amp; Pembaruan</h1>
            <p>
              Semua pembaruan status booking, verifikasi pembayaran, dan informasi operasional
              HIFARA tampil di sini.
            </p>
          </div>
        </div>
        <section className="dash-card r2r-panel">
          <div className="r2r-panel-head">
            <div>
              <span className="eyebrow">Aktivitas Terbaru</span>
              <h3>Daftar Notifikasi ({notes.length})</h3>
            </div>
          </div>
          {notes.length > 0 ? (
            <div className="r2r-unit-list">
              {notes.map((x) => (
                <div className="r2r-unit-card" key={x.id}>
                  <p style={{ margin: 0 }}>{x.message}</p>
                  <small className="muted">{waktu(x.created_at)}</small>
                </div>
              ))}
            </div>
          ) : (
            <Empty />
          )}
        </section>
      </div>
    );
  } else if (p === 'profil') {
    const activeLogoOrAvatar =
      (isApprovedPartner && r2rPartner?.logoUrl ? r2rPartner.logoUrl : '') ||
      a.profile?.avatar_url ||
      (isApprovedPartner ? '/images/r2r-logo-nusantara.png' : '/images/avatar-admin-cs.svg');

    body = (
      <div className="r2r-dash">
        <div className="r2r-hero-banner">
          <div className="r2r-hero-copy">
            <div className="r2r-hero-badges">
              <span className="r2r-live-badge">
                <span className="r2r-live-dot" aria-hidden="true" />
                {isApprovedPartner ? 'Identitas Bisnis & Legalitas Mitra R2R' : 'Pengaturan Profil Akun'}
              </span>
              {isApprovedPartner && r2rPartner && (
                <span className="r2r-term-badge">TOP H+{r2rPartner.paymentTermDays}</span>
              )}
            </div>
            <h1>
              {isApprovedPartner && r2rPartner
                ? `Logo, Identitas PIC & Legalitas ${r2rPartner.companyName}`
                : 'Profil & Foto Akun Anda'}
            </h1>
            <p>
              {isApprovedPartner
                ? 'Atur logo bisnis R2R (tampil di header profil), identitas pribadi & foto PIC/Owner, Nomor KTP, NPWP, serta dokumen pendirian CV/PT.'
                : 'Perbarui foto profil, nama tampilan, nomor WhatsApp, dan keamanan akun Anda.'}
            </p>
          </div>
        </div>

        <div className="r2r-profile-grid">
          <div className="dash-card r2r-panel r2r-profile-preview-card">
            <img
              src={activeLogoOrAvatar}
              alt={isApprovedPartner && r2rPartner ? `Logo ${r2rPartner.companyName}` : 'Foto Profil'}
              className="admin-profile-preview"
            />
            <h3>
              {isApprovedPartner && r2rPartner
                ? r2rPartner.companyName
                : a.profile?.name || 'Pelanggan HIFARA'}
            </h3>
            <p className="muted" style={{ marginBottom: 10 }}>
              {a.user.email}
            </p>
            <span className="rule-chip">
              {isApprovedPartner && r2rPartner
                ? `Mitra Rental (R2R) · ${r2rPartner.businessType}`
                : 'Pelanggan VIP'}
            </span>

            {isApprovedPartner && r2rPartner && (
              <>
                <div className="r2r-profile-mini-meta">
                  <div>
                    <small>PIC / Owner</small>
                    <strong>
                      {r2rPartner.picName} ({r2rPartner.picPosition})
                    </strong>
                  </div>
                  <div>
                    <small>Nomor KTP (NIK)</small>
                    <strong>{r2rPartner.picKtpNumber || 'Belum diisi'}</strong>
                  </div>
                  <div>
                    <small>Nomor NPWP</small>
                    <strong>{r2rPartner.npwpNumber || 'Belum diisi'}</strong>
                  </div>
                  <div>
                    <small>No. Akta / NIB CV/PT</small>
                    <strong>{r2rPartner.deedNumber || 'Belum diisi'}</strong>
                  </div>
                  <div>
                    <small>Alamat Kantor</small>
                    <strong>
                      {r2rPartner.officeAddress}
                      {r2rPartner.city ? `, ${r2rPartner.city}` : ''}
                    </strong>
                  </div>
                </div>

                <div className="r2r-doc-checklist">
                  {(() => {
                    const docItems = [
                      {
                        lbl: 'Nomor KTP (NIK)',
                        ok: Boolean(r2rPartner.picKtpNumber?.trim()),
                        url: '',
                      },
                      {
                        lbl: 'Foto PIC / Owner',
                        ok: Boolean(r2rPartner.picPhotoUrl),
                        url: r2rPartner.picPhotoUrl || '',
                      },
                      {
                        lbl: 'Foto KTP PIC / Owner',
                        ok: Boolean(r2rPartner.ktpUrl),
                        url: r2rPartner.ktpUrl || '',
                      },
                      {
                        lbl: 'Dokumen NPWP',
                        ok: Boolean(r2rPartner.npwpUrl),
                        url: r2rPartner.npwpUrl || '',
                      },
                      {
                        lbl: 'Dokumen Pendirian CV/PT',
                        ok: Boolean(r2rPartner.deedUrl),
                        url: r2rPartner.deedUrl || '',
                      },
                    ];
                    const doneCount = docItems.filter((d) => d.ok).length;
                    const pct = Math.round((doneCount / docItems.length) * 100);
                    return (
                      <>
                        <div className="r2r-doc-check-head">
                          <small className="r2r-doc-check-title">Kelengkapan Dokumen Bisnis</small>
                          <span className={`r2r-doc-score ${doneCount === docItems.length ? 'is-full' : ''}`}>
                            {doneCount}/{docItems.length}
                          </span>
                        </div>
                        <div className="r2r-doc-progress" aria-hidden="true">
                          <i style={{ width: `${pct}%` }} />
                        </div>
                        {docItems.map((doc) => (
                          <div key={doc.lbl} className="r2r-doc-check-row">
                            <span className="r2r-doc-check-left">
                              <span
                                className={`r2r-check-ico ${doc.ok ? 'is-ok' : 'is-no'}`}
                                aria-label={doc.ok ? 'Sudah lengkap' : 'Belum lengkap'}
                              >
                                {doc.ok ? (
                                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                ) : (
                                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                  </svg>
                                )}
                              </span>
                              <span>{doc.lbl}</span>
                            </span>
                            {doc.url ? (
                              <ProofPreviewButton
                                url={doc.url}
                                title={`${doc.lbl} - ${r2rPartner.companyName}`}
                                label="Lihat"
                                className="btn r2r-btn-soft btn-xs"
                              />
                            ) : (
                              <span className={`r2r-doc-state-txt ${doc.ok ? 'is-ok' : 'is-no'}`}>
                                {doc.ok ? 'Lengkap' : 'Belum'}
                              </span>
                            )}
                          </div>
                        ))}
                      </>
                    );
                  })()}
                </div>
              </>
            )}

            <div className="actions" style={{ justifyContent: 'center', marginTop: 16 }}>
              <ChangePasswordModal action={customerAction} backPath="/akun/profil" />
            </div>
          </div>

          <form className="form dash-card r2r-panel" action={customerAction}>
            <Hidden name="mode" value="profile" />
            {isApprovedPartner && r2rPartner && (
              <>
                <Hidden name="existing_pic_photo_url" value={r2rPartner.picPhotoUrl || ''} />
                <Hidden name="existing_ktp_url" value={r2rPartner.ktpUrl || ''} />
                <Hidden name="existing_npwp_url" value={r2rPartner.npwpUrl || ''} />
                <Hidden name="existing_deed_url" value={r2rPartner.deedUrl || ''} />
              </>
            )}

            <div className="r2r-form-section">
              <div className="r2r-form-sec-head">
                <span className="r2r-step-num">01</span>
                <div>
                  <h4>{isApprovedPartner ? 'Logo Bisnis R2R (Header Profil)' : 'Foto Profil Akun'}</h4>
                  <small>
                    {isApprovedPartner
                      ? 'Logo ini otomatis tampil di profil header kanan atas, banner dashboard, dan direktori mitra.'
                      : 'Atur foto profil Anda dengan fitur crop 1:1, zoom, dan geser.'}
                  </small>
                </div>
              </div>
              <AvatarCropField
                name="avatar_url"
                label={
                  isApprovedPartner
                    ? 'Logo Bisnis R2R (Crop 1:1 · Zoom & Geser)'
                    : 'Foto Profil Akun (Crop 1:1 · Zoom & Geser)'
                }
                defaultValue={activeLogoOrAvatar}
              />
            </div>

            <div className="r2r-form-section">
              <div className="r2r-form-sec-head">
                <span className="r2r-step-num">02</span>
                <div>
                  <h4>{isApprovedPartner ? 'Identitas Pribadi & Foto PIC / Owner' : 'Informasi Pribadi'}</h4>
                  <small>
                    {isApprovedPartner
                      ? 'Data identitas pribadi penanggung jawab / pemilik usaha rental.'
                      : 'Nama tampilan dan nomor WhatsApp aktif Anda.'}
                  </small>
                </div>
              </div>
              <div className="admin-form-grid">
                <Input
                  name="name"
                  label={isApprovedPartner ? 'Nama Lengkap PIC / Owner' : 'Nama Lengkap'}
                  value={isApprovedPartner && r2rPartner ? r2rPartner.picName : a.profile?.name}
                  required
                />
                <Input
                  name="phone"
                  label="Nomor WhatsApp Aktif"
                  type="tel"
                  value={isApprovedPartner && r2rPartner ? r2rPartner.picPhone : a.profile?.phone}
                  required
                />
                {isApprovedPartner && r2rPartner && (
                  <>
                    <Input
                      name="pic_position"
                      label="Jabatan / Peran"
                      value={r2rPartner.picPosition}
                    />
                    <Input
                      name="pic_ktp_number"
                      label="Nomor KTP (NIK 16 Digit)"
                      value={r2rPartner.picKtpNumber || ''}
                      placeholder="Contoh: 1271012304880001"
                    />
                    <div className="field-span-2">
                      <Input
                        name="pic_address"
                        label="Alamat Identitas Pribadi / Domisili PIC"
                        value={r2rPartner.picAddress || ''}
                        placeholder="Alamat sesuai KTP / domisili PIC"
                      />
                    </div>
                  </>
                )}
              </div>

              {isApprovedPartner && r2rPartner && (
                <div className="r2r-doc-upload-grid">
                  <FileDropPreviewField
                    name="pic_photo_file"
                    label="Foto PIC / Owner"
                    hint="JPG, PNG, atau WEBP (maks. 4 MB)"
                    accept="image/jpeg,image/png,image/webp"
                    existingUrl={r2rPartner.picPhotoUrl || ''}
                    previewTitle={`Foto PIC - ${r2rPartner.picName}`}
                  />

                  <FileDropPreviewField
                    name="ktp_file"
                    label="Foto KTP PIC / Owner"
                    hint="JPG, PNG, WEBP, atau PDF (maks. 4 MB)"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    existingUrl={r2rPartner.ktpUrl || ''}
                    previewTitle={`KTP PIC - ${r2rPartner.picName}`}
                  />
                </div>
              )}
            </div>

            {isApprovedPartner && r2rPartner && (
              <div className="r2r-form-section">
                <div className="r2r-form-sec-head">
                  <span className="r2r-step-num">03</span>
                  <div>
                    <h4>Data Usaha &amp; Dokumen Legalitas CV / PT</h4>
                    <small>
                      Lengkapi alamat kantor, NPWP, dan dokumen pendirian CV/PT (Akta / NIB / SK
                      Kemenkumham).
                    </small>
                  </div>
                </div>

                <div className="admin-form-grid">
                  <Input
                    name="office_address"
                    label="Alamat Kantor / Garasi"
                    value={r2rPartner.officeAddress}
                  />
                  <Input name="city" label="Kota / Domisili Usaha" value={r2rPartner.city} />
                  <Input
                    name="npwp_number"
                    label="Nomor NPWP Perusahaan / Pemilik"
                    value={r2rPartner.npwpNumber || ''}
                    placeholder="Contoh: 09.123.456.7-123.000"
                  />
                  <Input
                    name="deed_number"
                    label="Nomor Akta / NIB / SK Pendirian CV/PT"
                    value={r2rPartner.deedNumber || ''}
                    placeholder="Contoh: AHU-0012345 / NIB 1234567890"
                  />
                </div>

                <div className="r2r-doc-upload-grid">
                  <FileDropPreviewField
                    name="npwp_file"
                    label="Dokumen / Foto NPWP"
                    hint="JPG, PNG, WEBP, atau PDF (maks. 4 MB)"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    existingUrl={r2rPartner.npwpUrl || ''}
                    previewTitle={`Dokumen NPWP - ${r2rPartner.companyName}`}
                  />

                  <FileDropPreviewField
                    name="deed_file"
                    label="Dokumen Pendirian CV / PT"
                    hint="Akta / NIB / SK (JPG, PNG, PDF maks. 4 MB)"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    existingUrl={r2rPartner.deedUrl || ''}
                    previewTitle={`Dokumen Pendirian CV/PT - ${r2rPartner.companyName}`}
                  />
                </div>
              </div>
            )}

            <div className="actions">
              <button className="btn gold btn-shine" type="submit">
                {isApprovedPartner ? 'Simpan Logo, Profil & Dokumen Bisnis' : 'Simpan Profil'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } else if (p === 'bantuan') {
    const [tickets, userBookings] = await Promise.all([
      listSupportTickets({ userId: a.user.id }),
      listWhere('bookings', 'customer_id', a.user.id),
    ]);
    const bookingCodes = userBookings
      .map((b) => String(b.code || ''))
      .filter(Boolean);
    body = (
      <SupportTicketCenter
        mode="user"
        tickets={tickets}
        initialTicketId={val(q, 'ticket')}
        bookingCodes={bookingCodes}
        isPartner={isApprovedPartner}
        backPath="/akun/bantuan"
        action={supportTicketAction}
      />
    );
  } else {
    notFound();
  }

  return (
    <Portal admin={false} section={activeSection} notice={val(q, 'pesan')}>
      {body}
    </Portal>
  );
}
