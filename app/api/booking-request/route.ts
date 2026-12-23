import { NextResponse } from 'next/server';
import { configured, db } from '../../../lib/db';
import { checkRateLimit, getClientIp } from '../../../lib/rate-limit';
import {
  getTodayJakartaYmd,
  isValidIndonesianWa,
  isValidOptionalEmail,
} from '../../../lib/whatsapp';
import { RENTAL_TYPES, attachRentalTypeToNotes, isBusinessRentalType } from '../../../lib/invoice';

type Body = {
  vehicleId?: string;
  vehicleSlug?: string;
  vehicleName?: string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  rentalType?: string;
  businessName?: string;
  pickupLocation?: string;
  destination?: string;
  startDate?: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  additionalServices?: string[];
  customerNotes?: string;
  website?: string;
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`booking-request:${ip}`, {
    limit: 12,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Terlalu banyak permintaan dalam waktu singkat. Silakan coba lagi beberapa menit lagi.',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rl.retryAfterSeconds) },
      }
    );
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Format data permintaan tidak valid.' },
      { status: 400 }
    );
  }

  // Silent honeypot trap for automated spam bots
  if (String(body.website || '').trim()) {
    return NextResponse.json({ ok: true, saved: false, mode: 'whatsapp_only' });
  }

  const customerName = String(body.customerName || '').trim();
  const customerPhone = String(body.customerPhone || '').trim();
  const customerEmail = String(body.customerEmail || '').trim();
  const rawRentalType = String(body.rentalType || '').trim();
  const rentalType = (RENTAL_TYPES as readonly string[]).includes(rawRentalType)
    ? rawRentalType
    : RENTAL_TYPES[0];
  const businessName = isBusinessRentalType(rentalType)
    ? String(body.businessName || '').trim().slice(0, 140)
    : '';
  const vehicleName = String(body.vehicleName || '').trim();
  const vehicleSlug = String(body.vehicleSlug || '').trim();
  const vehicleId = UUID_RE.test(String(body.vehicleId || '')) ? String(body.vehicleId) : null;
  const pickupLocation = String(body.pickupLocation || '').trim();
  const destination = String(body.destination || '').trim();
  const startDate = String(body.startDate || '').trim();
  const endDate = String(body.endDate || '').trim();
  const startTime = String(body.startTime || '').trim();
  const endTime = String(body.endTime || '').trim();
  const customerNotes = attachRentalTypeToNotes(
    rentalType,
    String(body.customerNotes || '').trim(),
    businessName
  ).slice(0, 2000);
  const additionalServices = Array.isArray(body.additionalServices)
    ? body.additionalServices.map((x) => String(x || '').trim()).filter(Boolean).slice(0, 20)
    : [];

  if (customerName.length < 2) {
    return NextResponse.json({ ok: false, error: 'Nama lengkap wajib diisi.' }, { status: 400 });
  }
  if (isBusinessRentalType(rentalType) && businessName.length < 2) {
    return NextResponse.json(
      { ok: false, error: 'Nama Bisnis / Perusahaan wajib diisi untuk penyewaan R2R atau Company.' },
      { status: 400 }
    );
  }
  if (!isValidIndonesianWa(customerPhone)) {
    return NextResponse.json(
      { ok: false, error: 'Format nomor WhatsApp tidak valid (gunakan 08xxx, 628xxx, atau +628xxx).' },
      { status: 400 }
    );
  }
  if (!isValidOptionalEmail(customerEmail)) {
    return NextResponse.json({ ok: false, error: 'Format alamat email tidak valid.' }, { status: 400 });
  }
  if (!vehicleName) {
    return NextResponse.json({ ok: false, error: 'Unit kendaraan tidak ditemukan.' }, { status: 400 });
  }
  if (!pickupLocation || !destination) {
    return NextResponse.json(
      { ok: false, error: 'Lokasi penjemputan dan tujuan perjalanan wajib diisi.' },
      { status: 400 }
    );
  }
  const today = getTodayJakartaYmd();
  if (!DATE_RE.test(startDate) || !DATE_RE.test(endDate)) {
    return NextResponse.json(
      { ok: false, error: 'Tanggal mulai dan tanggal selesai wajib dipilih.' },
      { status: 400 }
    );
  }
  if (startDate < today) {
    return NextResponse.json(
      { ok: false, error: 'Tanggal mulai paling awal adalah hari ini.' },
      { status: 400 }
    );
  }
  if (endDate < startDate) {
    return NextResponse.json(
      { ok: false, error: 'Tanggal selesai harus sama dengan atau setelah tanggal mulai.' },
      { status: 400 }
    );
  }
  if (!TIME_RE.test(startTime) || !TIME_RE.test(endTime)) {
    return NextResponse.json(
      { ok: false, error: 'Jam mulai dan jam selesai wajib dipilih.' },
      { status: 400 }
    );
  }
  const startDt = new Date(`${startDate}T${startTime}:00+07:00`);
  const endDt = new Date(`${endDate}T${endTime}:00+07:00`);
  if (Number.isNaN(startDt.getTime()) || Number.isNaN(endDt.getTime()) || endDt <= startDt) {
    return NextResponse.json(
      { ok: false, error: 'Gabungan tanggal dan jam selesai harus setelah waktu mulai.' },
      { status: 400 }
    );
  }

  // If Supabase is not configured, gracefully use WhatsApp-only mode
  if (!configured()) {
    return NextResponse.json({ ok: true, saved: false, mode: 'whatsapp_only' });
  }

  try {
    const s = await db();
    const { data, error } = await s.rpc('submit_booking_request', {
      p_vehicle_id: vehicleId,
      p_vehicle_slug: vehicleSlug,
      p_vehicle_name: vehicleName,
      p_customer_name: customerName,
      p_customer_phone: customerPhone,
      p_customer_email: customerEmail,
      p_pickup_location: pickupLocation,
      p_destination: destination,
      p_start_date: startDate,
      p_end_date: endDate,
      p_start_time: startTime,
      p_end_time: endTime,
      p_additional_services: additionalServices,
      p_customer_notes: customerNotes,
    });

    if (error) {
      const msg = String(error.message || '');
      // If migration 006 has not been applied yet, fall back cleanly to WhatsApp-only confirmation flow
      if (
        msg.includes('submit_booking_request') ||
        msg.includes('schema cache') ||
        msg.includes('does not exist')
      ) {
        return NextResponse.json({ ok: true, saved: false, mode: 'whatsapp_only' });
      }
      return NextResponse.json(
        { ok: false, error: msg || 'Gagal menyimpan permintaan. Silakan coba kembali.' },
        { status: 500 }
      );
    }

    const row = (data || {}) as Record<string, unknown>;
    return NextResponse.json({
      ok: true,
      saved: true,
      bookingId: String(row.booking_id || ''),
      code: String(row.code || ''),
      status: String(row.status || 'Permintaan Baru'),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Terjadi gangguan koneksi saat menyimpan permintaan. Silakan coba kembali.' },
      { status: 500 }
    );
  }
}
