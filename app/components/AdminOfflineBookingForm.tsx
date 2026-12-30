'use client';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import RentalSchedulePicker from './RentalSchedulePicker';
import DestinationField from './DestinationField';
import RentalTypeBookingField from './RentalTypeBookingField';

export type OfflineCustomerOption = {
  id: string;
  name: string;
  phone: string;
};

export type OfflineCrmCustomerOption = {
  id: string;
  fullName: string;
  companyName: string;
  category: string;
  phone: string;
  email: string;
  address: string;
};

export type OfflineFleetOption = {
  id: string;
  name: string;
  capacity: number;
  category: string;
  image: string;
};

export type OfflinePackageOption = {
  id: string;
  name: string;
  price: number;
  quoteOnly: boolean;
};

export type OfflineAddonOption = {
  id: string;
  name: string;
  price: number;
};

function fmtRp(n: number) {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.max(0, Math.round(n)));
}

function SubmitOfflineBtn() {
  const { pending } = useFormStatus();
  return (
    <button className="btn gold btn-shine" type="submit" disabled={pending}>
      {pending ? 'Menyimpan Reservasi...' : '+ Simpan Reservasi Offline'}
    </button>
  );
}

export default function AdminOfflineBookingForm({
  customers,
  crmCustomers = [],
  fleet,
  packages,
  addons,
  dpPercent,
  defaultStart = '',
  defaultEnd = '',
  defaultFleetId = '',
  defaultPackageId = '',
  defaultDestination = '',
  defaultPassengers = 1,
  action,
}: {
  customers: OfflineCustomerOption[];
  crmCustomers?: OfflineCrmCustomerOption[];
  fleet: OfflineFleetOption[];
  packages: OfflinePackageOption[];
  addons: OfflineAddonOption[];
  dpPercent: number;
  defaultStart?: string;
  defaultEnd?: string;
  defaultFleetId?: string;
  defaultPackageId?: string;
  defaultDestination?: string;
  defaultPassengers?: number;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [customerMode, setCustomerMode] = useState<'manual' | 'portal'>('manual');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestAddress, setGuestAddress] = useState('');
  const [selectedCrmId, setSelectedCrmId] = useState('');
  const [selectedPortalCustomer, setSelectedPortalCustomer] = useState('');

  const [selectedFleet, setSelectedFleet] = useState(
    fleet.some((x) => x.id === defaultFleetId) ? defaultFleetId : fleet[0]?.id || ''
  );
  const [selectedPkg, setSelectedPkg] = useState(
    packages.some((x) => x.id === defaultPackageId) ? defaultPackageId : packages[0]?.id || ''
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [passengers, setPassengers] = useState<number>(Math.max(1, defaultPassengers || 1));

  const handleQuickFillCrm = (crmId: string) => {
    setSelectedCrmId(crmId);
    if (!crmId) return;
    const found = crmCustomers.find((c) => c.id === crmId);
    if (!found) return;
    setGuestName(found.fullName || '');
    setGuestPhone(found.phone || '');
    setGuestEmail(found.email || '');
    setGuestAddress(found.address || '');
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const activeFleet = useMemo(
    () => fleet.find((f) => f.id === selectedFleet) || fleet[0],
    [fleet, selectedFleet]
  );

  const activePkg = useMemo(
    () => packages.find((p) => p.id === selectedPkg) || packages[0],
    [packages, selectedPkg]
  );

  const addonsTotal = useMemo(
    () =>
      addons
        .filter((a) => selectedAddons.includes(a.id))
        .reduce((sum, a) => sum + Number(a.price || 0), 0),
    [addons, selectedAddons]
  );

  const estBase = activePkg && !activePkg.quoteOnly ? Number(activePkg.price || 0) : 0;
  const estTotal = estBase + addonsTotal;
  const estDp = Math.round((estTotal * dpPercent) / 100);

  return (
    <form className="offline-booking-form" action={action}>
      <input type="hidden" name="offline" value="on" />
      <input type="hidden" name="customer_mode" value={customerMode} />
      <input type="hidden" name="fleet" value={selectedFleet} />

      {/* 1. PILIH UNIT ARMADA DENGAN FOTO ASLI */}
      <div className="offline-sec">
        <div className="offline-sec-head">
          <span className="offline-sec-label">1. Pilih Unit Armada ({fleet.length} Unit Aktif)</span>
          {activeFleet && (
            <small className="offline-sec-picked">
              Terpilih: <strong>{activeFleet.name}</strong> · Maks. {activeFleet.capacity} Penumpang
            </small>
          )}
        </div>
        <div className="offline-fleet-grid" role="radiogroup" aria-label="Pilih Unit Armada">
          {fleet.map((u) => {
            const active = u.id === selectedFleet;
            return (
              <button
                key={u.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`offline-fleet-card ${active ? 'is-selected' : ''}`}
                onClick={() => {
                  setSelectedFleet(u.id);
                  if (passengers > u.capacity) setPassengers(u.capacity);
                }}
              >
                <div className="offline-fleet-thumb">
                  <img src={u.image} alt={u.name} loading="lazy" />
                  <span className="offline-fleet-cap">{u.capacity} Seat</span>
                  {active && (
                    <span className="offline-fleet-check" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </div>
                <div className="offline-fleet-info">
                  <strong>{u.name}</strong>
                  <small>{u.category || 'Executive Fleet'}</small>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. DATA CUSTOMER (MANUAL / USER PORTAL), PAKET & JADWAL SEWA */}
      <div className="offline-sec">
        <div className="offline-sec-head">
          <span className="offline-sec-label">2. Data Customer, Paket &amp; Jadwal Sewa</span>
          <div className="offline-mode-switch" role="tablist" aria-label="Sumber data customer">
            <button
              type="button"
              role="tab"
              aria-selected={customerMode === 'manual'}
              className={`offline-mode-btn ${customerMode === 'manual' ? 'is-active' : ''}`}
              onClick={() => setCustomerMode('manual')}
            >
              Input Manual Customer
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={customerMode === 'portal'}
              className={`offline-mode-btn ${customerMode === 'portal' ? 'is-active' : ''}`}
              onClick={() => setCustomerMode('portal')}
            >
              Pilih User Portal ({customers.length})
            </button>
          </div>
        </div>

        {customerMode === 'manual' ? (
          <div className="offline-manual-box">
            {crmCustomers.length > 0 && (
              <label className="offline-field offline-crm-quick">
                <span>Isi Cepat dari Database Pelanggan / Perusahaan / Mitra R2R (Opsional)</span>
                <select
                  value={selectedCrmId}
                  onChange={(e) => handleQuickFillCrm(e.target.value)}
                >
                  <option value="">- Ketik manual baru, atau pilih dari database -</option>
                  {crmCustomers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.fullName}
                      {c.companyName ? ` (${c.companyName})` : ''} · {c.category}
                      {c.phone ? ` · ${c.phone}` : ''}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <div className="offline-grid-2">
              <label className="offline-field">
                <span>Nama Lengkap Customer *</span>
                <input
                  type="text"
                  name="guest_name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Contoh: Bpk. Hendra Wijaya / PT Maju Bersama"
                  required
                  minLength={2}
                />
              </label>

              <label className="offline-field">
                <span>No. WhatsApp / HP Aktif *</span>
                <input
                  type="tel"
                  name="guest_phone"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="Contoh: 0812xxxxxxxx"
                  required
                  minLength={8}
                />
              </label>

              <label className="offline-field">
                <span>Email Customer (Opsional)</span>
                <input
                  type="email"
                  name="guest_email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="nama@perusahaan.com"
                />
              </label>

              <label className="offline-field">
                <span>Alamat Customer (Opsional)</span>
                <input
                  type="text"
                  name="guest_address"
                  value={guestAddress}
                  onChange={(e) => setGuestAddress(e.target.value)}
                  placeholder="Alamat rumah / kantor untuk invoice & database"
                />
              </label>
            </div>
          </div>
        ) : (
          <div className="offline-manual-box">
            <label className="offline-field">
              <span>Akun User Pelanggan Terdaftar di Portal *</span>
              <select
                name="customer"
                value={selectedPortalCustomer}
                onChange={(e) => setSelectedPortalCustomer(e.target.value)}
                required
              >
                <option value="">- Pilih Akun User Portal -</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.phone ? `· ${c.phone}` : ''}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <div className="offline-grid-2">
          <label className="offline-field">
            <span>Paket Rental</span>
            <select
              name="package"
              value={selectedPkg}
              onChange={(e) => setSelectedPkg(e.target.value)}
              required
            >
              {packages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} - {p.quoteOnly ? 'Penawaran Khusus' : `${fmtRp(p.price)}/hr`}
                </option>
              ))}
            </select>
          </label>

          <label className="offline-field">
            <span>Jumlah Penumpang</span>
            <input
              type="number"
              name="passengers"
              min={1}
              max={activeFleet?.capacity || 20}
              value={passengers}
              onChange={(e) => setPassengers(Math.max(1, Number(e.target.value) || 1))}
              required
            />
          </label>
        </div>

        <div className="offline-schedule-wrap">
          <RentalSchedulePicker defaultStart={defaultStart} defaultEnd={defaultEnd} compact />
        </div>
      </div>

      {/* 3. JENIS PENYEWAAN & RUTE PENJEMPUTAN (COMPACT 2 KOLOM) */}
      <div className="offline-sec">
        <span className="offline-sec-label">3. Kategori Sewa &amp; Lokasi Perjalanan</span>
        <div className="offline-grid-2">
          <div className="offline-sub-stack">
            <RentalTypeBookingField />
          </div>
          <div className="offline-sub-stack">
            <DestinationField defaultValue={defaultDestination} label="Tujuan Perjalanan" required />
            <label className="offline-field">
              <span>Alamat Lengkap Penjemputan</span>
              <input
                type="text"
                name="pickup"
                placeholder="Hotel JW Marriott Medan / Terminal KNO..."
                required
              />
            </label>
          </div>
        </div>
      </div>

      {/* 4. LAYANAN TAMBAHAN (COMPACT CARD GRID) */}
      {addons.length > 0 && (
        <div className="offline-sec">
          <div className="offline-sec-head">
            <span className="offline-sec-label">
              4. Layanan Tambahan (Opsional · {selectedAddons.length} dipilih)
            </span>
            {addonsTotal > 0 && <small className="offline-sec-picked">+{fmtRp(addonsTotal)}</small>}
          </div>
          <div className="offline-addon-grid">
            {addons.map((a) => {
              const checked = selectedAddons.includes(a.id);
              return (
                <label
                  key={a.id}
                  className={`offline-addon-card ${checked ? 'is-checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    name="addons"
                    value={a.id}
                    checked={checked}
                    onChange={() => toggleAddon(a.id)}
                  />
                  <span className="offline-addon-box" aria-hidden="true">
                    {checked && (
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </span>
                  <span className="offline-addon-body">
                    <strong>{a.name}</strong>
                    <small>{fmtRp(a.price)}</small>
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. CATATAN & RINGKASAN ESTIMASI */}
      <div className="offline-sec">
        <label className="offline-field">
          <span>Catatan / Keterangan Perjalanan</span>
          <textarea
            name="notes"
            rows={2}
            placeholder="Nomor penerbangan, agenda khusus, titik jemput tambahan..."
          />
        </label>
      </div>

      <div className="offline-footer-bar">
        <div className="offline-est-summary">
          <div>
            <small>Estimasi Awal (1 Hari + Add-on)</small>
            <strong>{activePkg?.quoteOnly ? 'Menunggu Penawaran' : fmtRp(estTotal)}</strong>
          </div>
          {!activePkg?.quoteOnly && (
            <div>
              <small>DP Standar ({dpPercent}%)</small>
              <strong style={{ color: '#f0cf70' }}>{fmtRp(estDp)}</strong>
            </div>
          )}
        </div>
        <SubmitOfflineBtn />
      </div>
    </form>
  );
}
