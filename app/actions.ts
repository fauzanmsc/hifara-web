'use server';
import { db, configured, requireUser, requireAdmin, site } from '../lib/db';
import { modules } from '../lib/modules';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { randomUUID } from 'node:crypto';
import {
  type InvoiceRecord,
  RENTAL_TYPES,
  attachRentalTypeToNotes,
  buildDefaultPaymentTerms,
  calcInvoiceTotals,
} from '../lib/invoice';
import { loadOrBuildInvoiceByCode, saveInvoiceRecord } from '../lib/invoice-store';
import {
  deleteCrmCustomer,
  deleteDriver,
  deleteDriverWage,
  deleteFuelExpense,
  getServiceDispatch,
  listCrmCustomers,
  listDriverWages,
  listFuelExpenses,
  saveCrmCustomer,
  saveDriver,
  saveDriverWage,
  saveFuelExpense,
  saveServiceDispatch,
} from '../lib/ops-store';
import {
  makeCustomerDedupKey,
  type CrmCustomerRecord,
  type CustomerCategory,
} from '../lib/customers-crm';
import {
  parsePromoRow,
  serializePromoBody,
} from '../lib/promos';
import {
  serviceStatusLabel,
  type DriverRecord,
  type DriverWageRecord,
  type FuelExpenseRecord,
  type ServiceDispatchRecord,
  type ServiceDispatchUnit,
  type ServiceMonitoringStatus,
} from '../lib/ops-types';

