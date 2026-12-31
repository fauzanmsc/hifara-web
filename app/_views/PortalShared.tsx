import Link from "next/link";
import { notFound } from "next/navigation";
import PortalShell, { type PortalAlertItem } from "../components/PortalShell";
import InvoiceStudio from "../components/InvoiceStudio";
import CurrencyInput from "../components/CurrencyInput";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { ProofPreviewButton } from "../components/MediaPreviewModal";
import { listSupportTickets } from "../../lib/support-tickets-store";
import { ticketStatusLabel } from "../../lib/support-tickets";
import { configured, db, identity, label, rupiah, waktu } from "../../lib/db";
import {
  INVOICE_COMPANY,
  buildCustomerGreetingWaUrl,
  buildInvoiceShareWaUrl,
  calcInvoiceTotals,
  extractRentalTypeFromNotes,
  formatInvoiceNumber,
} from "../../lib/invoice";
import { loadOrBuildInvoiceByCode } from "../../lib/invoice-store";
import { getServiceDispatch } from "../../lib/ops-store";
import { getR2RPartnerByUserId, listR2RPartners, listR2RPayments } from "../../lib/r2r-store";
import { serviceStatusLabel } from "../../lib/ops-types";
import { enrichFleetRow, showcaseVehicles } from "../../lib/showcase";
import { resolveAdminWa } from "../../lib/whatsapp";
import { adminAction, authAction, customerAction } from "../actions";
import {
  Btn,
  DataTable,
  Empty,
  Hidden,
  Input,
  OFFICIAL_ADDRESS,
  Status,
  adminNav,
  bookingStatus,
  customerNav,
  list,
  listWhere,
  safeBookingRequests,
  settings,
  type Row,
} from "./shared";

