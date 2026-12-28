'use client';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import VehicleGallery from './VehicleGallery';
import LocationAutocomplete from './LocationAutocomplete';
import LuxuryDatePicker from './LuxuryDatePicker';
import type { CatalogVehicle } from './FleetCatalog';
import {
  buildPriceInquiryUrl,
  buildUnitBookingUrl,
  DEFAULT_TIMEZONE_LABEL,
  formatDateIndo,
  getTodayJakartaYmd,
  isValidIndonesianWa,
  isValidOptionalEmail,
} from '../../lib/whatsapp';
import { RENTAL_TYPES, type RentalType, isBusinessRentalType } from '../../lib/invoice';

export type PublicAddonOption = {
  id: string;
  name: string;
  category: string;
  description: string;
};

type FieldKey =
  | 'customerName'
  | 'businessName'
  | 'customerPhone'
  | 'customerEmail'
  | 'startDate'
  | 'endDate'
  | 'startTime'
  | 'endTime'
  | 'pickup'
  | 'destination';

type FormErrors = Partial<Record<FieldKey, string>>;

function WaIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.48h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.4Zm-8.46 18.33h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.85-9.94 9.85Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function AddonIcon({ name }: { name: string }) {
  const hay = name.toLowerCase();
  if (hay.includes('drone') || hay.includes('aerial')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 12h.01" />
        <circle cx="5" cy="5" r="3" />
        <circle cx="19" cy="5" r="3" />
        <circle cx="5" cy="19" r="3" />
        <circle cx="19" cy="19" r="3" />
        <path d="m7.5 7.5 9 9M16.5 7.5l-9 9" />
      </svg>
    );
  }
  if (hay.includes('video') || hay.includes('reel') || hay.includes('sinematik')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    );
  }
  if (hay.includes('dekor') || hay.includes('bunga') || hay.includes('wedding')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2 9 9H2l5.5 4.5L5.5 21 12 16.5 18.5 21l-2-7.5L22 9h-7z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function toMinutes(hhmm: string): number {
  const m = hhmm.match(/^(\d{2}):(\d{2})$/);
  if (!m) return -1;
  return Number(m[1]) * 60 + Number(m[2]);
}

export default function UnitBookingClient({
  vehicle,
  allVehicles = [],
  addons,
  waPhone,
  prefillUser,
}: {
  vehicle: CatalogVehicle;
  allVehicles?: CatalogVehicle[];
  addons: PublicAddonOption[];
  waPhone: string;
  prefillUser?: { name?: string; phone?: string; email?: string };
}) {
  const today = getTodayJakartaYmd();

  const availableUnits = useMemo(() => {
    const map = new Map<string, CatalogVehicle>();
    map.set(vehicle.slug, vehicle);
    for (const v of allVehicles) {
      if (!map.has(v.slug)) map.set(v.slug, v);
    }
    return Array.from(map.values());
  }, [vehicle, allVehicles]);

  const [unitQuantities, setUnitQuantities] = useState<Record<string, number>>(() => ({
    [vehicle.slug]: 1,
  }));

  const setUnitQty = (slug: string, nextQty: number) => {
    setUnitQuantities((prev) => {
      const clamped = Math.max(0, Math.min(10, nextQty));
      const updated = { ...prev, [slug]: clamped };
      const totalSelected = Object.values(updated).reduce((s, n) => s + n, 0);
      // Always keep at least 1 unit selected
      if (totalSelected <= 0) {
        return { ...updated, [vehicle.slug]: 1 };
      }
      return updated;
    });
  };

  const selectedUnitsSummary = useMemo(() => {
    const picked = availableUnits
      .map((u) => ({ unit: u, qty: unitQuantities[u.slug] || 0 }))
      .filter((x) => x.qty > 0);
    if (!picked.length) return vehicle.name;
    if (picked.length === 1 && picked[0].qty === 1) return picked[0].unit.name;
    return picked.map((x) => `${x.qty}x ${x.unit.name}`).join(' + ');
  }, [availableUnits, unitQuantities, vehicle.name]);

  const totalUnitCount = useMemo(
    () => Object.values(unitQuantities).reduce((s, n) => s + n, 0),
    [unitQuantities]
  );

  const [customerName, setCustomerName] = useState(prefillUser?.name || '');
  const [customerPhone, setCustomerPhone] = useState(prefillUser?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(prefillUser?.email || '');
  const [rentalType, setRentalType] = useState<RentalType>('Kebutuhan Pribadi');
  const [businessName, setBusinessName] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('20:00');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [modalState, setModalState] = useState<
    | null
    | {
        mode: 'saved' | 'whatsapp_only';
        waUrl: string;
        code?: string;
      }
  >(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const businessRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const startDateRef = useRef<HTMLButtonElement | null>(null);
  const endDateRef = useRef<HTMLButtonElement | null>(null);
  const startTimeRef = useRef<HTMLInputElement | null>(null);
  const endTimeRef = useRef<HTMLInputElement | null>(null);
  const pickupRef = useRef<HTMLInputElement | null>(null);
  const destRef = useRef<HTMLInputElement | null>(null);

  const selectedAddonNames = useMemo(
    () => addons.filter((a) => selectedAddons.includes(a.id)).map((a) => a.name),
    [addons, selectedAddons]
  );

  // Detect same-day duration exceeding 12 hours (info banner only, never blocks!)
  const exceedsTwelveHoursSameDay = useMemo(() => {
    if (!startDate || !endDate || startDate !== endDate) return false;
    const sMin = toMinutes(startTime);
    const eMin = toMinutes(endTime);
    if (sMin < 0 || eMin < 0 || eMin <= sMin) return false;
    return eMin - sMin > 12 * 60;
  }, [startDate, endDate, startTime, endTime]);

  function clearError(key: FieldKey) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function handleStartDateChange(nextStart: string) {
    setStartDate(nextStart);
    clearError('startDate');
    if (nextStart && endDate && endDate < nextStart) {
      setEndDate(nextStart);
      clearError('endDate');
    }
  }

  function handleEndDateChange(nextEnd: string) {
    setEndDate(nextEnd);
    if (nextEnd && startDate && nextEnd < startDate) {
      setErrors((prev) => ({
        ...prev,
        endDate: 'Tanggal selesai harus sama dengan atau setelah tanggal mulai.',
      }));
    } else {
      clearError('endDate');
    }
  }

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    const curToday = getTodayJakartaYmd();

    if (!customerName.trim()) {
      next.customerName = 'Nama lengkap wajib diisi dan tidak boleh hanya spasi.';
    } else if (customerName.trim().length < 2) {
      next.customerName = 'Masukkan nama lengkap minimal 2 karakter.';
    }

    if (!customerPhone.trim()) {
      next.customerPhone = 'Nomor WhatsApp wajib diisi.';
    } else if (!isValidIndonesianWa(customerPhone)) {
      next.customerPhone = 'Format WhatsApp tidak valid. Gunakan awalan 08xxx, 628xxx, atau +628xxx.';
    }

    if (customerEmail.trim() && !isValidOptionalEmail(customerEmail)) {
      next.customerEmail = 'Format alamat email tidak valid.';
    }

    if (!startDate) {
      next.startDate = 'Tanggal mulai wajib dipilih.';
    } else if (startDate < curToday) {
      next.startDate = 'Tanggal mulai paling awal adalah hari ini.';
    }

    if (!endDate) {
      next.endDate = 'Tanggal selesai wajib dipilih.';
    } else if (startDate && endDate < startDate) {
      next.endDate = 'Tanggal selesai harus sama dengan atau setelah tanggal mulai.';
    }

    if (!startTime) {
      next.startTime = 'Jam mulai wajib dipilih.';
    }
    if (!endTime) {
      next.endTime = 'Jam selesai wajib dipilih.';
    }

    if (startDate && endDate && startTime && endTime && !next.startDate && !next.endDate) {
      const sDt = new Date(`${startDate}T${startTime}:00+07:00`);
      const eDt = new Date(`${endDate}T${endTime}:00+07:00`);
      if (Number.isNaN(sDt.getTime()) || Number.isNaN(eDt.getTime()) || eDt <= sDt) {
        next.endTime = 'Gabungan tanggal dan jam selesai harus setelah waktu mulai.';
      }
    }

    if (!pickup.trim()) {
      next.pickup = 'Lokasi penjemputan (Dari Mana?) wajib diisi.';
    }
    if (!destination.trim()) {
      next.destination = 'Tujuan perjalanan (Ke Mana?) wajib diisi.';
    }
    if (isBusinessRentalType(rentalType) && businessName.trim().length < 2) {
      next.businessName =
        rentalType === 'Kebutuhan Company'
          ? 'Nama Perusahaan wajib diisi.'
          : 'Nama Bisnis Rental (R2R) wajib diisi.';
    }

    return next;
  }

  function focusFirstError(err: FormErrors) {
    const order: [FieldKey, React.RefObject<HTMLElement | null>][] = [
      ['customerName', nameRef],
      ['customerPhone', phoneRef],
      ['customerEmail', emailRef],
      ['startDate', startDateRef],
      ['endDate', endDateRef],
      ['startTime', startTimeRef],
      ['endTime', endTimeRef],
      ['businessName', businessRef],
      ['pickup', pickupRef],
      ['destination', destRef],
    ];
    for (const [k, ref] of order) {
      if (err[k] && ref.current) {
        ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        ref.current.focus();
        break;
      }
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    const waUrl = buildUnitBookingUrl(waPhone, {
      customerName,
      customerPhone,
      customerEmail,
      rentalType,
      businessName: isBusinessRentalType(rentalType) ? businessName.trim() : '',
      unitName: selectedUnitsSummary,
      startDate,
      startTime,
      endDate,
      endTime,
      timezone: DEFAULT_TIMEZONE_LABEL,
      pickup,
      destination,
      additionalServices: selectedAddonNames,
      notes,
    });

    setSubmitting(true);
    try {
      const res = await fetch('/api/booking-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicleId: vehicle.dbId || '',
          vehicleSlug: vehicle.slug,
          vehicleName: selectedUnitsSummary,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          customerEmail: customerEmail.trim(),
          rentalType,
          businessName: isBusinessRentalType(rentalType) ? businessName.trim() : '',
          pickupLocation: pickup.trim(),
          destination: destination.trim(),
          startDate,
          endDate,
          startTime,
          endTime,
          additionalServices: selectedAddonNames,
          customerNotes: notes.trim(),
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        saved?: boolean;
        code?: string;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        setSubmitError(
          json.error || 'Gagal menyimpan permintaan Anda. Silakan coba kembali tanpa kehilangan isian.'
        );
        return;
      }

      if (json.saved) {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        setModalState({ mode: 'saved', waUrl, code: json.code });
      } else {
        setModalState({ mode: 'whatsapp_only', waUrl });
      }
    } catch {
      setSubmitError(
        'Koneksi terganggu saat mengirim permintaan. Data formulir Anda tetap aman — silakan coba kembali.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const priceInquiryUrl = buildPriceInquiryUrl(waPhone, vehicle.name);

  return (
    <div className="unit-booking-layout">
      {/* LEFT COLUMN (40% Desktop, Sticky) — Section 03A & 04 */}
      <aside className="unit-booking-left">
        <div className="unit-booking-sticky">
          {/* 1. Foto & Galeri Kendaraan */}
          <div className="ub-gallery-wrap">
            <VehicleGallery photos={vehicle.gallery} title={vehicle.name} />
          </div>

          {/* 2. Nama, Tipe, Varian, Deskripsi & Spesifikasi */}
          <div className="card ub-spec-card">
            <div className="ub-unit-badges">
              <span className="glass-badge badge-gold">{vehicle.badge}</span>
              <span className="ub-cat-pill">{vehicle.categoryLabel}</span>
              {vehicle.year && <span className="ub-cat-pill">{vehicle.year}</span>}
            </div>
            <h2 className="ub-unit-name">{vehicle.name}</h2>
            <p className="ub-unit-sub">{vehicle.subtitle}</p>
            <p className="ub-unit-desc">{vehicle.shortDesc}</p>

            <div className="ub-specs-grid">
              <div className="spec-box">
                <small>Kapasitas Penumpang</small>
                <strong>{vehicle.capacityLabel || `${vehicle.capacity} Penumpang`}</strong>
              </div>
              <div className="spec-box">
                <small>Kapasitas Bagasi</small>
                <strong>{vehicle.luggage}</strong>
              </div>
              <div className="spec-box">
                <small>Transmisi</small>
                <strong>{vehicle.transmission}</strong>
              </div>
              <div className="spec-box">
                <small>Standar Sewa</small>
                <strong>12 Jam / Hari</strong>
              </div>
            </div>

            <div className="ub-std-banner">
              <strong>Ketentuan Durasi Standar:</strong> Durasi sewa standar adalah{' '}
              <strong>12 jam per hari</strong>. Untuk kebutuhan di luar durasi tersebut, silakan
              konsultasikan dengan admin kami.
            </div>

            <div className="ub-quick-wa">
              <a
                href={priceInquiryUrl}
                target="_blank"
                rel="noreferrer"
                className="btn wa-price-btn"
                style={{ width: '100%' }}
              >
                <WaIcon size={16} />
                <span>Chat untuk Info Harga Unit Ini</span>
              </a>
            </div>
          </div>

          {/* 3. Fasilitas & Rincian Sudah Termasuk / Belum Termasuk (Accordion for Mobile-Friendly UX) */}
          <details className="card ub-accordion" open>
            <summary className="ub-accordion-trigger">
              <span>Fasilitas Unit, Termasuk &amp; Belum Termasuk</span>
              <span className="ub-acc-chevron" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </summary>

            <div className="ub-accordion-body">
              <div className="ub-detail-block">
                <h4>Fasilitas Kendaraan</h4>
                <ul className="check-list">
                  {vehicle.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="ub-detail-block">
                <h4>Sudah Termasuk</h4>
                <ul className="check-list">
                  {vehicle.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="ub-detail-block">
                <h4>Belum Termasuk</h4>
                <ul className="exclude-list">
                  {vehicle.excluded.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        </div>
      </aside>

      {/* RIGHT COLUMN (60% Desktop) — Form Sections B, C, D, E, 05, 06 */}
      <form className="unit-booking-right" onSubmit={handleSubmit} noValidate>
        {/* 4. B. Data Customer */}
        <section className="card ub-form-card">
          <div className="ub-section-head">
            <span className="ub-step-num">01</span>
            <div>
              <h3>Data Customer</h3>
              <small>Lengkapi kontak aktif Anda agar tim HIFARA dapat segera mengonfirmasi.</small>
            </div>
          </div>

          <div className="ub-form-grid">
            <div className="ub-field">
              <label htmlFor="ub-name">
                Nama Lengkap <span className="req-star" aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id="ub-name"
                name="customerName"
                type="text"
                autoComplete="name"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.customerName)}
                aria-describedby={errors.customerName ? 'ub-name-err' : undefined}
                className={errors.customerName ? 'is-invalid' : ''}
                placeholder="Contoh: Budi Santoso"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  clearError('customerName');
                }}
              />
              {errors.customerName && (
                <p id="ub-name-err" className="field-err-msg" role="alert">
                  {errors.customerName}
                </p>
              )}
            </div>

            <div className="ub-field">
              <label htmlFor="ub-phone">
                Nomor Handphone (WhatsApp) <span className="req-star" aria-hidden="true">*</span>
              </label>
              <input
                ref={phoneRef}
                id="ub-phone"
                name="customerPhone"
                type="tel"
                autoComplete="tel"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.customerPhone)}
                aria-describedby={errors.customerPhone ? 'ub-phone-err' : undefined}
                className={errors.customerPhone ? 'is-invalid' : ''}
                placeholder="Contoh: 0812xxxxxxxx / +62812xxxx"
                value={customerPhone}
                onChange={(e) => {
                  setCustomerPhone(e.target.value);
                  clearError('customerPhone');
                }}
              />
              {errors.customerPhone && (
                <p id="ub-phone-err" className="field-err-msg" role="alert">
                  {errors.customerPhone}
                </p>
              )}
            </div>

            <div className="ub-field ub-span-2">
              <label htmlFor="ub-email">
                Email <span className="opt-badge">(Opsional)</span>
              </label>
              <input
                ref={emailRef}
                id="ub-email"
                name="customerEmail"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.customerEmail)}
                aria-describedby={errors.customerEmail ? 'ub-email-err' : undefined}
                className={errors.customerEmail ? 'is-invalid' : ''}
                placeholder="nama@email.com"
                value={customerEmail}
                onChange={(e) => {
                  setCustomerEmail(e.target.value);
                  clearError('customerEmail');
                }}
              />
              {errors.customerEmail && (
                <p id="ub-email-err" className="field-err-msg" role="alert">
                  {errors.customerEmail}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 5. C. Jadwal Penyewaan */}
        <section className="card ub-form-card">
          <div className="ub-section-head">
            <span className="ub-step-num">02</span>
            <div>
              <h3>Jadwal Penyewaan</h3>
              <small>Pilih tanggal dan jam mulai hingga selesai ({DEFAULT_TIMEZONE_LABEL}).</small>
            </div>
          </div>

          <div className="ub-form-grid">
            <LuxuryDatePicker
              name="startDate"
              label="Tanggal Mulai"
              mode="date"
              value={startDate}
              minDate={today}
              required
              showRequiredStar
              error={errors.startDate}
              buttonId="ub-start-date"
              buttonRef={startDateRef}
              onValueChange={handleStartDateChange}
            />

            <LuxuryDatePicker
              name="endDate"
              label="Tanggal Selesai"
              mode="date"
              value={endDate}
              minDate={startDate || today}
              required
              showRequiredStar
              error={errors.endDate}
              buttonId="ub-end-date"
              buttonRef={endDateRef}
              onValueChange={handleEndDateChange}
            />

            <div className="ub-field">
              <label htmlFor="ub-start-time">
                Jam Mulai ({DEFAULT_TIMEZONE_LABEL}) <span className="req-star" aria-hidden="true">*</span>
              </label>
              <input
                ref={startTimeRef}
                id="ub-start-time"
                name="startTime"
                type="time"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.startTime)}
                aria-describedby={errors.startTime ? 'ub-start-time-err' : undefined}
                className={errors.startTime ? 'is-invalid' : ''}
                value={startTime}
                onChange={(e) => {
                  setStartTime(e.target.value);
                  clearError('startTime');
                  clearError('endTime');
                }}
              />
              {errors.startTime && (
                <p id="ub-start-time-err" className="field-err-msg" role="alert">
                  {errors.startTime}
                </p>
              )}
            </div>

            <div className="ub-field">
              <label htmlFor="ub-end-time">
                Jam Selesai ({DEFAULT_TIMEZONE_LABEL}) <span className="req-star" aria-hidden="true">*</span>
              </label>
              <input
                ref={endTimeRef}
                id="ub-end-time"
                name="endTime"
                type="time"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.endTime)}
                aria-describedby={errors.endTime ? 'ub-end-time-err' : undefined}
                className={errors.endTime ? 'is-invalid' : ''}
                value={endTime}
                onChange={(e) => {
                  setEndTime(e.target.value);
                  clearError('endTime');
                }}
              />
              {errors.endTime && (
                <p id="ub-end-time-err" className="field-err-msg" role="alert">
                  {errors.endTime}
                </p>
              )}
            </div>
          </div>

          <div className="ub-info-strip">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <span>
              Durasi sewa standar <strong>12 jam per hari</strong>. Kebutuhan tambahan waktu akan
              dikonfirmasi oleh admin.
            </span>
          </div>

          {exceedsTwelveHoursSameDay && (
            <div className="ub-overtime-notice" role="status">
              <strong>Pemberitahuan Durasi:</strong> Jadwal penyewaan dalam satu hari melebihi
              standar 12 jam. Anda tetap dapat mengajukan permintaan ini — ketentuan tambahan waktu
              akan dikonfirmasi langsung oleh admin HIFARA.
            </div>
          )}
        </section>

        {/* 6. D. Detail Perjalanan (Jenis Penyewaan, Lokasi Penjemputan & Tujuan) */}
        <section className="card ub-form-card">
          <div className="ub-section-head">
            <span className="ub-step-num">03</span>
            <div>
              <h3>Jenis Penyewaan &amp; Detail Perjalanan</h3>
              <small>Pilih jenis kebutuhan sewa serta masukkan lokasi jemput dan tujuan Anda.</small>
            </div>
          </div>

          <div className="ub-rental-type-block">
            <span className="ub-rental-type-label">
              Jenis Penyewaan <span className="req-star" aria-hidden="true">*</span>
            </span>
            <div className="ub-rental-type-grid" role="radiogroup" aria-label="Pilih jenis penyewaan">
              {RENTAL_TYPES.map((opt) => {
                const active = rentalType === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`ub-rental-type-btn ${active ? 'is-active' : ''}`}
                    onClick={() => {
                      setRentalType(opt);
                      if (!isBusinessRentalType(opt)) clearError('businessName');
                    }}
                  >
                    <span className="ub-rt-dot" aria-hidden="true" />
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
            {isBusinessRentalType(rentalType) && (
              <div className="ub-field ub-biz-field">
                <label htmlFor="ub-business-name">
                  {rentalType === 'Kebutuhan Company'
                    ? 'Nama Perusahaan / Instansi'
                    : 'Nama Bisnis Rental (R2R)'}{' '}
                  <span className="req-star" aria-hidden="true">*</span>
                </label>
                <input
                  ref={businessRef}
                  id="ub-business-name"
                  name="businessName"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.businessName)}
                  className={errors.businessName ? 'is-invalid' : ''}
                  placeholder={
                    rentalType === 'Kebutuhan Company'
                      ? 'Contoh: PT. Nusantara Energi Indonesia'
                      : 'Contoh: Berkah Trans Rental Medan'
                  }
                  value={businessName}
                  onChange={(e) => {
                    setBusinessName(e.target.value);
                    clearError('businessName');
                  }}
                />
                {errors.businessName && (
                  <p className="field-err-msg" role="alert">
                    {errors.businessName}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="ub-form-grid">
            <LocationAutocomplete
              id="ub-pickup"
              name="pickup"
              label="Dari Mana?"
              value={pickup}
              onChange={(v) => {
                setPickup(v);
                clearError('pickup');
              }}
              placeholder="Bandara Kualanamu, hotel, rumah, atau alamat jemput..."
              required
              error={errors.pickup}
              icon="pin"
              inputRef={pickupRef}
            />

            <LocationAutocomplete
              id="ub-destination"
              name="destination"
              label="Ke Mana?"
              value={destination}
              onChange={(v) => {
                setDestination(v);
                clearError('destination');
              }}
              placeholder="Medan Kota, Berastagi, Parapat Danau Toba..."
              required
              error={errors.destination}
              icon="flag"
              inputRef={destRef}
            />
          </div>
        </section>

        {/* 6.5. Pilihan Multiple Unit Kendaraan (Single Invoice) */}
        {availableUnits.length > 1 && (
          <section className="card ub-form-card">
            <div className="ub-section-head">
              <span className="ub-step-num">+</span>
              <div>
                <h3>
                  Pilihan Unit Kendaraan{' '}
                  <span className="opt-badge">({totalUnitCount} Unit Dipilih · Single Invoice)</span>
                </h3>
                <small>
                  Anda dapat menambah lebih dari 1 unit atau menggabungkan beberapa jenis armada dalam satu pesanan &amp; satu invoice.
                </small>
              </div>
            </div>

            <div className="ub-multi-unit-grid">
              {availableUnits.map((u) => {
                const qty = unitQuantities[u.slug] || 0;
                const isSelected = qty > 0;
                return (
                  <div
                    key={u.slug}
                    className={`ub-multi-unit-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <img src={u.image} alt={u.name} className="ub-multi-unit-thumb" />
                    <div className="ub-multi-unit-info">
                      <strong>{u.name}</strong>
                      <small>
                        {u.categoryLabel} · {u.capacityLabel || `${u.capacity} Seat`}
                      </small>
                    </div>
                    <div className="ub-multi-unit-qty">
                      <button
                        type="button"
                        className="ub-qty-btn"
                        aria-label={`Kurangi unit ${u.name}`}
                        disabled={qty <= 0 || (qty === 1 && totalUnitCount <= 1)}
                        onClick={() => setUnitQty(u.slug, qty - 1)}
                      >
                        −
                      </button>
                      <span className="ub-qty-val">{qty}</span>
                      <button
                        type="button"
                        className="ub-qty-btn is-plus"
                        aria-label={`Tambah unit ${u.name}`}
                        disabled={qty >= 10}
                        onClick={() => setUnitQty(u.slug, qty + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 7. E. Layanan Tambahan */}
        {addons.length > 0 && (
          <section className="card ub-form-card">
            <div className="ub-section-head">
              <span className="ub-step-num">04</span>
              <div>
                <h3>Layanan Tambahan</h3>
                <small>Lengkapi perjalanan Anda dengan layanan tambahan sesuai kebutuhan.</small>
              </div>
            </div>

            <div className="ub-addons-grid">
              {addons.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`ub-addon-card ${checked ? 'is-selected' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddon(addon.id)}
                      className="ub-addon-checkbox"
                    />
                    <span className="ub-addon-check-ui" aria-hidden="true">
                      {checked && (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </span>
                    <span className="ub-addon-ico" aria-hidden="true">
                      <AddonIcon name={addon.name} />
                    </span>
                    <div className="ub-addon-copy">
                      <strong>{addon.name}</strong>
                      {addon.description && <small>{addon.description}</small>}
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        )}

        {/* 8. Catatan Tambahan */}
        <section className="card ub-form-card">
          <div className="ub-section-head">
            <span className="ub-step-num">{addons.length > 0 ? '05' : '04'}</span>
            <div>
              <h3>
                Catatan Tambahan <span className="opt-badge">(Opsional)</span>
              </h3>
              <small>Sampaikan nomor penerbangan, susunan acara, atau permintaan khusus lainnya.</small>
            </div>
          </div>

          <div className="ub-field">
            <label htmlFor="ub-notes" className="sr-only">
              Catatan Tambahan
            </label>
            <textarea
              id="ub-notes"
              name="notes"
              rows={3}
              maxLength={2000}
              placeholder="Tuliskan kebutuhan khusus atau informasi tambahan mengenai perjalanan Anda."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </section>

        {/* 9. Section 05: Ringkasan Perjalanan (Live, No Price!) + 10. Tombol WhatsApp */}
        <section className="card ub-summary-card">
          <div className="ub-summary-head">
            <span className="eyebrow" style={{ marginBottom: 4 }}>
              Pratinjau Langsung
            </span>
            <h3>Ringkasan Perjalanan</h3>
          </div>

          <dl className="ub-summary-list">
            <div className="ub-summary-row">
              <dt>Unit Kendaraan</dt>
              <dd>
                <strong>{vehicle.name}</strong>
                <span className="ub-sum-tag">12 Jam / Hari</span>
              </dd>
            </div>
            <div className="ub-summary-row">
              <dt>Jenis Penyewaan</dt>
              <dd>
                <strong>{rentalType}</strong>
                {isBusinessRentalType(rentalType) && businessName.trim() && (
                  <span className="ub-sum-tag">{businessName.trim()}</span>
                )}
              </dd>
            </div>
            <div className="ub-summary-row">
              <dt>Customer</dt>
              <dd>
                {customerName.trim() || <span className="muted">Belum diisi</span>}
                {customerPhone.trim() && ` · ${customerPhone.trim()}`}
                {customerEmail.trim() && ` · ${customerEmail.trim()}`}
              </dd>
            </div>
            <div className="ub-summary-row">
              <dt>Jadwal Mulai</dt>
              <dd>
                {startDate ? formatDateIndo(startDate) : '—'} · {startTime || '—'} {DEFAULT_TIMEZONE_LABEL}
              </dd>
            </div>
            <div className="ub-summary-row">
              <dt>Jadwal Selesai</dt>
              <dd>
                {endDate ? formatDateIndo(endDate) : '—'} · {endTime || '—'} {DEFAULT_TIMEZONE_LABEL}
              </dd>
            </div>
            <div className="ub-summary-row">
              <dt>Lokasi Penjemputan</dt>
              <dd>{pickup.trim() || <span className="muted">Belum diisi</span>}</dd>
            </div>
            <div className="ub-summary-row">
              <dt>Tujuan Perjalanan</dt>
              <dd>{destination.trim() || <span className="muted">Belum diisi</span>}</dd>
            </div>
            <div className="ub-summary-row">
              <dt>Layanan Tambahan</dt>
              <dd>
                {selectedAddonNames.length > 0 ? (
                  <div className="ub-sum-chips">
                    {selectedAddonNames.map((n) => (
                      <span key={n} className="ub-sum-chip">
                        ✓ {n}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="muted">Tidak ada</span>
                )}
              </dd>
            </div>
            {notes.trim() && (
              <div className="ub-summary-row">
                <dt>Catatan Tambahan</dt>
                <dd className="pre">{notes.trim()}</dd>
              </div>
            )}
          </dl>

          <p className="ub-confirm-disclaimer">
            Ketersediaan kendaraan dan penawaran harga akan dikonfirmasi langsung oleh tim HIFARA
            melalui WhatsApp.
          </p>

          {submitError && (
            <div className="ub-submit-error" role="alert">
              <div>
                <strong>Pengiriman Belum Berhasil</strong>
                <p>{submitError}</p>
              </div>
              <button type="submit" className="btn light btn-sm" disabled={submitting}>
                Coba Lagi
              </button>
            </div>
          )}

          <button
            type="submit"
            className="btn wa-cta-btn btn-shine ub-submit-btn"
            disabled={submitting}
          >
            <WaIcon size={20} />
            <span>
              {submitting ? 'Menyiapkan Permintaan...' : 'Cek Ketersediaan via WhatsApp'}
            </span>
          </button>
        </section>
      </form>

      {/* Section 07: Pop-up Konfirmasi Sesuai Status Aktual */}
      {modalState && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ub-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalState(null);
          }}
        >
          <div className="modal-card modal-alert ub-confirm-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup konfirmasi"
              onClick={() => setModalState(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className={`modal-icon ub-modal-ico ${modalState.mode === 'saved' ? 'is-saved' : 'is-wa'}`} aria-hidden="true">
              {modalState.mode === 'saved' ? (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <WaIcon size={28} />
              )}
            </div>

            {modalState.mode === 'saved' ? (
              <>
                {modalState.code && <span className="rule-chip" style={{ marginBottom: 10 }}>Kode: {modalState.code}</span>}
                <h3 id="ub-modal-title">Permintaan Anda Berhasil Dikirim!</h3>
                <p className="modal-text">
                  Terima kasih telah memilih HIFARA. Tim kami akan segera menghubungi Anda melalui
                  WhatsApp untuk mengonfirmasi ketersediaan kendaraan dan memberikan penawaran harga
                  terbaik.
                </p>
                <div className="ub-modal-actions">
                  <a
                    href={modalState.waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn wa-cta-btn"
                  >
                    <WaIcon size={17} />
                    <span>Buka WhatsApp</span>
                  </a>
                  <div className="ub-modal-secondary">
                    <Link href="/" className="btn gold" onClick={() => setModalState(null)}>
                      Kembali ke Beranda
                    </Link>
                    <Link href="/armada" className="btn light" onClick={() => setModalState(null)}>
                      Lihat Unit Lainnya
                    </Link>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h3 id="ub-modal-title">Satu Langkah Lagi!</h3>
                <p className="modal-text">
                  Detail perjalanan Anda sudah kami siapkan. Silakan kirim pesan melalui WhatsApp
                  agar tim HIFARA dapat segera membantu mengonfirmasi ketersediaan kendaraan dan
                  penawaran harga.
                </p>
                <div className="ub-modal-actions">
                  <a
                    href={modalState.waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn wa-cta-btn btn-shine"
                  >
                    <WaIcon size={18} />
                    <span>Lanjutkan ke WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    className="btn light"
                    onClick={() => setModalState(null)}
                  >
                    Kembali ke Formulir
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
