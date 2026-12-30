'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import LuxuryDatePicker from './LuxuryDatePicker';
import LuxuryTimePicker from './LuxuryTimePicker';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const pad2 = (n: number) => String(n).padStart(2, '0');

function defaultTomorrowDate() {
  const d = new Date(Date.now() + 86400000);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function prettyDate(ymd: string, hm: string) {
  const m = ymd.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return `${ymd} · ${hm}`;
  return `${m[3]} ${MONTHS_SHORT[Number(m[2]) - 1]} ${m[1]} · ${hm}`;
}

function inferInitial(defaultStart?: string, defaultEnd?: string) {
  const sm = defaultStart?.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/);
  const em = defaultEnd?.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/);
  const startDate = sm ? sm[1] : defaultTomorrowDate();
  const startTime = sm?.[2] || '08:00';
  const endDate = em ? (em[1] < startDate ? startDate : em[1]) : startDate;
  const endTime = em?.[2] || '20:00';
  return { startDate, startTime, endDate, endTime };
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
  const [startTime, setStartTime] = useState(init.startTime);
  const [endDate, setEndDate] = useState(init.endDate);
  const [endTime, setEndTime] = useState(init.endTime);

  const startInputRef = useRef<HTMLInputElement | null>(null);
  const endInputRef = useRef<HTMLInputElement | null>(null);

  const computed = useMemo(() => {
    const safeEndDate = endDate < startDate ? startDate : endDate;
    const sIso = `${startDate}T${startTime}`;
    const eIso = `${safeEndDate}T${endTime}`;
    return {
      startIso: sIso,
      endIso: eIso,
      startPretty: prettyDate(startDate, startTime),
      endPretty: prettyDate(safeEndDate, endTime),
    };
  }, [startDate, startTime, endDate, endTime]);

  useEffect(() => {
    requestAnimationFrame(() => {
      if (startInputRef.current) {
        startInputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (endInputRef.current) {
        endInputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  }, [computed.startIso, computed.endIso]);

  return (
    <div className={`schedule-picker ${compact ? 'is-compact' : ''}`}>
      <input ref={startInputRef} type="hidden" name="start" value={computed.startIso} />
      <input ref={endInputRef} type="hidden" name="end" value={computed.endIso} />

      <div className="schedule-grid is-4-col">
        <LuxuryDatePicker
          name="_start_date"
          label="Tanggal Mulai"
          mode="date"
          value={startDate}
          required
          onValueChange={(val) => {
            if (!val) return;
            setStartDate(val);
            if (endDate < val) setEndDate(val);
          }}
        />

        <LuxuryTimePicker
          label="Jam Mulai (WIB)"
          value={startTime}
          onChange={setStartTime}
          ariaLabel="Jam Mulai Sewa (WIB)"
        />

        <LuxuryDatePicker
          name="_end_date"
          label="Tanggal Selesai"
          mode="date"
          value={endDate}
          minDate={startDate}
          required
          onValueChange={(val) => {
            if (!val) return;
            setEndDate(val < startDate ? startDate : val);
          }}
        />

        <LuxuryTimePicker
          label="Jam Selesai (WIB)"
          value={endTime}
          onChange={setEndTime}
          ariaLabel="Jam Selesai Sewa (WIB)"
        />
      </div>

      {!compact && (
        <div className="schedule-summary-bar" aria-live="polite">
          <span className="schedule-summary-dot" />
          <span>
            <strong>Mulai:</strong> {computed.startPretty} WIB
          </span>
          <span className="schedule-arrow" aria-hidden="true">
            →
          </span>
          <span>
            <strong>Selesai:</strong> {computed.endPretty} WIB
          </span>
        </div>
      )}
    </div>
  );
}
