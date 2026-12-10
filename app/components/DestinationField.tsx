'use client';
import { useState } from 'react';

const DESTINATIONS = [
  'Dalam Kota Medan',
  'Bandara Internasional Kualanamu (KNO)',
  'Transfer VIP Medan ↔ Kualanamu',
  'Berastagi (Tanah Karo)',
  'Danau Toba / Parapat',
  'Pulau Samosir',
  'Binjai & Deli Serdang',
  'Pematangsiantar / Tebing Tinggi',
  'Bukit Lawang / Tangkahan',
  'Wedding & Acara Khusus Medan',
];

const CUSTOM_KEY = '__custom__';

export default function DestinationField({
  defaultValue = '',
  label = 'Tujuan Perjalanan',
  required = true,
}: {
  defaultValue?: string;
  label?: string;
  required?: boolean;
}) {
  const isPreset = !defaultValue || DESTINATIONS.includes(defaultValue);
  const [selected, setSelected] = useState(
    defaultValue ? (isPreset ? defaultValue : CUSTOM_KEY) : DESTINATIONS[0]
  );
  const [customVal, setCustomVal] = useState(isPreset ? '' : defaultValue);

  const finalValue = selected === CUSTOM_KEY ? customVal : selected;

  return (
    <div className="dest-field">
      <input type="hidden" name="destination" value={finalValue} />
      <label>
        {label}
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          required={required}
          aria-label={label}
        >
          {DESTINATIONS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
          <option value={CUSTOM_KEY}>Tujuan Lainnya (Tulis Sendiri)…</option>
        </select>
      </label>

      {selected === CUSTOM_KEY && (
        <input
          type="text"
          value={customVal}
          onChange={(e) => setCustomVal(e.target.value)}
          placeholder="Tulis alamat atau kota tujuan Anda"
          required={required}
          className="dest-custom-input"
          autoFocus
        />
      )}
    </div>
  );
}
