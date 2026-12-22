'use server';
import { db, configured, requireUser, requireAdmin, site } from '../lib/db';
import { modules } from '../lib/modules';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { randomUUID } from 'node:crypto';
import {
  type InvoiceRecord,
  buildDefaultPaymentTerms,
  calcInvoiceTotals,
} from '../lib/invoice';
import { loadOrBuildInvoiceByCode, saveInvoiceRecord } from '../lib/invoice-store';

const str = (f: FormData, k: string) => String(f.get(k) || '').trim();
const n = (f: FormData, k: string) => Number(str(f, k));
const flag = (f: FormData, k: string) => f.get(k) === 'on';
const date = (f: FormData, k: string) => {
  const v = str(f, k);
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v) ? v + ':00+07:00' : null;
};
const safe = (v: string) =>
  /^\/(?!\/)[a-zA-Z0-9/_-]*(?:\?[^#\\]*)?$/.test(v) && !v.includes('\\') ? v : '/akun';

function done(path: string, msg: string): never {
  revalidatePath('/', 'layout');
  redirect(path + (path.includes('?') ? '&' : '?') + 'pesan=' + encodeURIComponent(msg));
}

function check(
  error: unknown,
  path: string,
  msg = 'Data tidak dapat diproses. Periksa isian, izin, atau ketersediaan jadwal.'
) {
  if (error) done(path, msg);
}

async function uploadMediaFile(s: Awaited<ReturnType<typeof db>>, file: FormDataEntryValue | null, back: string) {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > 3 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    done(back, 'Gambar harus JPG, PNG, atau WebP maksimal 3 MB.');
  }
  const ext = file.type.split('/')[1];
  const path = randomUUID() + '.' + ext;
  const { error: upErr } = await s.storage.from('media').upload(path, file, { contentType: file.type });
  if (upErr) done(back, 'Gagal mengunggah gambar ke penyimpanan.');
  return s.storage.from('media').getPublicUrl(path).data.publicUrl;
}

export async function authAction(f: FormData) {
  const mode = str(f, 'mode');
  const path =
    mode === 'register'
      ? '/daftar'
      : mode === 'reset'
      ? '/lupa-kata-sandi'
      : mode === 'update'
      ? '/atur-ulang-kata-sandi'
      : mode === 'admin'
      ? '/admin/masuk'
      : '/masuk';
  if (!configured()) done(path, 'Database belum dikonfigurasi.');
  const s = await db();
  const email = str(f, 'email');
  const password = str(f, 'password');
  const next = safe(str(f, 'next'));

  if (mode === 'logout') {
    await s.auth.signOut();
    redirect('/');
  }
  if (mode === 'register') {
    if (!flag(f, 'consent') || password.length < 8 || !str(f, 'name') || !str(f, 'phone')) {
      done(path, 'Lengkapi data dan persetujuan. Kata sandi minimal 8 karakter.');
    }
    const { error } = await s.auth.signUp({
      email,
      password,
      options: {
        data: { name: str(f, 'name'), phone: str(f, 'phone') },
        emailRedirectTo: site() + '/auth/confirm?next=' + encodeURIComponent(next),
      },
    });
    check(error, path, 'Pendaftaran gagal. Periksa email dan kata sandi.');
    done('/verifikasi-email', 'Periksa email untuk mengaktifkan akun.');
  }
  if (mode === 'reset') {
    await s.auth.resetPasswordForEmail(email, {
      redirectTo: site() + '/auth/confirm?next=/atur-ulang-kata-sandi',
    });
    done(path, 'Jika email terdaftar, tautan pengaturan ulang akan dikirim.');
  }
  if (mode === 'update') {
    await requireUser();
    if (password.length < 8) done(path, 'Kata sandi minimal 8 karakter.');
    const { error } = await s.auth.updateUser({ password });
    check(error, path);
    done('/akun', 'Kata sandi berhasil diperbarui.');
  }

  const { error } = await s.auth.signInWithPassword({ email, password });
  check(error, path, 'Email atau kata sandi salah, atau email belum diverifikasi.');

  const { data: uData } = await s.auth.getUser();
  const { data: prof } = uData.user
    ? await s.from('profiles').select('role').eq('id', uData.user.id).maybeSingle()
    : { data: null };

  if (mode === 'admin') {
    if (prof?.role !== 'admin') {
      await s.auth.signOut();
      done(path, 'Akun ini tidak memiliki akses admin.');
    }
    redirect('/admin');
  }
  if (prof?.role === 'admin') redirect('/admin');
  redirect(next);
}

export async function bookingAction(f: FormData) {
  const admin = flag(f, 'offline');
  const guestMode = flag(f, 'guest_order');
  const s = await db();
  const back = admin ? '/admin/reservasi' : '/reservasi';

  if (admin) {
    await requireAdmin();
  } else if (guestMode) {
    const gName = str(f, 'guest_name');
    const gPhone = str(f, 'guest_phone');
    const gEmail = str(f, 'guest_email');
    const gNotes = str(f, 'notes');
    if (gName.length < 2 || gPhone.replace(/\D/g, '').length < 8 || gNotes.length < 5) {
      done(back, 'Lengkapi Nama Pemesan, No. WhatsApp aktif, dan Keterangan Pemesanan (minimal 5 karakter).');
    }
    const { data, error } = await s.rpc('create_guest_booking', {
      p_fleet: str(f, 'fleet'),
      p_package: str(f, 'package'),
      p_start: date(f, 'start'),
      p_end: date(f, 'end'),
      p_destination: str(f, 'destination'),
      p_pickup: str(f, 'pickup'),
      p_passengers: n(f, 'passengers'),
      p_notes: gNotes,
      p_addons: f.getAll('addons').map(String),
      p_guest_name: gName,
      p_guest_phone: gPhone,
      p_guest_email: gEmail,
    });
    if (error || !data) {
      const msg =
        (error as { message?: string } | null)?.message?.includes('create_guest_booking')
          ? 'Fitur pemesanan tanpa login belum aktif di database. Jalankan migrasi 004_guest_booking.sql di Supabase SQL Editor.'
          : (error as { message?: string } | null)?.message ||
            'Pemesanan gagal. Periksa tanggal, kapasitas armada, dan kelengkapan keterangan.';
      done(back, msg);
    }
    const info = data as Record<string, any>;
    const qs = new URLSearchParams({
      kode: String(info.code || ''),
      nama: gName,
      wa: gPhone.replace(/\D/g, ''),
      armada: String(info.fleet || ''),
      paket: String(info.package || ''),
      total: String(info.total || 0),
      dp: String(info.dp || 0),
      status: String(info.status || ''),
    });
    revalidatePath('/', 'layout');
    redirect('/reservasi/berhasil?' + qs.toString());
  } else {
    await requireUser('/reservasi');
  }

  const { data, error } = await s.rpc('create_booking', {
    p_fleet: str(f, 'fleet'),
    p_package: str(f, 'package'),
    p_start: date(f, 'start'),
    p_end: date(f, 'end'),
    p_destination: str(f, 'destination'),
    p_pickup: str(f, 'pickup'),
    p_passengers: n(f, 'passengers'),
    p_notes: str(f, 'notes'),
    p_addons: f.getAll('addons').map(String),
    p_customer: admin ? str(f, 'customer') : null,
  });
  check(error, back, 'Reservasi gagal. Periksa tanggal, kapasitas, tarif dan ketersediaan armada.');
  if (admin) done('/admin/reservasi/' + data, 'Reservasi dibuat.');
  const { data: b } = await s.from('bookings').select('code').eq('id', data).single();
  done('/akun/reservasi/' + b?.code, 'Reservasi berhasil diajukan.');
}

export async function customerAction(f: FormData) {
  const a = await requireUser();
  const s = await db();
  const mode = str(f, 'mode');
  const id = str(f, 'id');
  const back = '/akun/reservasi/' + encodeURIComponent(str(f, 'code'));

  if (mode === 'profile') {
    const payload: Record<string, unknown> = {
      name: str(f, 'name').slice(0, 120),
      phone: str(f, 'phone').slice(0, 30),
    };
    const uploaded = await uploadMediaFile(s, f.get('image_file'), '/akun/profil');
    const avatarInput = str(f, 'avatar_url');
    if (uploaded) payload.avatar_url = uploaded;
    else if (avatarInput && /^(https:\/\/|\/images\/)/.test(avatarInput)) payload.avatar_url = avatarInput;

    let { error } = await s.from('profiles').update(payload).eq('id', a.user.id);
    if (error && 'avatar_url' in payload) {
      delete payload.avatar_url;
      ({ error } = await s.from('profiles').update(payload).eq('id', a.user.id));
    }
    check(error, '/akun/profil');
    done('/akun/profil', 'Profil berhasil disimpan.');
  }

  if (mode === 'inquiry') {
    const { error } = await s.from('inquiries').insert({
      customer_id: a.user.id,
      name: a.profile?.name || '',
      email: a.user.email || '',
      message: str(f, 'message'),
      kind: str(f, 'kind') === 'perusahaan' ? 'perusahaan' : 'kontak',
    });
    check(error, '/akun/bantuan');
    done('/akun/bantuan', 'Pesan berhasil dikirim.');
  }

  if (mode === 'payment') {
    const file = f.get('proof');
    if (
      !(file instanceof File) ||
      !file.size ||
      file.size > 3 * 1024 * 1024 ||
      !['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)
    ) {
      done(back, 'Gunakan JPG, PNG atau PDF maksimal 3 MB.');
    }
    const ext = file.type === 'application/pdf' ? 'pdf' : file.type === 'image/png' ? 'png' : 'jpg';
    const path = a.user.id + '/' + randomUUID() + '.' + ext;
    const { error: upload } = await s.storage.from('proofs').upload(path, file, { contentType: file.type });
    check(upload, back, 'Bukti transfer gagal diunggah.');
    const { error } = await s.rpc('submit_payment', { p_id: id, p_amount: n(f, 'amount'), p_path: path });
    check(error, back, 'Pembayaran tidak dapat diajukan. Periksa nominal dan status.');
    done(back, 'Bukti dikirim untuk diverifikasi.');
  }

  if (!['accept', 'cancel'].includes(mode)) done('/akun', 'Tindakan tidak dikenal.');
  const { error } = await s.rpc(mode === 'accept' ? 'accept_offer' : 'request_cancel', { p_id: id });
  check(error, back);
  done(back, mode === 'accept' ? 'Penawaran diterima.' : 'Permintaan pembatalan dikirim.');
}

export async function adminAction(f: FormData) {
  const me = await requireAdmin();
  const s = await db();
  const mode = str(f, 'mode');
  const id = str(f, 'id');
  const page = str(f, 'page');
  const back = safe(str(f, 'back') || '/admin/' + page);
  let error: unknown;

  if (mode === 'admin_profile') {
    const payload: Record<string, unknown> = {
      name: str(f, 'name').slice(0, 120),
      phone: str(f, 'phone').slice(0, 30),
    };
    const uploaded = await uploadMediaFile(s, f.get('image_file'), '/admin/profil');
    const avatarInput = str(f, 'avatar_url');
    if (uploaded) payload.avatar_url = uploaded;
    else if (avatarInput && /^(https:\/\/|\/images\/)/.test(avatarInput)) payload.avatar_url = avatarInput;

    let res = await s.from('profiles').update(payload).eq('id', me.user.id);
    if (res.error && 'avatar_url' in payload) {
      delete payload.avatar_url;
      res = await s.from('profiles').update(payload).eq('id', me.user.id);
      check(res.error, '/admin/profil');
      done('/admin/profil', 'Nama & WhatsApp disimpan. Jalankan migrasi 003 di Supabase SQL Editor untuk mengaktifkan simpan foto profil.');
    }
    check(res.error, '/admin/profil');
    done('/admin/profil', 'Profil & foto admin berhasil diperbarui.');
  } else if (mode === 'save') {
    const m = modules[page];
    if (!m) done('/admin', 'Modul tidak tersedia.');
    const data: Record<string, unknown> = {};
    for (const field of m.fields) {
      if (field.name === 'map_lat' || field.name === 'map_lng') {
        const parsed = parseFloat(str(f, field.name));
        if (Number.isFinite(parsed)) data[field.name] = parsed;
      } else {
        data[field.name] =
          field.type === 'checkbox'
            ? flag(f, field.name)
            : field.type === 'number'
            ? n(f, field.name)
            : str(f, field.name);
      }
      if (field.name === 'phone' && typeof data[field.name] === 'string') {
        const digits = String(data[field.name]).replace(/\D/g, '');
        if (digits.startsWith('0')) data[field.name] = '62' + digits.slice(1);
        else if (digits) data[field.name] = digits;
      }
      if (
        ['instagram_url', 'tiktok_url', 'facebook_url', 'youtube_url'].includes(field.name) &&
        typeof data[field.name] === 'string'
      ) {
        const rawUrl = String(data[field.name]).trim();
        if (!rawUrl) {
          data[field.name] = '';
        } else if (/^https?:\/\//i.test(rawUrl)) {
          data[field.name] = rawUrl;
        } else if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(rawUrl)) {
          data[field.name] = 'https://' + rawUrl;
        } else {
          done(back, `Format URL ${field.label} tidak valid. Gunakan format https://...`);
        }
      }
      if (field.name === 'image_url' && data[field.name] && !/^(https:\/\/|\/images\/)/.test(String(data[field.name]))) {
        done(back, 'URL gambar wajib HTTPS atau path /images/.');
      }
    }
    if (m.fields.some((x) => x.name === 'image_url')) {
      const uploaded = await uploadMediaFile(s, f.get('image_file'), back);
      if (uploaded) data.image_url = uploaded;
    }

    let r = id ? await s.from(m.table).update(data).eq('id', id) : await s.from(m.table).insert(data);
    // Graceful fallback for settings if migration 003 columns haven't been added yet
    if (r.error && page === 'pengaturan') {
      const coreKeys = ['phone', 'email', 'address', 'bank_details', 'dp_percent', 'hold_minutes', 'buffer_minutes', 'booking_enabled'];
      const extKeys = ['instagram_url', 'tiktok_url', 'facebook_url', 'youtube_url', 'map_lat', 'map_lng', 'hero_title', 'hero_subtitle'];
      const coreData: Record<string, unknown> = {};
      const extData: Record<string, unknown> = {};
      coreKeys.forEach((k) => {
        if (k in data) coreData[k] = data[k];
      });
      extKeys.forEach((k) => {
        if (k in data) extData[k] = data[k];
      });
      r = await s.from('settings').update(coreData).eq('id', id || 'main');
      if (!r.error) {
        await s.from('content').upsert(
          {
            slug: 'site-config-ext',
            title: 'Konfigurasi Sosial Media & Situs',
            body: JSON.stringify(extData),
            published: true,
          },
          { onConflict: 'slug' }
        );
      }
    } else if (!r.error && page === 'pengaturan') {
      // Keep fallback in sync in case columns exist
      const extData = {
        instagram_url: data.instagram_url ?? '',
        tiktok_url: data.tiktok_url ?? '',
        facebook_url: data.facebook_url ?? '',
        youtube_url: data.youtube_url ?? '',
        map_lat: data.map_lat ?? 3.50924,
        map_lng: data.map_lng ?? 98.67551,
        hero_title: data.hero_title ?? '',
        hero_subtitle: data.hero_subtitle ?? '',
      };
      await s.from('content').upsert(
        {
          slug: 'site-config-ext',
          title: 'Konfigurasi Sosial Media & Situs',
          body: JSON.stringify(extData),
          published: true,
        },
        { onConflict: 'slug' }
      );
    }
    error = r.error;
  } else if (mode === 'delete') {
    const m = modules[page];
    if (!m || !m.canDelete || !id) done(back, 'Data ini tidak dapat dihapus.');
    const r = await s.from(m.table).delete().eq('id', id);
    if (r.error) {
      done(back, 'Data tidak dapat dihapus karena masih terhubung dengan reservasi/transaksi aktif. Nonaktifkan saja statusnya.');
    }
    done(back, 'Data berhasil dihapus dari database.');
  } else if (mode === 'media_delete') {
    const fileName = str(f, 'file_name');
    if (!fileName) done('/admin/media', 'Nama file tidak valid.');
    ({ error } = await s.storage.from('media').remove([fileName]));
    check(error, '/admin/media', 'Gagal menghapus file media.');
    done('/admin/media', 'File media berhasil dihapus.');
  } else if (mode === 'user_create') {
    const email = str(f, 'email').toLowerCase();
    const password = str(f, 'password');
    const name = str(f, 'name');
    let phone = str(f, 'phone').replace(/\D/g, '');
    if (phone.startsWith('0')) phone = '62' + phone.slice(1);
    const role = str(f, 'role') === 'admin' ? 'admin' : 'customer';

    if (!email || !email.includes('@')) done('/admin/pengguna', 'Alamat email tidak valid.');
    if (password.length < 8) done('/admin/pengguna', 'Kata sandi minimal 8 karakter.');
    if (!name) done('/admin/pengguna', 'Nama lengkap pengguna wajib diisi.');

    const res = await s.rpc('admin_create_user', {
      p_email: email,
      p_password: password,
      p_name: name,
      p_phone: phone,
      p_role: role,
    });
    if (res.error) {
      const msg = String(res.error.message || '');
      if (msg.includes('admin_create_user') || msg.includes('schema cache')) {
        done(
          '/admin/pengguna',
          'Fitur tambah pengguna memerlukan migrasi 005_admin_user_management.sql dijalankan di Supabase SQL Editor.'
        );
      }
      done('/admin/pengguna', msg || 'Gagal menambahkan pengguna baru.');
    }
    done('/admin/pengguna', `Pengguna ${name} (${role === 'admin' ? 'Admin' : 'Pelanggan'}) berhasil ditambahkan.`);
  } else if (mode === 'user_update') {
    const name = str(f, 'name');
    let phone = str(f, 'phone').replace(/\D/g, '');
    if (phone.startsWith('0')) phone = '62' + phone.slice(1);
    const role = str(f, 'role') === 'admin' ? 'admin' : 'customer';
    const password = str(f, 'password');

    if (!id) done('/admin/pengguna', 'ID pengguna tidak ditemukan.');
    if (!name) done('/admin/pengguna', 'Nama lengkap wajib diisi.');
    if (password && password.length < 8) done('/admin/pengguna', 'Kata sandi baru minimal 8 karakter.');

    const res = await s.rpc('admin_update_user', {
      p_id: id,
      p_name: name,
      p_phone: phone,
      p_role: role,
      p_password: password,
    });
    if (res.error) {
      const msg = String(res.error.message || '');
      if (msg.includes('admin_update_user') || msg.includes('schema cache')) {
        done(
          '/admin/pengguna',
          'Jalankan migrasi 005_admin_user_management.sql di Supabase SQL Editor untuk mengaktifkan edit pengguna.'
        );
      }
      done('/admin/pengguna', msg || 'Gagal memperbarui data pengguna.');
    }
    done('/admin/pengguna', `Data pengguna ${name} berhasil diperbarui.`);
  } else if (mode === 'user_delete') {
    if (!id) done('/admin/pengguna', 'ID pengguna tidak ditemukan.');
    if (id === me.user.id) done('/admin/pengguna', 'Anda tidak dapat menghapus akun yang sedang digunakan.');

    const res = await s.rpc('admin_delete_user', { p_id: id });
    if (res.error) {
      const msg = String(res.error.message || '');
      if (msg.includes('admin_delete_user') || msg.includes('schema cache')) {
        done(
          '/admin/pengguna',
          'Jalankan migrasi 005_admin_user_management.sql di Supabase SQL Editor untuk mengaktifkan hapus pengguna.'
        );
      }
      done('/admin/pengguna', msg || 'Pengguna tidak dapat dihapus.');
    }
    done('/admin/pengguna', 'Akun pengguna berhasil dihapus secara permanen.');
  } else if (mode === 'offer') {
    ({ error } = await s.rpc('offer_booking', { p_id: id, p_total: n(f, 'total') }));
  } else if (mode === 'status') {
    ({ error } = await s.rpc('change_booking', { p_id: id, p_status: str(f, 'status') }));
  } else if (mode === 'request_status') {
    const allowed = [
      'Permintaan Baru',
      'Sedang Diproses',
      'Menunggu Konfirmasi',
      'Dikonfirmasi',
      'Selesai',
      'Dibatalkan',
    ];
    const nextStatus = str(f, 'status');
    if (!id || !allowed.includes(nextStatus)) done(back, 'Status permintaan tidak valid.');
    ({ error } = await s.from('booking_requests').update({ status: nextStatus }).eq('booking_id', id));
    check(error, back, 'Gagal memperbarui status permintaan.');
    done(back, `Status permintaan diperbarui menjadi "${nextStatus}".`);
  } else if (mode === 'verify') {
    ({ error } = await s.rpc('verify_payment', {
      p_id: id,
      p_accept: str(f, 'decision') === 'accept',
      p_note: str(f, 'note'),
    }));
  } else if (mode === 'block') {
    ({ error } = await s.rpc('block_fleet', {
      p_fleet: str(f, 'fleet'),
      p_start: date(f, 'start'),
      p_end: date(f, 'end'),
      p_kind: str(f, 'kind'),
      p_note: str(f, 'note'),
    }));
  } else if (mode === 'unblock') {
    ({ error } = await s.rpc('unblock_fleet', { p_id: id }));
  } else if (mode === 'assign') {
    ({ error } = await s.rpc('assign_crew', { p_id: id, p_crew: str(f, 'crew') }));
  } else if (mode === 'refund') {
    ({ error } = await s.rpc('record_refund', { p_id: id, p_amount: n(f, 'amount'), p_note: str(f, 'note') }));
  } else if (mode === 'inquiry') {
    ({ error } = await s.from('inquiries').update({ status: 'ditangani' }).eq('id', id));
  } else if (mode === 'save_invoice') {
    const raw = str(f, 'payload');
    if (!raw) done(back, 'Data invoice tidak ditemukan.');
    let parsed: InvoiceRecord;
    try {
      parsed = JSON.parse(raw) as InvoiceRecord;
    } catch {
      done(back, 'Format data invoice tidak valid.');
    }
    const res = await saveInvoiceRecord(parsed);
    if (!res.ok) done(back, res.error || 'Gagal menyimpan invoice.');

    // Sync custom DP % and calculated DP amount back to bookings table when applicable
    if (parsed.sourceType === 'booking' && parsed.sourceId) {
      const totals = calcInvoiceTotals(parsed);
      const dpPct = Math.max(0, Math.min(100, Math.round(Number(parsed.dpPercent) || 20)));
      const { error: dpErr } = await s
        .from('bookings')
        .update({ dp: totals.dpAmount, dp_percent: dpPct })
        .eq('id', parsed.sourceId);
      if (dpErr) {
        // Fallback if dp_percent column hasn't been added via migration 007 yet
        await s.from('bookings').update({ dp: totals.dpAmount }).eq('id', parsed.sourceId);
      }
    }
    revalidatePath('/', 'layout');
    return;
  } else if (mode === 'toggle_invoice_forwarded') {
    const code = str(f, 'code');
    const nextForwarded = str(f, 'forwarded') === '1';
    if (!code) done(back, 'Kode reservasi tidak ditemukan.');
    const loaded = await loadOrBuildInvoiceByCode(code);
    if (!loaded) done(back, 'Data reservasi untuk invoice tidak ditemukan.');
    const updated: InvoiceRecord = {
      ...loaded.invoice,
      forwardedToCustomer: nextForwarded,
      forwardedAt: nextForwarded ? new Date().toISOString() : null,
    };
    const res = await saveInvoiceRecord(updated);
    if (!res.ok) done(back, res.error || 'Gagal mengubah status invoice.');
    done(
      back,
      nextForwarded
        ? `Invoice ${updated.invoiceNumber} ditandai sudah diteruskan ke customer.`
        : `Status penerusan invoice ${updated.invoiceNumber} dibatalkan.`
    );
  } else if (mode === 'set_booking_dp') {
    const dpPct = Math.max(0, Math.min(100, Math.round(n(f, 'dp_percent'))));
    if (!id || !Number.isFinite(dpPct)) done(back, 'Persentase DP tidak valid (0–100%).');
    const { data: bRow } = await s.from('bookings').select('id, code, total').eq('id', id).maybeSingle();
    if (!bRow) done(back, 'Data reservasi tidak ditemukan.');
    const newDp = Math.round((Number(bRow.total || 0) * dpPct) / 100);
    let upd = await s.from('bookings').update({ dp: newDp, dp_percent: dpPct }).eq('id', id);
    if (upd.error) {
      upd = await s.from('bookings').update({ dp: newDp }).eq('id', id);
    }
    check(upd.error, back, 'Gagal memperbarui persentase DP.');

    // Sync existing invoice if present
    if (bRow.code) {
      const loaded = await loadOrBuildInvoiceByCode(String(bRow.code));
      if (loaded) {
        await saveInvoiceRecord({
          ...loaded.invoice,
          dpPercent: dpPct,
          paymentTerms: buildDefaultPaymentTerms(dpPct),
        });
      }
    }
    done(back, `Down Payment reservasi berhasil diatur ke ${dpPct}% (Rp ${new Intl.NumberFormat('id-ID').format(newDp)}).`);
  } else if (mode === 'media') {
    const url = await uploadMediaFile(s, f.get('file'), back);
    if (url) done(back, 'Media berhasil diunggah: ' + url);
  } else {
    done('/admin', 'Tindakan tidak dikenal.');
  }

  check(error, back);
  done(back, 'Perubahan berhasil disimpan ke database.');
}
