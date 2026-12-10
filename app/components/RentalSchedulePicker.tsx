'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import LuxuryDatePicker from './LuxuryDatePicker';

const DURATIONS = [
  { hours: 6, label: '6 Jam (Transfer / Half Day)' },
  { hours: 12, label: '12 Jam (Dalam Kota)' },
  { hours: 24, label: '1 Hari (24 Jam)' },
  { hours: 48, label: '2 Hari (48 Jam)' },
  { hours: 72, label: '3 Hari (72 Jam)' },
  { hours: 96, label: '4 Hari (96 Jam)' },
  { hours: 120, label: '5 Hari (120 Jam)' },
  { hours: 168, label: '7 Hari (1 Minggu)' },
  { hours: 336, label: '14 Hari (2 Minggu)' },
];

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const pad2 = (n: number) => String(n).padStart(2, '0');

function defaultTomorrowDate() {
  const d = new Date(Date.now() + 86400000);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function addHoursToLocal(dateStr: string, startHour: number, durationHours: number) {
  const m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const startUtc = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), startHour, 0, 0);
  const endUtc = startUtc + durationHours * 3600000;
  const endDt = new Date(endUtc);
  const sIso = `${m[1]}-${m[2]}-${m[3]}T${pad2(startHour)}:00`;
  const eIso = `${endDt.getUTCFullYear()}-${pad2(endDt.getUTCMonth() + 1)}-${pad2(
    endDt.getUTCDate()
  )}T${pad2(endDt.getUTCHours())}:00`;
  const dayDiff = Math.floor((startHour + durationHours) / 24);
  return {
    startIso: sIso,
    endIso: eIso,
    startPretty: `${m[3]} ${MONTHS_SHORT[Number(m[2]) - 1]} ${m[1]} · ${pad2(startHour)}:00`,
    endPretty: `${pad2(endDt.getUTCDate())} ${MONTHS_SHORT[endDt.getUTCMonth()]} ${endDt.getUTCFullYear()} · ${pad2(
      endDt.getUTCHours()
    )}:00`,
    dayDiff,
  };
}

function inferInitial(defaultStart?: string, defaultEnd?: string) {
  const sm = defaultStart?.match(/^(\d{4}-\d{2}-\d{2})T(\d{2})/);
  const startDate = sm ? sm[1] : defaultTomorrowDate();
  const startHour = sm ? Number(sm[2]) : 8;
  let durationHours = 24;

  if (defaultStart && defaultEnd) {
    const t1 = Date.parse(defaultStart + ':00+07:00');
    const t2 = Date.parse(defaultEnd + ':00+07:00');
    if (Number.isFinite(t1) && Number.isFinite(t2) && t2 > t1) {
      const diffH = Math.round((t2 - t1) / 3600000);
      const exact = DURATIONS.find((d) => d.hours === diffH);
      if (exact) durationHours = exact.hours;
      else {
        const closest = DURATIONS.reduce((best, cur) =>
          Math.abs(cur.hours - diffH) < Math.abs(best.hours - diffH) ? cur : best
        );
        durationHours = closest.hours;
      }
    }
  }
  return { startDate, startHour, durationHours };
}

export default function RentalSchedulePicker({
  defaultStart = '',
  defaultEnd = '',
  compact = false,
}: {
  defaultStart?: string;
  defaultEnd?: string;
  compact?: boolean;
}) {
  const init = useMemo(() => inferInitial(defaultStart, defaultEnd), [defaultStart, defaultEnd]);
  const [startDate, setStartDate] = useState(init.startDate);
  const [durationHours, setDurationHours] = useState(init.durationHours);
  const [startHour, setStartHour] = useState(init.startHour);

  const startInputRef = useRef<HTMLInputElement | null>(null);
  const endInputRef = useRef<HTMLInputElement | null>(null);

  const computed = useMemo(
    () => addHoursToLocal(startDate, startHour, durationHours),
    [startDate, startHour, durationHours]
  );

  useEffect(() => {
    requestAnimationFrame(() => {
      if (startInputRef.current) {
        startInputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (endInputRef.current) {
        endInputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  }, [computed?.startIso, computed?.endIso]);

  const timeSlots = useMemo(() => {
    return Array.from({ length: 24 }, (_, h) => {
      const endH = (h + durationHours) % 24;
      const daysAdded = Math.floor((h + durationHours) / 24);
      const suffix = daysAdded > 0 ? ` (+${daysAdded} hr)` : '';
      return {
        hour: h,
        label: `${pad2(h)}:00 – ${pad2(endH)}:00 WIB${suffix}`,
      };
    });
  }, [durationHours]);

  return (
    <div className={`schedule-picker ${compact ? 'is-compact' : ''}`}>
      <input
        ref={startInputRef}
        type="hidden"
        name="start"
        value={computed?.startIso || ''}
      />
      <input
        ref={endInputRef}
        type="hidden"
        name="end"
        value={computed?.endIso || ''}
      />

      <div className="schedule-grid">
        <LuxuryDatePicker
          name="_start_date"
          label="Tanggal Mulai"
          mode="date"
          defaultValue={startDate}
          required
          onValueChange={(val) => {
            if (val) setStartDate(val);
          }}
        />

        <label>
          Durasi Sewa
          <select
            value={durationHours}
            onChange={(e) => setDurationHours(Number(e.target.value))}
            aria-label="Durasi sewa"
          >
            {DURATIONS.map((d) => (
              <option key={d.hours} value={d.hours}>
                {d.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Rentang Jam (WIB)
          <select
            value={startHour}
            onChange={(e) => setStartHour(Number(e.target.value))}
            aria-label="Rentang jam sewa"
          >
            {timeSlots.map((slot) => (
              <option key={slot.hour} value={slot.hour}>
                {slot.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {computed && !compact && (
        <div className="schedule-summary-bar" aria-live="polite">
          <span className="schedule-summary-dot" />
          <span>
            <strong>Mulai:</strong> {computed.startPretty} WIB
          </span>
          <span className="schedule-arrow" aria-hidden="true">→</span>
          <span>
            <strong>Selesai:</strong> {computed.endPretty} WIB
          </span>
        </div>
      )}
    </div>
  );
}
