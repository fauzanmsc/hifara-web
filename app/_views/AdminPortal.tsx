import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AdminAnalytics from "../components/AdminAnalytics";
import AdminPeriodFilter from "../components/AdminPeriodFilter";
import ImageDropField from "../components/ImageDropField";
import AdminCrudManager from "../components/AdminCrudManager";
import AdminBookingsBoard, { type BookingItem } from "../components/AdminBookingsBoard";
import AdminMediaLibrary from "../components/AdminMediaLibrary";
import AdminUsersManager, { type ManagedUser } from "../components/AdminUsersManager";
import AdminRequestsBoard, { type BookingRequestRow } from "../components/AdminRequestsBoard";
import InvoiceStudio from "../components/InvoiceStudio";
import AdminInvoicesBoard, { type AdminInvoiceRow } from "../components/AdminInvoicesBoard";
import OfflineBookingTrigger from "../components/OfflineBookingTrigger";
import AdminOfflineBookingForm from "../components/AdminOfflineBookingForm";
import AvatarCropField from "../components/AvatarCropField";
import OfficeMapPickerField from "../components/OfficeMapPickerField";
import SocialUsernameField from "../components/SocialUsernameField";
import AdminPaymentsHub, { type PaymentHubItem } from "../components/AdminPaymentsHub";
import AdminDriversHub from "../components/AdminDriversHub";
import AdminDriverLogsView from "../components/AdminDriverLogsView";
import AdminDriverWagesView from "../components/AdminDriverWagesView";
import AdminBookingAnalytics from "../components/AdminBookingAnalytics";
import AdminFuelHub from "../components/AdminFuelHub";
import AdminFinanceReport from "../components/AdminFinanceReport";
import AdminMonitoringHub, { type MonitoringOrderItem } from "../components/AdminMonitoringHub";
import AdminCustomersHub from "../components/AdminCustomersHub";
import AdminFaqManager from "../components/AdminFaqManager";
import AdminPromoManager from "../components/AdminPromoManager";
import AdminR2RHub from "../components/AdminR2RHub";
import SupportTicketCenter from "../components/SupportTicketCenter";
import ChangePasswordModal from "../components/ChangePasswordModal";
import { extractPromosFromContent } from "../../lib/promos";
import { buildR2RBillingLedger } from "../../lib/r2r";
import { listR2RPartners, listR2RPayments } from "../../lib/r2r-store";
import { listSupportTickets } from "../../lib/support-tickets-store";
import { configured, db, label, requireAdmin, rupiah, waktu } from "../../lib/db";
import {
  INVOICE_COMPANY,
  OFFICIAL_FLEET_NAMES,
  type InvoiceRecord,
  buildInvoiceShareWaUrl,
  calcInvoiceTotals,
  extractRentalTypeFromNotes,
  formatInvoiceNumber,
  parseBookedUnits,
} from "../../lib/invoice";
import { listAllSavedInvoices, loadOrBuildInvoiceByCode } from "../../lib/invoice-store";
import {
  cleanupLegacyFleetRecords,
  ensureInitialFaqsSeeded,
  ensureInitialPromosSeeded,
  listCrmCustomers,
  listDriverWages,
  listDrivers,
  listFuelExpenses,
  listServiceDispatches,
  syncCanonicalAddons,
  syncOfficialMercedesVisual,
} from "../../lib/ops-store";
import { buildUnifiedCustomerDatabase } from "../../lib/customers-crm";
import {
  buildFinancialLedger,
  evaluateSimStatus,
  type FinanceIncomeInput,
} from "../../lib/ops-types";
import { modules, type Field } from "../../lib/modules";
import { enrichFleetRow } from "../../lib/showcase";
import { resolveAdminWa } from "../../lib/whatsapp";
import { adminAction, bookingAction, customerAction, supportTicketAction } from "../actions";
import {
  BookingForm,
  Btn,
  DataTable,
  Empty,
  Hidden,
  Input,
  Status,
  adminNav,
  bookingStatus,
  buildCatalogVehicles,
  formatPeriodWib,
  list,
  listWhere,
  one,
  parseFaqRow,
  safeBookingRequests,
  settings,
  type Row,
  type Search,
  val,
} from "./shared";
import { BookingTable, Detail, Invoice, PaymentTable, Portal } from "./PortalShared";

