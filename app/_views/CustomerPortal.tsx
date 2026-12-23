import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FleetCatalog from "../components/FleetCatalog";
import { requireUser, waktu } from "../../lib/db";
import { resolveAdminWa } from "../../lib/whatsapp";
import { customerAction } from "../actions";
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
    const bs = await listWhere('bookings', 'customer_id', a.user.id);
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
        <PaymentTable items={await listWhere('payments', 'customer_id', a.user.id)} />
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
            items={(await listWhere('inquiries', 'customer_id', a.user.id)).map((x) => [
              x.message,
              waktu(x.created_at),
              <Status key="s" value={x.status} />,
            ])}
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
