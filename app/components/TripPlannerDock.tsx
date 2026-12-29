'use client';
import { useRef, useState } from 'react';
import LocationAutocomplete from './LocationAutocomplete';
import LuxuryDatePicker from './LuxuryDatePicker';
import { buildTripConsultUrl, getTodayJakartaYmd } from '../../lib/whatsapp';

type Errors = Partial<Record<'pickup' | 'destination' | 'startDate' | 'endDate', string>>;

function WaSvg() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.48h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.4Zm-8.46 18.33h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.85-9.94 9.85Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function TripPlannerDock({ waPhone }: { waPhone: string }) {
  const today = getTodayJakartaYmd();
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [lastWaUrl, setLastWaUrl] = useState('');

  const pickupRef = useRef<HTMLInputElement | null>(null);
  const destRef = useRef<HTMLInputElement | null>(null);
  const startRef = useRef<HTMLButtonElement | null>(null);
  const endRef = useRef<HTMLButtonElement | null>(null);

  function handleStartChange(nextStart: string) {
    setStartDate(nextStart);
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.startDate;
      if (nextStart && endDate && endDate < nextStart) {
        copy.endDate = 'Tanggal selesai tidak boleh sebelum tanggal mulai.';
      } else {
        delete copy.endDate;
      }
      return copy;
    });
    if (nextStart && endDate && endDate < nextStart) {
      setEndDate(nextStart);
    }
  }

  function handleEndChange(nextEnd: string) {
    setEndDate(nextEnd);
    setErrors((prev) => {
      const copy = { ...prev };
      if (nextEnd && startDate && nextEnd < startDate) {
        copy.endDate = 'Tanggal selesai harus sama dengan atau setelah tanggal mulai.';
      } else {
        delete copy.endDate;
      }
      return copy;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErr: Errors = {};
    const curToday = getTodayJakartaYmd();

    if (!pickup.trim()) {
      nextErr.pickup = 'Lokasi penjemputan wajib diisi.';
    }
    if (!destination.trim()) {
      nextErr.destination = 'Tujuan perjalanan wajib diisi.';
    }
    if (!startDate) {
      nextErr.startDate = 'Tanggal mulai wajib dipilih.';
    } else if (startDate < curToday) {
      nextErr.startDate = 'Tanggal mulai paling awal adalah hari ini.';
    }
    if (!endDate) {
      nextErr.endDate = 'Tanggal selesai wajib dipilih.';
    } else if (startDate && endDate < startDate) {
      nextErr.endDate = 'Tanggal selesai harus sama dengan atau setelah tanggal mulai.';
    }

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) {
      if (nextErr.pickup) pickupRef.current?.focus();
      else if (nextErr.destination) destRef.current?.focus();
      else if (nextErr.startDate) startRef.current?.focus();
      else if (nextErr.endDate) endRef.current?.focus();
      return;
    }

    const url = buildTripConsultUrl(waPhone, {
      pickup,
      destination,
      startDate,
      endDate,
    });
    setLastWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="booking-dock trip-planner-dock" onSubmit={handleSubmit} noValidate>
      <div className="booking-dock-head">
        <div className="trip-planner-head-copy">
          <span className="eyebrow trip-planner-eyebrow">
            Konsultasi Cepat · Reservasi Online
          </span>
          <h3>Rencanakan Perjalanan Anda</h3>
          <p className="trip-planner-sub">
            Tentukan lokasi dan jadwal perjalanan Anda. Tim kami siap membantu menemukan kendaraan
            yang sesuai dengan kebutuhan Anda.
          </p>
        </div>
        <span className="dock-std-pill">Standar 12 Jam / Hari</span>
      </div>

      <div className="trip-planner-grid">
        <LocationAutocomplete
          id="planner-pickup"
          name="pickup"
          label="Dari Mana?"
          value={pickup}
          onChange={(v) => {
            setPickup(v);
            if (errors.pickup && v.trim()) setErrors((e) => ({ ...e, pickup: undefined }));
          }}
          placeholder="Bandara Kualanamu, Hotel, atau alamat jemput..."
          required
          error={errors.pickup}
          icon="pin"
          inputRef={pickupRef}
        />

        <LocationAutocomplete
          id="planner-destination"
          name="destination"
          label="Ke Mana?"
          value={destination}
          onChange={(v) => {
            setDestination(v);
            if (errors.destination && v.trim()) setErrors((e) => ({ ...e, destination: undefined }));
          }}
          placeholder="Medan Kota, Berastagi, Danau Toba..."
          required
          error={errors.destination}
          icon="flag"
          inputRef={destRef}
        />

        <LuxuryDatePicker
          name="start_date"
          label="Tanggal Mulai"
          mode="date"
          value={startDate}
          minDate={today}
          required
          showRequiredStar
          error={errors.startDate}
          buttonId="planner-start"
          buttonRef={startRef}
          onValueChange={handleStartChange}
        />

        <LuxuryDatePicker
          name="end_date"
          label="Tanggal Selesai"
          mode="date"
          value={endDate}
          minDate={startDate || today}
          required
          showRequiredStar
          error={errors.endDate}
          buttonId="planner-end"
          buttonRef={endRef}
          onValueChange={handleEndChange}
        />
      </div>

      <div className="trip-planner-foot">
        <p className="trip-planner-note">
          Durasi sewa standar adalah <strong>12 jam per hari</strong>. Untuk kebutuhan di luar
          durasi tersebut, silakan konsultasikan dengan admin kami.
        </p>

        <button className="btn wa-cta-btn btn-shine" type="submit">
          <WaSvg />
          <span>Konsultasikan Perjalanan via WhatsApp</span>
        </button>
      </div>

      {lastWaUrl && (
        <div className="wa-reopen-strip" role="status">
          <span>Pesan konsultasi telah disiapkan untuk WhatsApp admin HIFARA.</span>
          <a href={lastWaUrl} target="_blank" rel="noreferrer" className="wa-reopen-link">
            Buka ulang WhatsApp →
          </a>
        </div>
      )}
    </form>
  );
}
