'use client';
import { useState } from 'react';
import { RENTAL_TYPES, isBusinessRentalType } from '../../lib/invoice';

export default function RentalTypeBookingField({
  defaultType = RENTAL_TYPES[0],
  defaultBusiness = '',
}: {
  defaultType?: string;
  defaultBusiness?: string;
}) {
  const [rentalType, setRentalType] = useState(defaultType);
  const [businessName, setBusinessName] = useState(defaultBusiness);
  const needsBusiness = isBusinessRentalType(rentalType);

  return (
    <div className="rental-type-form-group">
      <label>
        Jenis Penyewaan
        <select
          name="rental_type"
          value={rentalType}
          onChange={(e) => setRentalType(e.target.value)}
          required
        >
          {RENTAL_TYPES.map((rt) => (
            <option key={rt} value={rt}>
              {rt}
            </option>
          ))}
        </select>
      </label>

      {needsBusiness && (
        <label>
          Nama Bisnis / Perusahaan (Wajib untuk {rentalType === 'Kebutuhan Company' ? 'Company' : 'R2R'})
          <input
            type="text"
            name="business_name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder={
              rentalType === 'Kebutuhan Company'
                ? 'Contoh: PT. Maju Nusantara Sejahtera'
                : 'Contoh: Berkah Trans Rental Medan'
            }
            required
          />
        </label>
      )}
    </div>
  );
}