export async function Portal({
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
  let r2rPartner = null as Awaited<ReturnType<typeof getR2RPartnerByUserId>>;

  if (configured()) {
    if (!admin && me) {
      r2rPartner = await getR2RPartnerByUserId(me.user.id);
    }
    if (admin) {
      const [bs, ps, inqs, reqs, r2rPartners, r2rPays, tickets] = await Promise.all([
        list('bookings'),
        list('payments'),
        list('inquiries'),
        safeBookingRequests(),
        listR2RPartners(),
        listR2RPayments(),
        listSupportTickets(),
      ]);
      const waitPay = ps.filter((x) => x.status === 'menunggu').length;
      const waitInq = inqs.filter((x) => x.status === 'baru').length;
      const waitR2RPartner = r2rPartners.filter((x) => x.status === 'pending').length;
      const waitR2RPay = r2rPays.filter((x) => x.status === 'menunggu_validasi').length;
      const openTickets = tickets.filter((t) => t.status !== 'resolved').length;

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

        const extraServices = Array.isArray(r.additional_services)
          ? r.additional_services.map((x: unknown) => String(x || '').trim()).filter(Boolean)
          : [];
        const unitAndService = [
          String(r.vehicle_name || 'Armada HIFARA'),
          extraServices.length ? extraServices.join(', ') : 'Sewa Unit + Driver',
        ]
          .filter(Boolean)
          .join(' · ');

        alerts.push({
          id: `req-${r.booking_id}`,
          txCode: String(r.code || ''),
          customerName: String(r.customer_name || 'Pelanggan'),
          title: `${r.code}${r.customer_name ? ` · ${r.customer_name}` : ''}`,
          desc: unitAndService,
          href: '/admin/reservasi',
          tone,
          channel: 'booking',
          category: 'booking',
          orderStatus,
          statusLabel: st,
          timeLabel: waktu(r.created_at),
          isNew: isNewReq,
        });
      });

      // Actionable summary alerts
      if (waitPay > 0) {
        alerts.push({
          id: 'act-pay',
          title: 'Verifikasi Bukti Transfer',
          desc: `${waitPay} pembayaran menunggu pengecekan mutasi.`,
          href: '/admin/pembayaran',
          count: waitPay,
          tone: 'gold',
          channel: 'booking',
          category: 'action',
          orderStatus: 'menunggu_verifikasi',
          statusLabel: 'Perlu Cek',
          isNew: true,
        });
      }
      if (waitR2RPartner > 0) {
        alerts.push({
          id: 'act-r2r-partner',
          title: 'Approval Kemitraan R2R',
          desc: `${waitR2RPartner} pengajuan mitra rental menunggu persetujuan.`,
          href: '/admin/mitra-r2r',
          count: waitR2RPartner,
          tone: 'blue',
          channel: 'booking',
          category: 'action',
          orderStatus: 'menunggu_penawaran',
          statusLabel: 'Perlu Approval',
          isNew: true,
        });
      }
      if (waitR2RPay > 0) {
        alerts.push({
          id: 'act-r2r-pay',
          title: 'Validasi Pembayaran R2R',
          desc: `${waitR2RPay} bukti pembayaran mitra R2R menunggu validasi.`,
          href: '/admin/mitra-r2r?tab=pembayaran',
          count: waitR2RPay,
          tone: 'gold',
          channel: 'booking',
          category: 'action',
          orderStatus: 'menunggu_verifikasi',
          statusLabel: 'Validasi R2R',
          isNew: true,
        });
      }
      if (waitInq > 0) {
        alerts.push({
          id: 'act-inq',
          title: 'Pesan Kontak Baru',
          desc: `${waitInq} pertanyaan pelanggan menunggu balasan.`,
          href: '/admin/reservasi',
          count: waitInq,
          tone: 'green',
          channel: 'ticket',
          category: 'action',
          orderStatus: 'open',
          statusLabel: 'Pesan Baru',
          isNew: true,
        });
      }

      // Individual Support Ticket & Chat notifications (newest first)
      tickets.slice(0, 20).forEach((t) => {
        const lastMsg = t.messages?.[t.messages.length - 1];
        const waitingAdmin = t.status !== 'resolved' && t.lastSenderRole !== 'admin';
        const senderTitle = t.senderCompany
          ? `${t.senderCompany} (${t.senderName})`
          : t.senderName || 'Pelanggan HIFARA';
        const previewText = lastMsg?.body
          ? `${t.subject} - ${lastMsg.body}`
          : `${t.subject} · ${t.category}`;
        alerts.push({
          id: `tkt-${t.id}`,
          txCode: t.code,
          customerName: senderTitle,
          title: `${t.code} · ${senderTitle}`,
          desc: previewText,
          href: `/admin/tiket?ticket=${encodeURIComponent(t.id)}`,
          tone: t.status === 'resolved' ? 'green' : t.priority === 'high' ? 'red' : 'blue',
          channel: 'ticket',
          category: 'ticket',
          orderStatus: t.status,
          statusLabel: ticketStatusLabel(t.status),
          timeLabel: waktu(t.lastMessageAt),
          isNew: waitingAdmin,
        });
      });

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
        const guestName = String(b.guest_name || b.snapshot?.guest_name || 'Pelanggan HIFARA');
        const fleetName = String(b.snapshot?.fleet || 'Armada HIFARA');
        const pkgName = String(b.snapshot?.package || '').trim();
        const addonList = Array.isArray(b.snapshot?.addons)
          ? (b.snapshot.addons as unknown[])
              .map((a) => (typeof a === 'string' ? a : String((a as Record<string, unknown>)?.name || '')))
              .filter(Boolean)
          : [];
        const unitAndService = [
          fleetName,
          pkgName || 'Sewa Unit + Driver',
          addonList.length ? addonList.join(', ') : '',
        ]
          .filter(Boolean)
          .join(' · ');

        alerts.push({
          id: `bk-${b.id}`,
          txCode: String(b.code || ''),
          customerName: guestName,
          title: `${b.code} · ${guestName}`,
          desc: unitAndService,
          href: `/admin/reservasi/${b.id}`,
          tone: toneForStatus(effStatus),
          channel: 'booking',
          category: 'booking',
          orderStatus: effStatus,
          statusLabel: b.cancel_requested ? 'Minta Batal' : label(st),
          timeLabel: waktu(b.created_at),
          isNew: recent || needsAttention,
        });
      });
    } else if (me) {
      const isApprovedR2R = r2rPartner?.status === 'approved';
      const [notes, userBookings, userTickets] = await Promise.all([
        list('notifications'),
        listWhere('bookings', 'customer_id', me.user.id),
        listSupportTickets({ userId: me.user.id }),
      ]);

      // Channel 1: Pemesanan (User / Mitra R2R)
      userBookings.slice(0, 15).forEach((b) => {
        const st = bookingStatus(b);
        const fleetName = String(b.snapshot?.fleet || 'Armada HIFARA');
        const dest = String(b.destination || '');
        const needsAction = ['menunggu_dp', 'penawaran_tersedia'].includes(st);
        const tone: 'gold' | 'blue' | 'red' | 'green' = ['dibatalkan', 'kedaluwarsa'].includes(st)
          ? 'red'
          : ['terkonfirmasi', 'berlangsung', 'selesai'].includes(st)
          ? 'green'
          : st === 'penawaran_tersedia'
          ? 'blue'
          : 'gold';

        alerts.push({
          id: `ubk-${b.id}`,
          txCode: String(b.code || ''),
          customerName: fleetName,
          title: `${b.code} · ${fleetName}`,
          desc: dest ? `${fleetName} · Tujuan: ${dest}` : fleetName,
          href: isApprovedR2R ? '/akun/mitra/unit' : `/akun/reservasi/${b.code}`,
          tone,
          channel: 'booking',
          category: 'booking',
          orderStatus: st,
          statusLabel: label(st),
          timeLabel: waktu(b.created_at),
          isNew: needsAction,
        });
      });

      notes.slice(0, 5).forEach((n) => {
        alerts.push({
          id: `note-${n.id}`,
          title: 'Pembaruan Pemesanan HIFARA',
          desc: String(n.message || ''),
          href: isApprovedR2R ? '/akun/mitra/unit' : '/akun/reservasi',
          tone: 'gold',
          channel: 'booking',
          category: 'booking',
          timeLabel: waktu(n.created_at),
        });
      });

      // Channel 2: Ticket & Chat (User / Mitra R2R)
      userTickets.slice(0, 15).forEach((t) => {
        const lastMsg = t.messages?.[t.messages.length - 1];
        const hasAdminReply = t.status !== 'resolved' && t.lastSenderRole === 'admin';
        const previewText = lastMsg
          ? `${lastMsg.senderRole === 'admin' ? 'Admin HIFARA: ' : 'Anda: '}${lastMsg.body}`
          : t.category;

        alerts.push({
          id: `utkt-${t.id}`,
          txCode: t.code,
          customerName: t.subject,
          title: `${t.code} · ${t.subject}`,
          desc: previewText,
          href: `/akun/bantuan?ticket=${encodeURIComponent(t.id)}`,
          tone: t.status === 'resolved' ? 'green' : hasAdminReply ? 'gold' : 'blue',
          channel: 'ticket',
          category: 'ticket',
          orderStatus: t.status,
          statusLabel: hasAdminReply ? 'Balasan Admin' : ticketStatusLabel(t.status),
          timeLabel: waktu(t.lastMessageAt),
          isNew: hasAdminReply,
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

  const isApprovedPartner = !admin && r2rPartner?.status === 'approved';
  const portalMode: 'admin' | 'partner' | 'customer' = admin
    ? 'admin'
    : isApprovedPartner
    ? 'partner'
    : 'customer';

  return (
    <PortalShell
      admin={admin}
      portalMode={portalMode}
      section={section}
      userName={
        isApprovedPartner && r2rPartner
          ? r2rPartner.companyName
          : me?.profile?.name || (admin ? 'Admin HIFARA' : 'Pelanggan HIFARA')
      }
      userRole={
        admin
          ? 'Administrator'
          : isApprovedPartner
          ? 'Mitra Rental (R2R)'
          : 'Pelanggan VIP'
      }
      userEmail={
        isApprovedPartner && r2rPartner
          ? `${r2rPartner.picName} · ${me?.user?.email || r2rPartner.picEmail}`
          : me?.user?.email || ''
      }
      userAvatar={
        (isApprovedPartner && r2rPartner?.logoUrl ? r2rPartner.logoUrl : '') ||
        me?.profile?.avatar_url ||
        ''
      }
      alerts={alerts}
      notice={notice}
      logoutSlot={logout}
    >
      {children}
    </PortalShell>
  );
}


export function BookingTable({ items, admin = false }: { items: Row[]; admin?: boolean }) {
  if (!items.length) {
    return <Empty>Belum ada data reservasi.</Empty>;
  }
  return (
    <div className="hfr-dt-shell">
      <div className="hfr-dt-scroll">
        <table className="hfr-dt-table" style={{ minWidth: admin ? 900 : 780 }}>
          <thead>
            <tr>
              <th>Kode</th>
              <th>Armada &amp; Tamu</th>
              <th>Tujuan</th>
              <th>Jadwal Mulai</th>
              <th>Status</th>
              <th>Total</th>
              <th className="dt-sticky-col">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((b) => {
              const detailHref = admin ? '/admin/reservasi/' + b.id : '/akun/reservasi/' + b.code;
              const invoiceHref = admin ? '/admin/invoice/' + b.code : '/akun/invoice/' + b.code;
              const guestName = String(b.guest_name || b.snapshot?.guest_name || '').trim();
              const guestPhone = String(b.guest_phone || b.snapshot?.guest_phone || '').trim();
              const waHref =
                admin && guestPhone ? buildCustomerGreetingWaUrl(guestName, guestPhone) : '';

              return (
                <tr key={String(b.id || b.code)}>
                  <td className="dt-nowrap">
                    <Link href={detailHref} className="dt-code-badge">
                      {b.code}
                    </Link>
                  </td>
                  <td className="dt-unit-col">
                    <strong className="dt-unit-name">{b.snapshot?.fleet || 'Armada HIFARA'}</strong>
                    {guestName && (
                      <div className="dt-sub-muted">
                        {guestName}
                        {guestPhone ? ` · ${guestPhone}` : ''}
                      </div>
                    )}
                  </td>
                  <td className="dt-route-col">
                    <div className="dt-route-box" title={String(b.destination || '')}>
                      <span className="dt-route-line">
                        <i className="dt-route-dot is-to" aria-hidden="true" />
                        <span>{b.destination || '-'}</span>
                      </span>
                    </div>
                  </td>
                  <td className="dt-nowrap">
                    <div className="dt-date-cell">
                      <strong>{waktu(b.start_at)}</strong>
                    </div>
                  </td>
                  <td className="dt-nowrap">
                    <Status value={bookingStatus(b)} />
                  </td>
                  <td className="dt-nowrap">
                    <div className="dt-amount-cell">
                      <strong>{rupiah(b.total)}</strong>
                    </div>
                  </td>
                  <td className="dt-sticky-col dt-nowrap">
                    <div className="dt-cta-group">
                      <Link
                        href={detailHref}
                        className="inv-ico-btn is-pay"
                        aria-label={`Buka detail reservasi ${b.code}`}
                        data-tip="Detail"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </Link>
                      <Link
                        href={invoiceHref}
                        className="inv-ico-btn is-inv"
                        aria-label={`Buka invoice ${b.code}`}
                        data-tip="Invoice"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 9V2h12v7" />
                          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                          <rect x="6" y="14" width="12" height="8" />
                        </svg>
                      </Link>
                      {waHref && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inv-ico-btn is-wa"
                          aria-label={`Chat WhatsApp ${guestName || b.code}`}
                          data-tip="Chat WA"
                        >
                          <WhatsAppIcon size={16} />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export async function PaymentTable({ items, admin = false }: { items: Row[]; admin?: boolean }) {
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
          <ProofPreviewButton
            url={links[i]!}
            title="Bukti Transfer Pembayaran"
            subtitle={`${rupiah(p.amount)} · ${waktu(p.created_at)}`}
            label="Lihat Bukti"
            className="btn r2r-btn-soft btn-xs"
          />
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

export async function Detail({ b, admin = false }: { b: Row; admin?: boolean }) {
  const s = await db();
  const [{ data: pay }, { data: refunds }, { data: fleetRow }, config, invBundle, dispatch] = await Promise.all([
    s.from('payments').select('*').eq('booking_id', b.id).order('created_at', { ascending: false }),
    s.from('refunds').select('*').eq('booking_id', b.id),
    b.fleet_id ? s.from('fleet').select('*').eq('id', b.fleet_id).maybeSingle() : Promise.resolve({ data: null }),
    settings(),
    admin ? loadOrBuildInvoiceByCode(String(b.code)) : Promise.resolve(null),
    getServiceDispatch(String(b.code || '')),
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
                      <strong>{parsedNotes.cleanNotes || '-'}</strong>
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
                    <WhatsAppIcon size={14} />
                    <span>Share WA</span>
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

      {dispatch && dispatch.units.length > 0 && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="dash-card-head" style={{ marginBottom: 10 }}>
            <div>
              <h3 style={{ margin: 0 }}>Monitoring Layanan · Armada &amp; Driver Bertugas</h3>
              <small>Informasi unit dan driver resmi yang ditetapkan oleh tim operasional HIFARA.</small>
            </div>
            <span className="rule-chip">{serviceStatusLabel(dispatch.status)}</span>
          </div>
          <div className="mon-unit-chips">
            {dispatch.units.map((u) => (
              <div key={u.id} className="mon-unit-pill">
                <div className="mon-unit-pill-main">
                  <strong>
                    {u.vehicleName}
                    {u.plateNumber ? <span className="mon-plate-tag">{u.plateNumber}</span> : null}
                  </strong>
                  <div className="mon-driver-line">
                    <span>
                      Driver: <strong>{u.driverName || 'Akan dikonfirmasi'}</strong>
                      {u.driverPhone ? ` · ${u.driverPhone}` : ''}
                    </span>
                  </div>
                </div>
                {u.driverPhone && (
                  <a
                    href={`https://wa.me/${u.driverPhone.replace(/\D/g, '').replace(/^0/, '62')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn gold btn-xs"
                  >
                    <WhatsAppIcon size={13} />
                    <span>Chat Driver</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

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

export async function Invoice({ code, admin = false }: { code: string; admin?: boolean }) {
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