const str = (f: FormData, k: string) => String(f.get(k) || '').trim();
const n = (f: FormData, k: string) => Number(str(f, k));
const flag = (f: FormData, k: string) => f.get(k) === 'on';
const date = (f: FormData, k: string) => {
  const v = str(f, k);
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v) ? v + ':00+07:00' : null;
};
const safe = (v: string) =>
  /^\/(?!\/)[a-zA-Z0-9/_-]*(?:\?[^#\\]*)?$/.test(v) && !v.includes('\\') ? v : '/akun';

const PUBLIC_AFFECTING_PREFIXES = [
  '/admin/armada',
  '/admin/paket',
  '/admin/layanan-tambahan',
  '/admin/konten',
  '/admin/faq',
  '/admin/promo',
  '/admin/pengaturan',
  '/admin/media',
];

function revalidateScoped(path: string) {
  const clean = path.split('?')[0] || '/';
  if (
    clean === '/' ||
    PUBLIC_AFFECTING_PREFIXES.some((prefix) => clean.startsWith(prefix))
  ) {
    revalidatePath('/', 'layout');
    return;
  }
  revalidatePath(clean);
  if (clean.startsWith('/admin')) {
    revalidatePath('/admin');
    revalidatePath('/admin/reservasi');
    revalidatePath('/admin/pembayaran');
    revalidatePath('/admin/invoice');
    revalidatePath('/admin/driver');
    revalidatePath('/admin/log-driver');
    revalidatePath('/admin/upah-driver');
    revalidatePath('/admin/kelola-bbm');
    revalidatePath('/admin/rekap-transaksi');
    revalidatePath('/admin/laporan');
    revalidatePath('/admin/analisis-pemesanan');
  } else if (clean.startsWith('/akun')) {
    revalidatePath('/akun');
    revalidatePath('/akun/reservasi');
    revalidatePath('/akun/pembayaran');
  }
}

function done(path: string, msg: string): never {
  revalidateScoped(path);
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
  const mime = file.type === 'image/jpg' ? 'image/jpeg' : file.type;
  if (file.size > 3 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(mime)) {
    done(back, 'Gambar harus JPG, PNG, atau WebP maksimal 3 MB.');
  }
  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  const path = randomUUID() + '.' + ext;
  const buf = Buffer.from(await file.arrayBuffer());
  const { error: upErr } = await s.storage.from('media').upload(path, buf, { contentType: mime, upsert: false });
  if (upErr) done(back, `Gagal mengunggah gambar: ${upErr.message || 'kesalahan penyimpanan'}`);
  return s.storage.from('media').getPublicUrl(path).data.publicUrl;
}

async function uploadProofFile(
  s: Awaited<ReturnType<typeof db>>,
  userId: string,
  file: FormDataEntryValue | null,
  back: string
) {
  if (!(file instanceof File) || file.size === 0) return null;
  const nameLower = (file.name || '').toLowerCase();
  let mime = file.type === 'image/jpg' ? 'image/jpeg' : file.type;
  if (!mime) {
    if (nameLower.endsWith('.png')) mime = 'image/png';
    else if (nameLower.endsWith('.webp')) mime = 'image/webp';
    else if (nameLower.endsWith('.pdf')) mime = 'application/pdf';
    else if (nameLower.endsWith('.jpg') || nameLower.endsWith('.jpeg')) mime = 'image/jpeg';
  }
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
  if (!allowed.includes(mime)) {
    done(back, 'Format bukti transfer harus JPG, PNG, WebP, atau PDF.');
  }
  if (file.size > 3 * 1024 * 1024) {
    done(back, 'Ukuran file bukti transfer maksimal 3 MB. Kompres atau perkecil gambar terlebih dahulu.');
  }

  const ext =
    mime === 'application/pdf'
      ? 'pdf'
      : mime === 'image/png'
      ? 'png'
      : mime === 'image/webp'
      ? 'webp'
      : 'jpg';
  const buf = Buffer.from(await file.arrayBuffer());

  // 1. Untuk gambar (JPG/PNG/WebP), unggah ke bucket publik 'media'
  if (mime !== 'application/pdf') {
    const mediaPath = `proof-${randomUUID()}.${ext}`;
    const { error: mediaErr } = await s.storage
      .from('media')
      .upload(mediaPath, buf, { contentType: mime, upsert: false });
    if (!mediaErr) {
      return s.storage.from('media').getPublicUrl(mediaPath).data.publicUrl;
    }

    // Fallback ke bucket 'proofs' jika bucket 'media' menolak
    const proofPath = `${userId}/proof-${randomUUID()}.${ext}`;
    const { error: proofErr } = await s.storage
      .from('proofs')
      .upload(proofPath, buf, { contentType: mime, upsert: false });
    if (!proofErr) {
      const { data: signed } = await s.storage.from('proofs').createSignedUrl(proofPath, 60 * 60 * 24 * 365);
      if (signed?.signedUrl) return signed.signedUrl;
    }
    done(back, `Gagal mengunggah bukti transfer (${mediaErr.message || proofErr?.message || 'Storage error'}).`);
  }

  // 2. Untuk PDF, unggah ke bucket 'proofs' (mendukung application/pdf secara bawaan)
  const pdfPath = `${userId}/proof-${randomUUID()}.pdf`;
  const { error: pdfErr } = await s.storage
    .from('proofs')
    .upload(pdfPath, buf, { contentType: 'application/pdf', upsert: false });
  if (pdfErr) {
    done(back, `Gagal mengunggah bukti PDF (${pdfErr.message || 'Storage error'}).`);
  }
  const { data: signed } = await s.storage.from('proofs').createSignedUrl(pdfPath, 60 * 60 * 24 * 365);
  if (!signed?.signedUrl) {
    done(back, 'File PDF terunggah tetapi gagal membuat tautan pratinjau.');
  }
  return signed.signedUrl;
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

  const rawRentalType = str(f, 'rental_type');
  const rentalType = (RENTAL_TYPES as readonly string[]).includes(rawRentalType)
    ? rawRentalType
    : RENTAL_TYPES[0];
  const businessName = str(f, 'business_name').slice(0, 140);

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
      p_notes: attachRentalTypeToNotes(rentalType, gNotes, businessName),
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
    revalidateScoped('/admin/reservasi');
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
    p_notes: attachRentalTypeToNotes(rentalType, str(f, 'notes'), businessName),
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
    const buf = Buffer.from(await file.arrayBuffer());
    const { error: upload } = await s.storage.from('proofs').upload(path, buf, { contentType: file.type });
    check(upload, back, `Bukti transfer gagal diunggah${upload?.message ? ': ' + upload.message : '.'}`);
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
        const socialBases: Record<string, string> = {
          instagram_url: 'https://instagram.com/',
          tiktok_url: 'https://tiktok.com/@',
          facebook_url: 'https://facebook.com/',
          youtube_url: 'https://youtube.com/@',
        };
        if (!rawUrl) {
          data[field.name] = '';
        } else if (/^https?:\/\//i.test(rawUrl)) {
          data[field.name] = rawUrl;
        } else if (/^[a-z0-9.-]+\.[a-z]{2,}\//i.test(rawUrl)) {
          data[field.name] = 'https://' + rawUrl;
        } else {
          const cleanHandle = rawUrl.replace(/^@+/, '').replace(/\s+/g, '');
          data[field.name] = cleanHandle ? socialBases[field.name] + cleanHandle : '';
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
  } else if (mode === 'request_delete') {
    const code = str(f, 'code');
    if (!id) done(back, 'ID permintaan tidak ditemukan.');
    ({ error } = await s.from('booking_requests').delete().eq('booking_id', id));
    check(error, back, 'Gagal menghapus permintaan booking.');
    if (code) {
      await s.from('invoices').delete().eq('source_code', code);
      await s.from('content').delete().eq('slug', 'inv-' + code.toLowerCase().replace(/[^a-z0-9-_]/g, ''));
    }
    done(back, 'Data permintaan booking berhasil dihapus.');
  } else if (mode === 'booking_delete') {
    if (!id) done(back, 'ID reservasi tidak ditemukan.');
    const rpcRes = await s.rpc('admin_delete_booking', { p_id: id });
    if (rpcRes.error) {
      const msg = String(rpcRes.error.message || '');
      if (msg.includes('admin_delete_booking') || msg.includes('schema cache')) {
        done(
          back,
          'Jalankan migrasi 007_invoice_system.sql di Supabase SQL Editor untuk mengaktifkan hapus data reservasi terkonfirmasi.'
        );
      }
      done(back, msg || 'Gagal menghapus data reservasi.');
    }
    done('/admin/reservasi', 'Data reservasi berhasil dihapus secara permanen.');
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
    revalidateScoped(back);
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
  } else if (mode === 'record_invoice_payment') {
    const code = str(f, 'code');
    if (!code) done(back, 'Kode transaksi tidak ditemukan.');
    const loaded = await loadOrBuildInvoiceByCode(code);
    if (!loaded) done(back, 'Data transaksi/invoice tidak ditemukan.');

    const dpPaid = Math.max(0, Math.round(n(f, 'dp_paid') || 0));
    const settlementPaid = Math.max(0, Math.round(n(f, 'settlement_paid') || 0));
    const totalPaid = dpPaid + settlementPaid;
    const paymentNote = str(f, 'payment_note').slice(0, 500);

    const uploadedDp = await uploadProofFile(s, me.user.id, f.get('dp_proof_file'), back);
    const uploadedSettle = await uploadProofFile(s, me.user.id, f.get('settlement_proof_file'), back);
    const dpProofUrl = uploadedDp || str(f, 'existing_dp_proof') || loaded.invoice.dpProofUrl || '';
    const settlementProofUrl =
      uploadedSettle || str(f, 'existing_settlement_proof') || loaded.invoice.settlementProofUrl || '';

    if (dpPaid > 0 && !dpProofUrl) {
      done(back, 'Bukti pembayaran DP wajib diunggah (JPG, PNG, WebP, atau PDF).');
    }
    if (settlementPaid > 0 && !settlementProofUrl) {
      done(back, 'Bukti pembayaran pelunasan wajib diunggah (JPG, PNG, WebP, atau PDF).');
    }

    const updated: InvoiceRecord = {
      ...loaded.invoice,
      dpPaid,
      settlementPaid,
      paidAmount: totalPaid,
      dpProofUrl,
      settlementProofUrl,
      paymentNote,
      paymentUpdatedAt: new Date().toISOString(),
    };

    const totals = calcInvoiceTotals(updated);
    const res = await saveInvoiceRecord(updated);
    if (!res.ok) done(back, res.error || 'Gagal menyimpan data pembayaran.');

    // Sinkronisasi status otomatis ke booking_requests saat DP masuk atau Lunas
    if (loaded.requestRow && totalPaid > 0) {
      const nextReqStatus = totals.paymentStatus === 'LUNAS' ? 'Dikonfirmasi' : 'Dikonfirmasi';
      await s
        .from('booking_requests')
        .update({ status: nextReqStatus })
        .eq('booking_id', loaded.requestRow.booking_id);
    }

    const statusMsg =
      totals.paymentStatus === 'LUNAS'
        ? 'LUNAS'
        : totals.paymentStatus === 'DP DITERIMA'
        ? 'DP Diterima (terhitung sebagai pemasukan)'
        : 'Menunggu Pembayaran';

    done(
      back,
      `Pembayaran ${updated.invoiceNumber} disimpan · Total Masuk Rp ${new Intl.NumberFormat('id-ID').format(
        totalPaid
      )} · Status: ${statusMsg}.`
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
  } else if (mode === 'save_driver') {
    const fullName = str(f, 'full_name');
    if (fullName.length < 2) done(back, 'Nama lengkap driver wajib diisi.');
    const driverId = str(f, 'driver_id') || randomUUID();
    const photoUploaded = await uploadMediaFile(s, f.get('photo_file'), back);
    const ktpUploaded = await uploadProofFile(s, me.user.id, f.get('ktp_file'), back);
    const simUploaded = await uploadProofFile(s, me.user.id, f.get('sim_file'), back);

    const record: DriverRecord = {
      id: driverId,
      fullName,
      phone: str(f, 'phone'),
      address: str(f, 'address'),
      photoUrl: photoUploaded || str(f, 'existing_photo_url'),
      ktpUrl: ktpUploaded || str(f, 'existing_ktp_url'),
      simUrl: simUploaded || str(f, 'existing_sim_url'),
      simExpiresAt: str(f, 'sim_expires_at'),
      notes: str(f, 'notes'),
      createdAt: str(f, 'created_at') || new Date().toISOString(),
    };
    const res = await saveDriver(record);
    if (!res.ok) done(back, res.error || 'Gagal menyimpan data driver.');
    done(back, `Data driver ${record.fullName} berhasil disimpan.`);
  } else if (mode === 'delete_driver') {
    const driverId = str(f, 'driver_id');
    if (!driverId) done(back, 'ID driver tidak ditemukan.');
    await deleteDriver(driverId);
    done(back, 'Data driver berhasil dihapus.');
  } else if (mode === 'save_driver_wage') {
    const driverName = str(f, 'driver_name');
    const vehicleName = str(f, 'vehicle_name');
    if (!driverName || !vehicleName) {
      done(back, 'Nama driver dan unit kendaraan wajib diisi.');
    }
    const wageId = str(f, 'wage_id') || randomUUID();
    const startDate =
      str(f, 'start_date') ||
      new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
    const endDate = str(f, 'end_date') || startDate;
    const days = Math.max(1, Math.round(n(f, 'days') || 1));
    const ratePerDay = Math.max(0, Math.round(n(f, 'rate_per_day') || 0));
    const totalInput = Math.max(0, Math.round(n(f, 'total_amount') || 0));
    const totalAmount = totalInput > 0 ? totalInput : days * ratePerDay;
    const paymentStatus =
      str(f, 'payment_status') === 'sudah_dibayar' ? 'sudah_dibayar' : 'belum_dibayar';
    const proofUploaded = await uploadProofFile(s, me.user.id, f.get('proof_file'), back);
    const proofUrl = proofUploaded || str(f, 'existing_proof_url');

    const record: DriverWageRecord = {
      id: wageId,
      driverId: str(f, 'driver_id') || driverName,
      driverName,
      vehicleName,
      bookingCode: str(f, 'booking_code'),
      startDate,
      endDate,
      days,
      ratePerDay,
      totalAmount,
      paymentStatus,
      paidAt:
        paymentStatus === 'sudah_dibayar'
          ? str(f, 'existing_paid_at') || new Date().toISOString()
          : null,
      proofUrl,
      notes: str(f, 'notes'),
      createdAt: str(f, 'created_at') || new Date().toISOString(),
    };
    const res = await saveDriverWage(record);
    if (!res.ok) done(back, res.error || 'Gagal menyimpan data upah driver.');
    done(
      back,
      `Upah driver ${record.driverName} (${record.days} hari · Rp ${new Intl.NumberFormat('id-ID').format(
        record.totalAmount
      )}) berhasil disimpan.`
    );
  } else if (mode === 'delete_driver_wage') {
    const wageId = str(f, 'wage_id');
    if (!wageId) done(back, 'ID data upah tidak ditemukan.');
    await deleteDriverWage(wageId);
    done(back, 'Data upah driver berhasil dihapus.');
  } else if (mode === 'create_fuel_expense') {
    const driverName = str(f, 'driver_name');
    const vehicleName = str(f, 'vehicle_name');
    const amount = Math.max(0, Math.round(n(f, 'amount') || 0));
    if (!driverName || !vehicleName || amount <= 0) {
      done(back, 'Driver, unit kendaraan, dan nominal uang BBM wajib diisi.');
    }
    const fuelId = str(f, 'fuel_id') || randomUUID();
    const receiptUploaded = await uploadProofFile(s, me.user.id, f.get('receipt_file'), back);
    const receiptUrl = receiptUploaded || str(f, 'existing_receipt_url');
    const isCompleted = Boolean(receiptUrl);

    const record: FuelExpenseRecord = {
      id: fuelId,
      date:
        str(f, 'expense_date') ||
        new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }),
      driverId: str(f, 'driver_id') || driverName,
      driverName,
      vehicleName,
      bookingCode: str(f, 'booking_code'),
      amount,
      paymentStatus: 'terbayar',
      completionStatus: isCompleted ? 'selesai' : 'belum_selesai',
      receiptUrl,
      receiptUploadedAt: isCompleted ? new Date().toISOString() : null,
      notes: str(f, 'notes'),
      createdAt: str(f, 'created_at') || new Date().toISOString(),
    };
    const res = await saveFuelExpense(record);
    if (!res.ok) done(back, res.error || 'Gagal mencatat pengeluaran BBM.');
    done(
      back,
      isCompleted
        ? `Pengeluaran BBM Rp ${new Intl.NumberFormat('id-ID').format(amount)} (${driverName}) tercatat & status Selesai.`
        : `Pengeluaran BBM Rp ${new Intl.NumberFormat('id-ID').format(amount)} (${driverName}) tercatat sebagai Terbayar (Belum Selesai — menunggu nota BBM).`
    );
  } else if (mode === 'upload_fuel_receipt') {
    const fuelId = str(f, 'fuel_id');
    if (!fuelId) done(back, 'Data pengeluaran BBM tidak ditemukan.');
    const existingList = await listFuelExpenses();
    const target = existingList.find((x) => x.id === fuelId);
    if (!target) done(back, 'Data pengeluaran BBM tidak ditemukan.');

    const receiptUploaded = await uploadProofFile(s, me.user.id, f.get('receipt_file'), back);
    if (!receiptUploaded) {
      done(back, 'File bukti nota BBM wajib diunggah (JPG, PNG, WebP, atau PDF).');
    }
    const extraNote = str(f, 'notes');
    const updated: FuelExpenseRecord = {
      ...target,
      receiptUrl: receiptUploaded,
      completionStatus: 'selesai',
      receiptUploadedAt: new Date().toISOString(),
      notes: extraNote || target.notes,
    };
    const res = await saveFuelExpense(updated);
    if (!res.ok) done(back, res.error || 'Gagal menyimpan nota BBM.');
    done(back, `Nota BBM untuk ${target.driverName} (${target.vehicleName}) berhasil diunggah · Status kini SELESAI.`);
  } else if (mode === 'delete_fuel_expense') {
    const fuelId = str(f, 'fuel_id');
    if (!fuelId) done(back, 'ID pengeluaran BBM tidak ditemukan.');
    await deleteFuelExpense(fuelId);
    done(back, 'Data pengeluaran BBM berhasil dihapus.');
  } else if (mode === 'save_service_dispatch') {
    const code = str(f, 'code');
    if (!code) done(back, 'Kode pesanan tidak ditemukan.');
    const existing = await getServiceDispatch(code);
    let parsedUnits: ServiceDispatchUnit[] = [];
    try {
      const raw = JSON.parse(str(f, 'units_json') || '[]');
      if (Array.isArray(raw)) {
        parsedUnits = raw
          .map((u: Record<string, unknown>, idx: number) => ({
            id: String(u?.id || `u-${idx + 1}`),
            vehicleName: String(u?.vehicleName || '').trim(),
            plateNumber: String(u?.plateNumber || '').trim().toUpperCase(),
            driverId: String(u?.driverId || '').trim(),
            driverName: String(u?.driverName || '').trim(),
            driverPhone: String(u?.driverPhone || '').trim(),
            ratePerDay: Math.max(0, Number(u?.ratePerDay || 250000) || 0),
          }))
          .filter((u) => Boolean(u.vehicleName || u.driverName));
      }
    } catch {
      parsedUnits = existing?.units || [];
    }

    const rawStatus = str(f, 'status') as ServiceMonitoringStatus;
    const validStatuses: ServiceMonitoringStatus[] = [
      'menunggu_penugasan',
      'siap_jalan',
      'penjemputan',
      'berlangsung',
      'selesai',
      'dibatalkan',
    ];
    let nextStatus: ServiceMonitoringStatus = validStatuses.includes(rawStatus)
      ? rawStatus
      : existing?.status || 'menunggu_penugasan';
    const hasAssignedDriver = parsedUnits.some((u) => Boolean(u.driverName));
    if (nextStatus === 'menunggu_penugasan' && hasAssignedDriver) {
      nextStatus = 'siap_jalan';
    }

    const nowIso = new Date().toISOString();
    const record: ServiceDispatchRecord = {
      code,
      status: nextStatus,
      units: parsedUnits,
      pickupTime: str(f, 'pickup_time'),
      notes: str(f, 'notes'),
      startedAt:
        nextStatus === 'berlangsung' ? existing?.startedAt || nowIso : existing?.startedAt || null,
      completedAt:
        nextStatus === 'selesai' ? existing?.completedAt || nowIso : existing?.completedAt || null,
      createdAt: existing?.createdAt || nowIso,
      updatedAt: nowIso,
    };
    const res = await saveServiceDispatch(record);
    if (!res.ok) done(back, res.error || 'Gagal menyimpan penugasan layanan.');

    // Sync status ke tabel bookings & booking_requests agar selalu sinkron lintas halaman
    if (nextStatus === 'berlangsung' || nextStatus === 'selesai' || nextStatus === 'dibatalkan') {
      await s.from('bookings').update({ status: nextStatus }).eq('code', code);
    }
    const reqSyncStatus =
      nextStatus === 'selesai'
        ? 'Selesai'
        : nextStatus === 'dibatalkan'
        ? 'Dibatalkan'
        : nextStatus !== 'menunggu_penugasan'
        ? 'Dikonfirmasi'
        : null;
    if (reqSyncStatus) {
      await s.from('booking_requests').update({ status: reqSyncStatus }).eq('code', code);
    }
    done(
      back,
      `Penugasan ${code} disimpan (${parsedUnits.length} unit · Status: ${serviceStatusLabel(nextStatus)}).`
    );
  } else if (mode === 'update_service_status') {
    const code = str(f, 'code');
    const nextStatus = str(f, 'status') as ServiceMonitoringStatus;
    const validStatuses: ServiceMonitoringStatus[] = [
      'menunggu_penugasan',
      'siap_jalan',
      'penjemputan',
      'berlangsung',
      'selesai',
      'dibatalkan',
    ];
    if (!code || !validStatuses.includes(nextStatus)) {
      done(back, 'Status monitoring layanan tidak valid.');
    }
    const existing = await getServiceDispatch(code);
    const nowIso = new Date().toISOString();
    const record: ServiceDispatchRecord = {
      code,
      status: nextStatus,
      units: existing?.units || [],
      pickupTime: existing?.pickupTime || '',
      notes: existing?.notes || '',
      startedAt:
        nextStatus === 'berlangsung' ? existing?.startedAt || nowIso : existing?.startedAt || null,
      completedAt:
        nextStatus === 'selesai' ? existing?.completedAt || nowIso : existing?.completedAt || null,
      createdAt: existing?.createdAt || nowIso,
      updatedAt: nowIso,
    };
    const res = await saveServiceDispatch(record);
    if (!res.ok) done(back, res.error || 'Gagal memperbarui status layanan.');

    if (nextStatus === 'berlangsung' || nextStatus === 'selesai' || nextStatus === 'dibatalkan') {
      await s.from('bookings').update({ status: nextStatus }).eq('code', code);
    }
    const reqSyncStatus =
      nextStatus === 'selesai'
        ? 'Selesai'
        : nextStatus === 'dibatalkan'
        ? 'Dibatalkan'
        : nextStatus !== 'menunggu_penugasan'
        ? 'Dikonfirmasi'
        : null;
    if (reqSyncStatus) {
      await s.from('booking_requests').update({ status: reqSyncStatus }).eq('code', code);
    }
    done(back, `Status layanan ${code} diperbarui menjadi ${serviceStatusLabel(nextStatus)}.`);
  } else if (mode === 'generate_dispatch_wages') {
    const code = str(f, 'code');
    if (!code) done(back, 'Kode pesanan tidak ditemukan.');
    const dispatch = await getServiceDispatch(code);
    if (!dispatch || dispatch.units.length === 0) {
      done(back, 'Belum ada unit & driver yang ditugaskan pada pesanan ini.');
    }
    const todayYmd = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
    const startDate = str(f, 'start_date') || todayYmd;
    const endDate = str(f, 'end_date') || startDate;
    const days = Math.max(1, Math.round(n(f, 'days') || 1));
    const existingWages = await listDriverWages();

    let createdCount = 0;
    for (const u of dispatch.units) {
      if (!u.driverName.trim()) continue;
      const already = existingWages.some(
        (w) =>
          w.bookingCode.toLowerCase() === code.toLowerCase() &&
          w.driverName.toLowerCase() === u.driverName.toLowerCase()
      );
      if (already) continue;
      const rate = Math.max(0, Math.round(u.ratePerDay || 250000));
      const wageRecord: DriverWageRecord = {
        id: randomUUID(),
        driverId: u.driverId || u.driverName,
        driverName: u.driverName,
        vehicleName: u.plateNumber ? `${u.vehicleName} (${u.plateNumber})` : u.vehicleName || 'Armada HIFARA',
        bookingCode: code,
        startDate,
        endDate,
        days,
        ratePerDay: rate,
        totalAmount: rate * days,
        paymentStatus: 'belum_dibayar',
        paidAt: null,
        proofUrl: '',
        notes: `Otomatis dari Monitoring Layanan ${code}`,
        createdAt: new Date().toISOString(),
      };
      await saveDriverWage(wageRecord);
      createdCount += 1;
    }

    if (createdCount === 0) {
      done(back, `Seluruh slip upah driver untuk ${code} sudah tercatat di menu Upah Driver.`);
    }
    done(
      back,
      `${createdCount} slip upah driver untuk ${code} berhasil dibuat di menu Upah Driver & Log Aktivitas.`
    );
  } else if (mode === 'save_crm_customer') {
    const fullName = str(f, 'full_name');
    const phone = str(f, 'phone');
    if (!fullName) done(back, 'Nama pelanggan / mitra wajib diisi.');
    const rawCat = str(f, 'category');
    const category: CustomerCategory =
      rawCat === 'Perusahaan' || rawCat === 'Mitra R2R' ? rawCat : 'Pribadi';

    const existingList = await listCrmCustomers();
    const incomingKey = makeCustomerDedupKey(fullName, phone, str(f, 'email'));
    const requestedId = str(f, 'customer_id');
    const matchedByDedup = existingList.find(
      (c) =>
        (requestedId && c.id === requestedId) ||
        (incomingKey && makeCustomerDedupKey(c.fullName, c.phone, c.email) === incomingKey)
    );

    const record: CrmCustomerRecord = {
      id: requestedId || matchedByDedup?.id || randomUUID(),
      fullName,
      companyName: str(f, 'company_name'),
      category,
      phone,
      address: str(f, 'address'),
      email: str(f, 'email'),
      notes: str(f, 'notes'),
      createdAt: matchedByDedup?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const res = await saveCrmCustomer(record);
    if (!res.ok) done(back, res.error || 'Gagal menyimpan data pelanggan.');
    done(
      back,
      matchedByDedup && !requestedId
        ? `Data pelanggan ${fullName} digabungkan & diperbarui ke database pelanggan yang sudah ada.`
        : `Data pelanggan ${fullName} (${category}) berhasil disimpan.`
    );
  } else if (mode === 'delete_crm_customer') {
    const customerId = str(f, 'customer_id');
    if (!customerId) done(back, 'ID data pelanggan tidak ditemukan.');
    await deleteCrmCustomer(customerId);
    done(back, 'Data pelanggan manual berhasil dihapus dari CRM.');
  } else if (mode === 'save_faq') {
    const question = str(f, 'question');
    const answer = str(f, 'answer');
    const category = str(f, 'category') || 'Umum';
    const published = f.get('published') === 'on' || str(f, 'published') === 'true';
    if (!question || !answer) {
      done(back, 'Pertanyaan dan jawaban FAQ wajib diisi.');
    }
    const title = `${category} | ${question}`;
    const faqId = str(f, 'faq_id');
    if (faqId) {
      ({ error } = await s
        .from('content')
        .update({ title, body: answer, published })
        .eq('id', faqId));
    } else {
      const slug = `faq-${randomUUID().slice(0, 8)}`;
      ({ error } = await s.from('content').insert({
        slug,
        title,
        body: answer,
        published,
      }));
    }
    check(error, back);
    revalidatePath('/faq');
    revalidatePath('/');
    done(back, faqId ? 'FAQ berhasil diperbarui.' : 'FAQ baru berhasil ditambahkan ke website.');
  } else if (mode === 'toggle_faq_publish') {
    const faqId = str(f, 'faq_id');
    const nextPub = str(f, 'next_published') === 'true';
    if (!faqId) done(back, 'ID FAQ tidak ditemukan.');
    ({ error } = await s.from('content').update({ published: nextPub }).eq('id', faqId));
    check(error, back);
    revalidatePath('/faq');
    revalidatePath('/');
    done(back, nextPub ? 'FAQ dipublikasikan di website.' : 'FAQ disembunyikan (Draf).');
  } else if (mode === 'delete_faq') {
    const faqId = str(f, 'faq_id');
    if (!faqId) done(back, 'ID FAQ tidak ditemukan.');
    ({ error } = await s.from('content').delete().eq('id', faqId));
    check(error, back);
    revalidatePath('/faq');
    revalidatePath('/');
    done(back, 'FAQ berhasil dihapus.');
  } else if (mode === 'save_promo') {
    const title = str(f, 'title');
    if (!title) done(back, 'Judul promo wajib diisi.');
    const badge = str(f, 'badge') || 'PROMO SPESIAL';
    const discountLabel = str(f, 'discount_label') || 'Penawaran Terbatas';
    const promoCode = str(f, 'promo_code').toUpperCase();
    const validUntil = str(f, 'valid_until');
    const subtitle = str(f, 'subtitle');
    const description = str(f, 'description');
    const ctaLabel = str(f, 'cta_label') || 'Klaim Promo via WA';
    const waMessage =
      str(f, 'wa_message') ||
      `Halo Admin HIFARA, saya ingin menanyakan promo *${title}*. Mohon informasinya.`;
    const terms = str(f, 'terms')
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);
    const active = str(f, 'active') !== 'false';
    const showInHero = str(f, 'show_in_hero') === 'true';

    let imageUrl = str(f, 'existing_image_url') || '/images/promo/promo-vip-campaign.jpg';
    const bannerFile = f.get('banner_file');
    if (bannerFile instanceof File && bannerFile.size > 0) {
      const uploaded = await uploadMediaFile(s, bannerFile, back);
      if (uploaded) imageUrl = uploaded;
    }

    const promoId = str(f, 'promo_id');
    const existingSlug = str(f, 'promo_slug');
    const body = serializePromoBody({
      badge,
      discountLabel,
      subtitle,
      description,
      promoCode,
      validUntil,
      ctaLabel,
      waMessage,
      terms,
      showInHero,
      sortOrder: showInHero ? 1 : 10,
    });

    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(promoId);
    if (isUuid) {
      ({ error } = await s
        .from('content')
        .update({ title, image_url: imageUrl, body, published: active })
        .eq('id', promoId));
    } else if (existingSlug && existingSlug.startsWith('promo-')) {
      ({ error } = await s
        .from('content')
        .upsert(
          { slug: existingSlug, title, image_url: imageUrl, body, published: active },
          { onConflict: 'slug' }
        ));
    } else {
      const slugBase = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 32);
      const slug = `promo-${slugBase || 'campaign'}-${randomUUID().slice(0, 6)}`;
      ({ error } = await s.from('content').insert({
        slug,
        title,
        image_url: imageUrl,
        body,
        published: active,
      }));
    }
    check(error, back);
    revalidatePath('/');
    revalidatePath('/promo');
    done(back, promoId ? 'Campaign promo berhasil diperbarui.' : 'Campaign promo baru berhasil ditambahkan.');
  } else if (mode === 'toggle_promo_hero') {
    const promoId = str(f, 'promo_id');
    const promoSlug = str(f, 'promo_slug');
    const nextHero = str(f, 'next_hero') === 'true';
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(promoId);
    const { data: row } = isUuid
      ? await s.from('content').select('*').eq('id', promoId).maybeSingle()
      : await s.from('content').select('*').eq('slug', promoSlug).maybeSingle();
    if (!row) done(back, 'Data promo tidak ditemukan.');
    const parsed = parsePromoRow(row);
    const body = serializePromoBody({
      ...parsed,
      showInHero: nextHero,
    });
    const nextPublished = nextHero ? true : parsed.active;
    ({ error } = await s
      .from('content')
      .update({ body, published: nextPublished })
      .eq('id', row.id));
    check(error, back);
    revalidatePath('/');
    revalidatePath('/promo');
    done(
      back,
      nextHero
        ? `Promo "${parsed.title}" dipasang sebagai Banner Utama Hero Beranda.`
        : `Promo "${parsed.title}" dicopot dari Hero Utama (tetap tersedia di /promo).`
    );
  } else if (mode === 'toggle_promo_active') {
    const promoId = str(f, 'promo_id');
    const promoSlug = str(f, 'promo_slug');
    const nextActive = str(f, 'next_active') === 'true';
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(promoId);
    ({ error } = isUuid
      ? await s.from('content').update({ published: nextActive }).eq('id', promoId)
      : await s.from('content').update({ published: nextActive }).eq('slug', promoSlug));
    check(error, back);
    revalidatePath('/');
    revalidatePath('/promo');
    done(back, nextActive ? 'Promo diaktifkan dan tampil di /promo.' : 'Promo dinonaktifkan (Draf).');
  } else if (mode === 'delete_promo') {
    const promoId = str(f, 'promo_id');
    const promoSlug = str(f, 'promo_slug');
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(promoId);
    ({ error } = isUuid
      ? await s.from('content').delete().eq('id', promoId)
      : await s.from('content').delete().eq('slug', promoSlug));
    check(error, back);
    revalidatePath('/');
    revalidatePath('/promo');
    done(back, 'Campaign promo berhasil dihapus.');
  } else if (mode === 'media') {
    const url = await uploadMediaFile(s, f.get('file'), back);
    if (url) done(back, 'Media berhasil diunggah: ' + url);
  } else {
    done('/admin', 'Tindakan tidak dikenal.');
  }

  check(error, back);
  done(back, 'Perubahan berhasil disimpan ke database.');
}