export function ModuleForm({ page, data }: { page: string; data?: Row }) {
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

export async function Admin({ path, q }: { path: string[]; q: Search }) {
  await requireAdmin();
  const p = path[1] || '';
  const id = path[2];
  let body: React.ReactNode;

  if (modules[p]) {
    const m = modules[p];
    if (p === 'armada') {
      await Promise.all([cleanupLegacyFleetRecords(), syncOfficialMercedesVisual()]);
    } else if (p === 'layanan-tambahan') {
      await syncCanonicalAddons();
    }
    const rawItems = await list(m.table);
    const items =
      p === 'konten'
        ? rawItems.filter((x) => {
            const sl = String(x.slug || '');
            return (
              sl !== 'site-config-ext' &&
              !sl.startsWith('inv-') &&
              !sl.startsWith('ops-') &&
              !sl.startsWith('faq-') &&
              !sl.startsWith('promo-')
            );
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
  } else if (p === 'driver' || p === 'log-driver' || p === 'upah-driver') {
    const [drivers, driverWages, fuelExpenses, fleet] = await Promise.all([
      listDrivers(),
      listDriverWages(),
      listFuelExpenses(),
      list('fleet'),
    ]);
    const fleetNames = Array.from(
      new Set([
        ...OFFICIAL_FLEET_NAMES,
        ...fleet.filter((x) => x.active).map((x) => String(x.name || '')),
      ])
    ).filter(Boolean);

    if (p === 'log-driver') {
      body = (
        <>
          <div className="dash-card-head" style={{ marginBottom: 12 }}>
            <div>
              <h1>Log Aktivitas Driver</h1>
              <p style={{ marginBottom: 0 }}>
                Linimasa kronologis seluruh penugasan unit kendaraan dan pengeluaran BBM operasional setiap driver.
              </p>
            </div>
            <div className="dash-head-actions">
              <Btn href="/admin/driver" kind="light btn-sm">
                Data Driver
              </Btn>
              <Btn href="/admin/upah-driver" kind="gold btn-sm">
                Upah Driver →
              </Btn>
            </div>
          </div>
          <AdminDriverLogsView
            drivers={drivers}
            wages={driverWages}
            fuelExpenses={fuelExpenses}
          />
        </>
      );
    } else if (p === 'upah-driver') {
      body = (
        <>
          <div className="dash-card-head" style={{ marginBottom: 12 }}>
            <div>
              <h1>Upah Driver &amp; Slip Invoice</h1>
              <p style={{ marginBottom: 0 }}>
                Buat dan kelola slip pembayaran upah driver, ekspor CSV, serta cetak atau bagikan slip via WhatsApp.
              </p>
            </div>
            <div className="dash-head-actions">
              <Btn href="/admin/log-driver" kind="light btn-sm">
                Log Aktivitas
              </Btn>
              <Btn href="/admin/laporan" kind="gold btn-sm">
                Laporan Keuangan →
              </Btn>
            </div>
          </div>
          <AdminDriverWagesView
            drivers={drivers}
            wages={driverWages}
            fleetNames={fleetNames}
            action={adminAction}
          />
        </>
      );
    } else {
      body = (
        <>
          <div className="dash-card-head" style={{ marginBottom: 12 }}>
            <div>
              <h1>Data Driver</h1>
              <p style={{ marginBottom: 0 }}>
                Database profil driver lengkap: alamat, foto profil, dokumen KTP &amp; SIM, serta reminder masa berlaku SIM otomatis.
              </p>
            </div>
            <div className="dash-head-actions">
              <Btn href="/admin/log-driver" kind="light btn-sm">
                Log Aktivitas
              </Btn>
              <Btn href="/admin/upah-driver" kind="gold btn-sm">
                Upah Driver →
              </Btn>
            </div>
          </div>
          <AdminDriversHub
            drivers={drivers}
            wages={driverWages}
            action={adminAction}
          />
        </>
      );
    }
  } else if (p === 'bbm') {
    redirect('/admin/kelola-bbm');
  } else if (p === 'kelola-bbm') {
    const [fuelExpenses, drivers, fleet] = await Promise.all([
      listFuelExpenses(),
      listDrivers(),
      list('fleet'),
    ]);
    const fleetNames = Array.from(
      new Set([
        ...OFFICIAL_FLEET_NAMES,
        ...fleet.filter((x) => x.active).map((x) => String(x.name || '')),
      ])
    ).filter(Boolean);
    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 12 }}>
          <div>
            <h1>Kelola BBM</h1>
            <p style={{ marginBottom: 0 }}>
              Catat uang BBM ke driver (status Terbayar / Belum Selesai) lalu unggah bukti nota SPBU untuk menyelesaikan transaksi.
            </p>
          </div>
          <Btn href="/admin/laporan" kind="gold btn-sm">
            Laporan Keuangan →
          </Btn>
        </div>
        <AdminFuelHub
          expenses={fuelExpenses}
          drivers={drivers}
          fleetNames={fleetNames}
          action={adminAction}
        />
      </>
    );
  } else if (p === 'rekap-transaksi') {
    redirect('/admin/rekap-pemasukan');
  } else if (
    p === '' ||
    p === 'rekap-pemasukan' ||
    p === 'rekap-pengeluaran' ||
    p === 'laporan' ||
    p === 'analisis-pemesanan'
  ) {
    if (p === '') {
      await cleanupLegacyFleetRecords();
    }
    const [
      bookings,
      payments,
      refunds,
      fleet,
      savedInvoices,
      rawRequests,
      drivers,
      driverWages,
      fuelExpenses,
      r2rPartners,
      r2rPayments,
    ] = await Promise.all([
      list('bookings'),
      list('payments'),
      list('refunds'),
      list('fleet'),
      listAllSavedInvoices(),
      safeBookingRequests(),
      listDrivers(),
      listDriverWages(),
      listFuelExpenses(),
      listR2RPartners(),
      listR2RPayments(),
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

    // Build Unified Financial Ledger (Pemasukan Sewa + Pengeluaran Upah Driver + Pengeluaran BBM)
    const ledgerIncomes: FinanceIncomeInput[] = [];
    const seenIncomeCodes = new Set<string>();
    for (const [code, inv] of Object.entries(savedInvoices)) {
      const t = calcInvoiceTotals(inv);
      if (t.paidAmount > 0) {
        seenIncomeCodes.add(code);
        const payDate = inv.paymentUpdatedAt
          ? inv.paymentUpdatedAt.slice(0, 10)
          : inv.invoiceDate || new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
        ledgerIncomes.push({
          id: `inv-${code}`,
          date: payDate,
          detail: `Pembayaran ${inv.invoiceNumber} - ${inv.items[0]?.description || 'Layanan Sewa'}`,
          recipient: inv.businessName
            ? `${inv.customerName} (${inv.businessName})`
            : inv.customerName || 'PT HIFARA GROUP',
          amount: t.paidAmount,
          statusLabel: t.paymentStatus === 'LUNAS' ? 'Lunas' : 'DP Diterima',
          referenceCode: code,
        });
      }
    }
    for (const pay of payments) {
      if (pay.status !== 'diterima') continue;
      const bMatch = bookings.find((b) => String(b.id) === String(pay.booking_id));
      const code = String(bMatch?.code || pay.booking_id || pay.id);
      if (seenIncomeCodes.has(code)) continue;
      ledgerIncomes.push({
        id: `pay-${pay.id}`,
        date: toJakartaYmd(pay.created_at),
        detail: `Pembayaran Reservasi ${code} - ${bMatch?.snapshot?.fleet || 'Armada HIFARA'}`,
        recipient: String(bMatch?.guest_name || bMatch?.snapshot?.guest_name || 'PT HIFARA GROUP'),
        amount: Number(pay.amount || 0),
        statusLabel: 'Diterima',
        referenceCode: code,
      });
    }
    for (const rPay of r2rPayments) {
      if (rPay.status !== 'paid') continue;
      const code = String(rPay.bookingCode || rPay.id);
      if (seenIncomeCodes.has(code)) continue;
      const partnerMatch = r2rPartners.find((pr) => pr.id === rPay.partnerId);
      ledgerIncomes.push({
        id: `r2rpay-${rPay.id}`,
        date: rPay.paymentDate || toJakartaYmd(rPay.validatedAt || rPay.createdAt),
        detail: `Pembayaran Mitra R2R ${code}${rPay.note ? ` - ${rPay.note}` : ''}`,
        recipient: partnerMatch
          ? `${partnerMatch.companyName} (${partnerMatch.picName})`
          : 'Mitra R2R HIFARA',
        amount: Number(rPay.amount || 0),
        statusLabel: 'Paid (R2R)',
        referenceCode: code,
      });
    }

    const ledgerEntries = buildFinancialLedger({
      incomes: ledgerIncomes,
      driverWages,
      fuelExpenses,
    });

    // Build Decision Analytics: Top Vehicles, Top Drivers, Rental Type Mix, Top Destinations, Financial Pulse
    const normalizeVehicleBucket = (rawName: string): string => {
      const h = rawName.toLowerCase();
      if (h.includes('hiace') || h.includes('premio')) return 'Hiace Premio';
      if (h.includes('alphard') || h.includes('vellfire') || h.includes('villfier')) return 'Alphard / Vellfire';
      if (h.includes('innova') || h.includes('reborn') || h.includes('zenix')) return 'Innova Reborn / Zenix';
      if (h.includes('mercedes') || h.includes('marcedes') || h.includes('benz') || h.includes('mercy')) {
        return 'Mercedes-Benz';
      }
      return rawName.trim() || 'Armada HIFARA';
    };

    const vehicleMap = new Map<string, { orders: number; revenue: number }>();
    const typeMap = new Map<string, number>();
    const destMap = new Map<string, number>();

    for (const b of bs) {
      const vName = normalizeVehicleBucket(String(b.snapshot?.fleet || 'Armada HIFARA'));
      const cur = vehicleMap.get(vName) || { orders: 0, revenue: 0 };
      const inv = savedInvoices[String(b.code || '')];
      const rev = inv ? calcInvoiceTotals(inv).grandTotal : Number(b.total || 0);
      vehicleMap.set(vName, { orders: cur.orders + 1, revenue: cur.revenue + rev });

      const parsedNote = extractRentalTypeFromNotes(String(b.notes || ''));
      typeMap.set(parsedNote.rentalType, (typeMap.get(parsedNote.rentalType) || 0) + 1);

      const dest = String(b.destination || '').trim();
      if (dest) destMap.set(dest, (destMap.get(dest) || 0) + 1);
    }

    for (const r of rawRequests.filter(filter)) {
      const units = parseBookedUnits(String(r.vehicle_name || 'Armada HIFARA'));
      const inv = savedInvoices[String(r.code || '')];
      const rev = inv ? calcInvoiceTotals(inv).grandTotal : 0;
      const revPerUnit = units.length > 0 ? Math.round(rev / units.length) : rev;
      for (const u of units) {
        const vName = normalizeVehicleBucket(u.name);
        const cur = vehicleMap.get(vName) || { orders: 0, revenue: 0 };
        vehicleMap.set(vName, { orders: cur.orders + u.count, revenue: cur.revenue + revPerUnit });
      }

      const parsedNote = extractRentalTypeFromNotes(String(r.customer_notes || ''));
      typeMap.set(parsedNote.rentalType, (typeMap.get(parsedNote.rentalType) || 0) + 1);

      const dest = String(r.destination || '').trim();
      if (dest) destMap.set(dest, (destMap.get(dest) || 0) + 1);
    }

    const totalVehicleOrders = Array.from(vehicleMap.values()).reduce((s, x) => s + x.orders, 0);
    const topVehicles = Array.from(vehicleMap.entries())
      .map(([name, info]) => ({
        name,
        orders: info.orders,
        revenue: info.revenue,
        sharePct: totalVehicleOrders > 0 ? Math.round((info.orders / totalVehicleOrders) * 100) : 0,
      }))
      .sort((a, b) => b.orders - a.orders || b.revenue - a.revenue)
      .slice(0, 6);

    const driverRankMap = new Map<
      string,
      { trips: number; totalDays: number; totalWages: number; simActive: boolean }
    >();
    const driverSimLookup = new Map<string, boolean>();
    for (const d of drivers) {
      driverSimLookup.set(d.fullName.toLowerCase(), evaluateSimStatus(d.simExpiresAt).isActive);
    }
    for (const w of driverWages) {
      const key = w.driverName.trim() || 'Driver';
      const cur = driverRankMap.get(key) || {
        trips: 0,
        totalDays: 0,
        totalWages: 0,
        simActive: driverSimLookup.get(key.toLowerCase()) ?? true,
      };
      driverRankMap.set(key, {
        trips: cur.trips + 1,
        totalDays: cur.totalDays + Math.max(1, w.days),
        totalWages: cur.totalWages + w.totalAmount,
        simActive: cur.simActive,
      });
    }
    const topDrivers = Array.from(driverRankMap.entries())
      .map(([name, info]) => ({ name, ...info }))
      .sort((a, b) => b.trips - a.trips || b.totalDays - a.totalDays)
      .slice(0, 6);

    const totalTypes = Array.from(typeMap.values()).reduce((s, x) => s + x, 0);
    const rentalTypeMix = Array.from(typeMap.entries())
      .map(([lbl, count]) => ({
        label: lbl.replace('Kebutuhan ', ''),
        count,
        pct: totalTypes > 0 ? Math.round((count / totalTypes) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    const topDestinations = Array.from(destMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const totalLedgerIncome = ledgerEntries.reduce((s, e) => s + e.income, 0);
    const totalLedgerExpense = ledgerEntries.reduce((s, e) => s + e.expense, 0);
    const netProfit = totalLedgerIncome - totalLedgerExpense;
    const marginPct =
      totalLedgerIncome > 0 ? Math.round((netProfit / totalLedgerIncome) * 100) : 0;
    const pendingFuelCount = fuelExpenses.filter((x) => x.completionStatus !== 'selesai').length;
    const simWarningCount = drivers.filter(
      (d) => evaluateSimStatus(d.simExpiresAt).status !== 'aktif'
    ).length;

    // Customer & Business Behavior Metrics (unique to /admin/analisis-pemesanan)
    const filteredReqs = rawRequests.filter(filter);
    const dowOrder = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
    const dowCounts: Record<string, number> = Object.fromEntries(dowOrder.map((d) => [d, 0]));
    const jakartaWeekdayFmt = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      timeZone: 'Asia/Jakarta',
    });
    const mapEnDayToId: Record<string, string> = {
      Mon: 'Sen',
      Tue: 'Sel',
      Wed: 'Rab',
      Thu: 'Kam',
      Fri: 'Jum',
      Sat: 'Sab',
      Sun: 'Min',
    };

    const customerMap = new Map<string, { name: string; orders: number; totalSpent: number }>();
    let totalOrderValue = 0;
    let valuedOrderCount = 0;
    let closedOrderCount = 0;

    for (const b of bs) {
      const wd = mapEnDayToId[jakartaWeekdayFmt.format(new Date(b.created_at))] || 'Sen';
      dowCounts[wd] = (dowCounts[wd] || 0) + 1;

      const inv = savedInvoices[String(b.code || '')];
      const orderVal = inv ? calcInvoiceTotals(inv).grandTotal : Number(b.total || 0);
      if (orderVal > 0) {
        totalOrderValue += orderVal;
        valuedOrderCount += 1;
      }
      const st = bookingStatus(b);
      if (['terkonfirmasi', 'berlangsung', 'selesai'].includes(st)) {
        closedOrderCount += 1;
      }

      const rawCustName = String(b.guest_name || b.snapshot?.guest_name || inv?.customerName || 'Pelanggan HIFARA').trim();
      const custKey = rawCustName.toLowerCase();
      const prev = customerMap.get(custKey) || { name: rawCustName, orders: 0, totalSpent: 0 };
      customerMap.set(custKey, {
        name: prev.name,
        orders: prev.orders + 1,
        totalSpent: prev.totalSpent + orderVal,
      });
    }

    for (const r of filteredReqs) {
      const wd = mapEnDayToId[jakartaWeekdayFmt.format(new Date(r.created_at))] || 'Sen';
      dowCounts[wd] = (dowCounts[wd] || 0) + 1;

      const inv = savedInvoices[String(r.code || '')];
      const orderVal = inv ? calcInvoiceTotals(inv).grandTotal : 0;
      if (orderVal > 0) {
        totalOrderValue += orderVal;
        valuedOrderCount += 1;
      }
      const reqSt = String(r.status || '').toLowerCase();
      if (
        reqSt.includes('konfirm') ||
        reqSt.includes('selesai') ||
        reqSt.includes('lunas') ||
        (inv && calcInvoiceTotals(inv).paidAmount > 0)
      ) {
        closedOrderCount += 1;
      }

      const rawCustName = String(r.customer_name || inv?.customerName || 'Pelanggan Web').trim();
      const custKey = rawCustName.toLowerCase();
      const prev = customerMap.get(custKey) || { name: rawCustName, orders: 0, totalSpent: 0 };
      customerMap.set(custKey, {
        name: prev.name,
        orders: prev.orders + 1,
        totalSpent: prev.totalSpent + orderVal,
      });
    }

    const totalBehaviorOrders = bs.length + filteredReqs.length;
    const avgOrderValue =
      valuedOrderCount > 0 ? Math.round(totalOrderValue / valuedOrderCount) : 0;
    const closingRatePct =
      totalBehaviorOrders > 0 ? Math.round((closedOrderCount / totalBehaviorOrders) * 100) : 0;
    const customerList = Array.from(customerMap.values());
    const uniqueCustomerCount = customerList.length;
    const repeatCustomerCount = customerList.filter((c) => c.orders >= 2).length;
    const topCustomers = customerList
      .sort((a, b) => b.orders - a.orders || b.totalSpent - a.totalSpent)
      .slice(0, 5);
    const dayOfWeekStats = dowOrder.map((day) => ({ day, count: dowCounts[day] || 0 }));

    const isFinancePage =
      p === 'rekap-pemasukan' || p === 'rekap-pengeluaran' || p === 'laporan';
    const financeMode: 'income' | 'expense' | 'full' =
      p === 'rekap-pemasukan' ? 'income' : p === 'rekap-pengeluaran' ? 'expense' : 'full';
    const isAnalyticsPage = p === 'analisis-pemesanan';
    const dashHeading =
      p === 'rekap-pemasukan'
        ? 'Rekap Pemasukan'
        : p === 'rekap-pengeluaran'
        ? 'Rekap Pengeluaran'
        : p === 'laporan'
        ? 'Laporan Keuangan'
        : isAnalyticsPage
        ? 'Analisis Pemesanan'
        : 'Dashboard - Ringkasan Bisnis HIFARA';
    const dashDesc =
      p === 'rekap-pemasukan'
        ? 'Pantau seluruh pemasukan sewa (DP & Pelunasan) secara terperinci, siap filter periode, cetak PDF, dan ekspor CSV.'
        : p === 'rekap-pengeluaran'
        ? 'Pantau seluruh pengeluaran operasional (Upah Driver & Pengeluaran BBM) secara transparan dan terukur.'
        : p === 'laporan'
        ? 'Laporan keuangan menyeluruh (Pemasukan, Pengeluaran & Laba Bersih) siap Cetak / PDF dan Ekspor CSV (Excel).'
        : isAnalyticsPage
        ? 'Analisis lanjutan perilaku pelanggan (customer behavior) & performa operasional bisnis untuk pengambilan keputusan.'
        : 'Ringkasan performa harian, tren aktivitas 7 hari, volume bulanan, dan status transaksi aktif HIFARA.';

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>{dashHeading}</h1>
            <p style={{ marginBottom: 0 }}>{dashDesc}</p>
          </div>
          <div className="dash-head-actions">
            {p === 'rekap-pemasukan' ? (
              <>
                <Btn href="/admin/pembayaran" kind="light btn-sm">
                  Kelola Pembayaran
                </Btn>
                <Btn href="/admin/laporan" kind="gold btn-sm">
                  Laporan Keuangan →
                </Btn>
              </>
            ) : p === 'rekap-pengeluaran' ? (
              <>
                <Btn href="/admin/upah-driver" kind="light btn-sm">
                  Upah Driver
                </Btn>
                <Btn href="/admin/kelola-bbm" kind="light btn-sm">
                  Kelola BBM
                </Btn>
                <Btn href="/admin/laporan" kind="gold btn-sm">
                  Laporan Keuangan →
                </Btn>
              </>
            ) : p === 'laporan' ? (
              <>
                <Btn href="/admin/rekap-pemasukan" kind="light btn-sm">
                  Rekap Pemasukan
                </Btn>
                <Btn href="/admin/rekap-pengeluaran" kind="light btn-sm">
                  Rekap Pengeluaran
                </Btn>
              </>
            ) : isAnalyticsPage ? (
              <>
                <Btn href="/admin" kind="light btn-sm">
                  Dashboard
                </Btn>
                <Btn href="/admin/laporan" kind="gold btn-sm">
                  Laporan Keuangan →
                </Btn>
              </>
            ) : (
              <>
                <Btn href="/admin/analisis-pemesanan" kind="light btn-sm">
                  Analisis Pemesanan
                </Btn>
                <Btn href="/admin/kelola-bbm" kind="light btn-sm">
                  Kelola BBM
                </Btn>
                <Btn href="/admin/reservasi" kind="gold btn-sm">
                  + Kelola Reservasi
                </Btn>
              </>
            )}
          </div>
        </div>

        {isFinancePage && <AdminFinanceReport entries={ledgerEntries} mode={financeMode} />}

        {isAnalyticsPage && (
          <>
            <AdminPeriodFilter
              basePath="/admin/analisis-pemesanan"
              activeMonth={month}
              activeFrom={from}
              activeTo={to}
              totalMatched={totalBookingsDisplay}
            />

            <AdminBookingAnalytics
              avgOrderValue={avgOrderValue}
              closingRatePct={closingRatePct}
              repeatCustomerCount={repeatCustomerCount}
              uniqueCustomerCount={uniqueCustomerCount}
              totalOrders={totalBehaviorOrders}
              dayOfWeekStats={dayOfWeekStats}
              topVehicles={topVehicles}
              topDrivers={topDrivers}
              rentalTypeMix={rentalTypeMix}
              topDestinations={topDestinations}
              topCustomers={topCustomers}
              financialPulse={{
                totalIncome: totalLedgerIncome,
                totalExpense: totalLedgerExpense,
                netProfit,
                marginPct,
                pendingFuelCount,
                simWarningCount,
              }}
            />
          </>
        )}

        {p === '' && (
          <>
            <AdminPeriodFilter
              basePath="/admin"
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
                  <h2>Reservasi {isFiltered ? 'pada periode terpilih' : 'terbaru'}</h2>
                  <small>Menampilkan {isFiltered ? bs.length : Math.min(bs.length, 8)} dari {bs.length} reservasi</small>
                </div>
                <Btn href="/admin/reservasi" kind="light btn-sm">
                  Lihat Semua →
                </Btn>
              </div>
              <BookingTable items={isFiltered ? bs : bs.slice(0, 8)} admin />
            </section>
          </>
        )}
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
          destination: String(b.destination || '-'),
          pickup: String(b.pickup || '-'),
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
                billToAddress: String(b.snapshot?.guest_address || b.pickup || 'Medan'),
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
          <div className="dash-card-head" style={{ marginBottom: 12 }}>
            <div>
              <h1>Invoice &amp; Tagihan</h1>
              <p style={{ marginBottom: 0 }}>
                Pantau tagihan, status pembayaran, penerusan ke customer, dan kelola dokumen invoice.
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
          <div className="dash-head-actions">
            <Btn href="/admin/invoice" kind="light btn-sm">
              Daftar Invoice
            </Btn>
            <Btn href="/admin/monitoring" kind="gold btn-sm">
              Monitoring Layanan →
            </Btn>
          </div>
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
  } else if (p === 'monitoring') {
    const [
      bs,
      rawReqs,
      savedInvoices,
      portalPayments,
      dispatches,
      drivers,
      driverWages,
      fuelExpenses,
      fleet,
    ] = await Promise.all([
      list('bookings'),
      safeBookingRequests(),
      listAllSavedInvoices(),
      list('payments'),
      listServiceDispatches(),
      listDrivers(),
      listDriverWages(),
      listFuelExpenses(),
      list('fleet'),
    ]);

    const todayYmd = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
    const toJakartaYmd = (iso: string) =>
      iso ? new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }) : todayYmd;
    const calcDays = (sYmd: string, eYmd: string) => {
      if (!sYmd || !eYmd) return 1;
      const a = new Date(`${sYmd}T00:00:00+07:00`).getTime();
      const b = new Date(`${eYmd}T00:00:00+07:00`).getTime();
      if (Number.isNaN(a) || Number.isNaN(b) || b < a) return 1;
      return Math.max(1, Math.round((b - a) / 86400000) + 1);
    };

    const portalPaidByBooking: Record<string, number> = {};
    for (const py of portalPayments) {
      if (py.status !== 'diterima') continue;
      const bid = String(py.booking_id);
      portalPaidByBooking[bid] = (portalPaidByBooking[bid] || 0) + Number(py.amount || 0);
    }

    const fleetNames = Array.from(
      new Set([
        ...OFFICIAL_FLEET_NAMES,
        ...fleet.filter((x) => x.active).map((x) => String(x.name || '')),
      ])
    ).filter(Boolean);

    const fleetCatalog = fleet
      .filter((x) => x.active)
      .map((x) => ({
        name: String(x.name || ''),
        image: String(x.image_url || ''),
        capacity: Number(x.capacity || 0),
      }))
      .filter((x) => x.name);

    const monitoringOrders: MonitoringOrderItem[] = [];
    const seenCodes = new Set<string>();

    const NON_VEHICLE_RE =
      /fotografi|videografi|drone|dokumentasi|dekorasi|bunga|bbm|tol|parkir|overtime|makan|snack|hotel|tiket/i;

    const extractOrderedUnits = (savedInv: InvoiceRecord | undefined, fallbackVehicle: string): string[] => {
      if (savedInv && savedInv.items.length > 0) {
        const picked: string[] = [];
        for (const it of savedInv.items) {
          const desc = String(it.description || '').trim();
          if (!desc || NON_VEHICLE_RE.test(desc)) continue;
          const low = desc.toLowerCase();
          const matchedOfficial = OFFICIAL_FLEET_NAMES.find((o) => {
            const firstToken = o.toLowerCase().split(/[\s/]+/)[0];
            return low.includes(firstToken) || (firstToken === 'alphard' && low.includes('vellfire')) || (firstToken === 'innova' && low.includes('zenix')) || (firstToken === 'mercedes-benz' && (low.includes('mercedes') || low.includes('mercy')));
          });
          const unitLabel = matchedOfficial || desc.split('-')[0].split('-')[0].trim();
          const repeatCount = String(it.unit || '').toLowerCase() === 'unit' ? Math.max(1, Math.round(Number(it.qty) || 1)) : 1;
          for (let k = 0; k < repeatCount; k++) picked.push(unitLabel);
        }
        if (picked.length > 0) return picked;
      }
      const parsed = parseBookedUnits(fallbackVehicle || 'Hiace Premio');
      const expanded: string[] = [];
      for (const u of parsed) {
        for (let i = 0; i < Math.max(1, u.count); i++) expanded.push(u.name);
      }
      return expanded.length > 0 ? expanded : ['Hiace Premio'];
    };

    for (const b of bs) {
      const code = String(b.code || '');
      if (!code || seenCodes.has(code)) continue;
      seenCodes.add(code);
      const saved = savedInvoices[code];
      const portalPaid = portalPaidByBooking[String(b.id)] || 0;
      const totals = saved
        ? calcInvoiceTotals({
            ...saved,
            paidAmount: Math.max(saved.paidAmount || 0, portalPaid),
          })
        : calcInvoiceTotals({
            items: [{ id: '1', description: '', qty: 1, unit: 'hari', price: Number(b.total || 0) }],
            discountPercent: 0,
            taxPercent: 0,
            dpPercent: Number(b.dp_percent ?? 20),
            paidAmount: portalPaid,
          });

      const parsed = extractRentalTypeFromNotes(String(b.notes || ''));
      const startDate = saved?.rentalStartDate || toJakartaYmd(String(b.start_at || ''));
      const endDate = saved?.rentalEndDate || toJakartaYmd(String(b.end_at || b.start_at || ''));
      const bSt = bookingStatus(b);
      const isReady =
        totals.paidAmount > 0 ||
        ['terkonfirmasi', 'berlangsung', 'selesai'].includes(bSt);
      const vehicleLabel = String(b.snapshot?.fleet || 'Armada HIFARA');

      monitoringOrders.push({
        code,
        sourceType: 'booking',
        sourceId: String(b.id),
        invoiceNumber: saved?.invoiceNumber || '',
        customerName:
          saved?.customerName || String(b.guest_name || b.snapshot?.guest_name || 'Pelanggan Portal'),
        businessName: saved?.businessName || parsed.businessName,
        customerPhone:
          saved?.customerPhone || String(b.guest_phone || b.snapshot?.guest_phone || ''),
        rentalType: saved?.rentalType || parsed.rentalType,
        orderedUnits: extractOrderedUnits(saved, vehicleLabel),
        unitSummary: vehicleLabel,
        pickupLocation: String(b.pickup || ''),
        destination: String(b.destination || ''),
        startDate,
        endDate,
        days: calcDays(startDate, endDate),
        pickupTime: b.start_at
          ? new Date(b.start_at).toLocaleTimeString('id-ID', {
              hour: '2-digit',
              minute: '2-digit',
              timeZone: 'Asia/Jakarta',
            })
          : '08:00',
        grandTotal: totals.grandTotal,
        paidAmount: totals.paidAmount,
        remaining: totals.totalPayment,
        paymentStatus: totals.paymentStatus,
        isReadyForDispatch: isReady,
        dispatch: dispatches[code] || null,
      });
    }

    for (const r of rawReqs) {
      const code = String(r.code || '');
      if (!code || seenCodes.has(code)) continue;
      seenCodes.add(code);
      const saved = savedInvoices[code];
      const totals = saved
        ? calcInvoiceTotals(saved)
        : calcInvoiceTotals({
            items: [{ id: '1', description: '', qty: 1, unit: 'hari', price: 0 }],
            discountPercent: 0,
            taxPercent: 0,
            dpPercent: 20,
            paidAmount: 0,
          });
      const parsed = extractRentalTypeFromNotes(String(r.customer_notes || ''));
      const startDate = saved?.rentalStartDate || String(r.start_date || todayYmd);
      const endDate = saved?.rentalEndDate || String(r.end_date || r.start_date || todayYmd);
      const rSt = String(r.status || '').toLowerCase();
      const isReady =
        totals.paidAmount > 0 ||
        rSt.includes('konfirm') ||
        rSt.includes('selesai');
      const vehicleLabel = String(r.vehicle_name || 'Armada HIFARA');

      monitoringOrders.push({
        code,
        sourceType: 'request',
        sourceId: String(r.booking_id),
        invoiceNumber: saved?.invoiceNumber || '',
        customerName: saved?.customerName || String(r.customer_name || 'Pelanggan HIFARA'),
        businessName: saved?.businessName || parsed.businessName,
        customerPhone: saved?.customerPhone || String(r.customer_phone || ''),
        rentalType: saved?.rentalType || parsed.rentalType,
        orderedUnits: extractOrderedUnits(saved, vehicleLabel),
        unitSummary: vehicleLabel,
        pickupLocation: String(r.pickup_location || ''),
        destination: String(r.destination || ''),
        startDate,
        endDate,
        days: calcDays(startDate, endDate),
        pickupTime: String(r.start_time || '08:00'),
        grandTotal: totals.grandTotal,
        paidAmount: totals.paidAmount,
        remaining: totals.totalPayment,
        paymentStatus: totals.paymentStatus,
        isReadyForDispatch: isReady,
        dispatch: dispatches[code] || null,
      });
    }

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 12 }}>
          <div>
            <h1>Monitoring Layanan &amp; Penugasan Unit</h1>
            <p style={{ marginBottom: 0 }}>
              Tetapkan unit &amp; driver untuk pesanan yang sudah DP/Lunas, pantau perjalanan berlangsung hingga selesai, serta sinkron otomatis ke BBM &amp; Upah Driver.
            </p>
          </div>
          <div className="dash-head-actions">
            <Btn href="/admin/pembayaran" kind="light btn-sm">
              ← Pembayaran
            </Btn>
            <Btn href="/admin/upah-driver" kind="light btn-sm">
              Upah Driver
            </Btn>
            <Btn href="/admin/kelola-bbm" kind="gold btn-sm">
              Kelola BBM →
            </Btn>
          </div>
        </div>

        <AdminMonitoringHub
          orders={monitoringOrders}
          drivers={drivers}
          wages={driverWages}
          fuelExpenses={fuelExpenses}
          fleetNames={fleetNames}
          fleetCatalog={fleetCatalog}
          action={adminAction}
        />
      </>
    );
  } else if (p === 'perawatan' || p === 'kalender') {
    redirect('/admin/reservasi');
  } else if (p === 'promo') {
    await ensureInitialPromosSeeded();
    const allContent = await list('content');
    const promoItems = extractPromosFromContent(allContent);

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>Promo &amp; Campaign Website</h1>
            <p style={{ marginBottom: 0 }}>
              Atur campaign promo aktif untuk halaman /promo sekaligus pilih promo mana yang ingin dipasang sebagai Banner Utama di Hero Beranda.
            </p>
          </div>
          <div className="dash-head-actions">
            <Btn href="/promo" kind="light btn-sm">
              Lihat Halaman /promo ↗
            </Btn>
            <Btn href="/" kind="light btn-sm">
              Lihat Hero Beranda ↗
            </Btn>
          </div>
        </div>
        <AdminPromoManager items={promoItems} action={adminAction} />
      </>
    );
  } else if (p === 'faq') {
    await ensureInitialFaqsSeeded();
    const allContent = await list('content');
    const faqItems = allContent
      .filter((x) => String(x.slug || '').startsWith('faq-'))
      .map(parseFaqRow);

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>Kelola FAQ Website</h1>
            <p style={{ marginBottom: 0 }}>
              Tambah, edit, sembunyikan, atau hapus daftar pertanyaan &amp; jawaban yang tampil dinamis di halaman publik /faq dan Beranda.
            </p>
          </div>
          <div className="dash-head-actions">
            <Btn href="/faq" kind="light btn-sm">
              Lihat Halaman /faq ↗
            </Btn>
            <Btn href="/admin/konten" kind="light btn-sm">
              Konten Website
            </Btn>
          </div>
        </div>
        <AdminFaqManager items={faqItems} action={adminAction} />
      </>
    );
  } else if (p === 'mitra-r2r') {
    const [partners, r2rPays, bookings, savedInvoices] = await Promise.all([
      listR2RPartners(),
      listR2RPayments(),
      list('bookings'),
      listAllSavedInvoices(),
    ]);
    const todayYmd = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
    const { items: billingItems, summary } = buildR2RBillingLedger({
      bookings,
      partners,
      payments: r2rPays,
      invoices: savedInvoices,
      todayYmd,
    });

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>Kemitraan R2R (Rental to Rental)</h1>
            <p style={{ marginBottom: 0 }}>
              Kelola persetujuan mitra rental, monitoring pemakaian unit HIFARA oleh mitra, serta
              validasi pembayaran &amp; piutang (Pending, Paid, Overdue).
            </p>
          </div>
          <Btn href="/kemitraan-r2r" kind="light btn-sm">
            Lihat Halaman /kemitraan-r2r ↗
          </Btn>
        </div>
        <AdminR2RHub
          partners={partners}
          billingItems={billingItems}
          summary={summary}
          payments={r2rPays}
          initialTab={val(q, 'tab') || 'mitra'}
          action={adminAction}
        />
      </>
    );
  } else if (p === 'pelanggan') {
    const [manualCustomers, profiles, bookings, requests, savedInvoices] = await Promise.all([
      listCrmCustomers(),
      listWhere('profiles', 'role', 'customer'),
      list('bookings'),
      safeBookingRequests(),
      listAllSavedInvoices(),
    ]);
    const unifiedCustomers = buildUnifiedCustomerDatabase({
      manualCustomers,
      profiles,
      bookings,
      requests,
      invoices: savedInvoices,
    });

    body = (
      <>
        <div className="dash-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h1>Database Pelanggan &amp; Mitra</h1>
            <p style={{ marginBottom: 0 }}>
              Tercatat otomatis dari seluruh pemesanan (termasuk Non-User, Perusahaan/Company, dan Mitra R2R) - nama &amp; nomor HP yang sama otomatis digabungkan menjadi satu data.
            </p>
          </div>
          <Btn href="/admin/pengguna" kind="light btn-sm">
            Akses Pengguna →
          </Btn>
        </div>
        <AdminCustomersHub customers={unifiedCustomers} action={adminAction} />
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
              src={me.profile?.avatar_url || '/images/avatar-admin-cs.svg'}
              alt="Foto Profil Admin"
              className="admin-profile-preview"
            />
            <h3>{me.profile?.name || 'Admin HIFARA'}</h3>
            <p style={{ marginBottom: 8 }}>{me.user.email}</p>
            <span className="rule-chip">Administrator</span>
            <div className="actions" style={{ justifyContent: 'center', marginTop: 18 }}>
              <ChangePasswordModal action={adminAction} backPath="/admin/profil" />
            </div>
          </div>

          <form className="form card admin-compact-card" action={adminAction}>
            <h3>Perbarui Informasi Profil</h3>
            <Hidden name="mode" value="admin_profile" />
            <div className="admin-form-grid">
              <Input name="name" label="Nama Lengkap Admin" value={me.profile?.name} required />
              <Input name="phone" label="No. WhatsApp" type="tel" value={me.profile?.phone} />
              <div className="field-span-2">
                <AvatarCropField
                  name="avatar_url"
                  label="Foto Profil Admin (Crop 1:1 · Zoom & Geser)"
                  defaultValue={me.profile?.avatar_url || '/images/avatar-admin-cs.svg'}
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
  } else if (p === 'tiket') {
    const tickets = await listSupportTickets();
    body = (
      <SupportTicketCenter
        mode="admin"
        tickets={tickets}
        initialTicketId={val(q, 'ticket')}
        backPath="/admin/tiket"
        action={supportTicketAction}
      />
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
