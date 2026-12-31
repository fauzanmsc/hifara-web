'use client';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import ModernDatePicker from './ModernDatePicker';
import LuxuryTimePicker from './LuxuryTimePicker';
import CurrencyInput from './CurrencyInput';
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

type AdminUnitRow = {
  key: string;
  fleetId: string;
  packageId: string;
  unitCount: number;
  unitPrice: number;
  passengers: number;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  pickup: string;
  destination: string;
};

function fmtRp(n: number) {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.max(0, Math.round(n)));
}

function addDaysYmd(baseYmd: string, days: number): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(baseYmd);
  const dt = m
    ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])))
    : new Date();
  dt.setUTCDate(dt.getUTCDate() + days);
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(
    dt.getUTCDate()
  ).padStart(2, '0')}`;
}

function calcInclusiveDays(startYmd: string, endYmd: string): number {
  const s = new Date(`${startYmd}T00:00:00+07:00`).getTime();
  const e = new Date(`${endYmd}T00:00:00+07:00`).getTime();
  if (!Number.isFinite(s) || !Number.isFinite(e) || e < s) return 1;
  return Math.max(1, Math.round((e - s) / 86400000) + 1);
}

function SubmitOfflineBtn({ count }: { count: number }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn gold btn-shine" type="submit" disabled={pending}>
      {pending
        ? 'Menyimpan Reservasi...'
        : count > 1
        ? `+ Simpan ${count} Layanan Unit (1 Invoice)`
        : '+ Simpan Reservasi Offline'}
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
  const todayYmd = useMemo(
    () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }),
    []
  );
  const tomorrowYmd = useMemo(() => addDaysYmd(todayYmd, 1), [todayYmd]);

  const initStartDate = defaultStart?.slice(0, 10) || tomorrowYmd;
  const initStartTime = /^\d{4}-\d{2}-\d{2}T(\d{2}:\d{2})/.exec(defaultStart)?.[1] || '08:00';
  const initEndDateRaw = defaultEnd?.slice(0, 10) || initStartDate;
  const initEndDate = initEndDateRaw < initStartDate ? initStartDate : initEndDateRaw;
  const initEndTime = /^\d{4}-\d{2}-\d{2}T(\d{2}:\d{2})/.exec(defaultEnd)?.[1] || '20:00';

  const initFleetId = fleet.some((x) => x.id === defaultFleetId)
    ? defaultFleetId
    : fleet[0]?.id || '';
  const initPkgId = packages.some((x) => x.id === defaultPackageId)
    ? defaultPackageId
    : packages[0]?.id || '';
  const initPkgObj = packages.find((p) => p.id === initPkgId) || packages[0];

  const [customerMode, setCustomerMode] = useState<'manual' | 'portal'>('manual');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestAddress, setGuestAddress] = useState('');
  const [selectedCrmId, setSelectedCrmId] = useState('');
  const [selectedPortalCustomer, setSelectedPortalCustomer] = useState('');

  // Dynamic Multi-Unit / Multi-Service Rows (All combined into 1 Single Invoice)
  const [rows, setRows] = useState<AdminUnitRow[]>(() => [
    {
      key: `unit-${Date.now()}-0`,
      fleetId: initFleetId,
      packageId: initPkgId,
      unitCount: 1,
      unitPrice: initPkgObj && !initPkgObj.quoteOnly ? Number(initPkgObj.price || 0) : 0,
      passengers: Math.max(1, defaultPassengers || 4),
      startDate: initStartDate,
      startTime: initStartTime,
      endDate: initEndDate,
      endTime: initEndTime,
      pickup: '',
      destination: defaultDestination || '',
    },
  ]);

  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const fleetMap = useMemo(() => {
    const m = new Map<string, OfflineFleetOption>();
    for (const f of fleet) m.set(f.id, f);
    return m;
  }, [fleet]);

  const pkgMap = useMemo(() => {
    const m = new Map<string, OfflinePackageOption>();
    for (const p of packages) m.set(p.id, p);
    return m;
  }, [packages]);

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

  const updateRow = (key: string, patch: Partial<AdminUnitRow>) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.key !== key) return r;
        const next = { ...r, ...patch };
        if (patch.startDate && next.endDate < patch.startDate) {
          next.endDate = patch.startDate;
        }
        return next;
      })
    );
  };

  const addUnitRow = () => {
    setRows((prev) => {
      const last = prev[prev.length - 1];
      const nextFleet = fleet[prev.length % Math.max(1, fleet.length)] || fleet[0];
      const nextPkg = packages[0];
      return [
        ...prev,
        {
          key: `unit-${Date.now()}-${prev.length}-${Math.random().toString(36).slice(2, 5)}`,
          fleetId: nextFleet?.id || last?.fleetId || '',
          packageId: last?.packageId || nextPkg?.id || '',
          unitCount: 1,
          unitPrice: nextPkg && !nextPkg.quoteOnly ? Number(nextPkg.price || 0) : 0,
          passengers: Math.min(4, nextFleet?.capacity || 4),
          startDate: last?.startDate || tomorrowYmd,
          startTime: last?.startTime || '08:00',
          endDate: last?.endDate || tomorrowYmd,
          endTime: last?.endTime || '20:00',
          pickup: last?.pickup || '',
          destination: last?.destination || '',
        },
      ];
    });
  };

  const duplicateRow = (row: AdminUnitRow) => {
    setRows((prev) => [
      ...prev,
      {
        ...row,
        key: `unit-${Date.now()}-${prev.length}-${Math.random().toString(36).slice(2, 5)}`,
      },
    ]);
  };

  const removeRow = (key: string) => {
    setRows((prev) => (prev.length <= 1 ? prev : prev.filter((r) => r.key !== key)));
  };

  const addonsTotal = useMemo(
    () =>
      addons
        .filter((a) => selectedAddons.includes(a.id))
        .reduce((sum, a) => sum + Number(a.price || 0), 0),
    [addons, selectedAddons]
  );

  const unitsSubtotal = useMemo(() => {
    return rows.reduce((sum, r) => {
      const days = calcInclusiveDays(r.startDate, r.endDate);
      return sum + Math.max(1, r.unitCount) * days * Math.max(0, r.unitPrice);
    }, 0);
  }, [rows]);

  const totalUnitsCount = useMemo(
    () => rows.reduce((sum, r) => sum + Math.max(1, r.unitCount), 0),
    [rows]
  );

  const estTotal = unitsSubtotal + addonsTotal;
  const estDp = Math.round((estTotal * dpPercent) / 100);

  // Primary row + combined span for DB booking columns
  const primaryRow = rows[0];
  const minStartIso = useMemo(() => {
    const sorted = rows
      .map((r) => `${r.startDate}T${r.startTime}`)
      .sort((a, b) => a.localeCompare(b));
    return sorted[0] || `${tomorrowYmd}T08:00`;
  }, [rows, tomorrowYmd]);

  const maxEndIso = useMemo(() => {
    const sorted = rows
      .map((r) => `${r.endDate}T${r.endTime}`)
      .sort((a, b) => b.localeCompare(a));
    return sorted[0] || `${tomorrowYmd}T20:00`;
  }, [rows, tomorrowYmd]);

  const serializedMultiItems = useMemo(() => {
    return JSON.stringify(
      rows.map((r) => {
        const fl = fleetMap.get(r.fleetId);
        const pk = pkgMap.get(r.packageId);
        const days = calcInclusiveDays(r.startDate, r.endDate);
        return {
          fleetId: r.fleetId,
          fleetName: fl?.name || 'Armada HIFARA',
          packageId: r.packageId,
          packageName: pk?.name || 'Paket Rental',
          unitCount: Math.max(1, r.unitCount),
          days,
          unitPrice: Math.max(0, r.unitPrice),
          passengers: Math.max(1, r.passengers),
          startDate: r.startDate,
          startTime: r.startTime,
          endDate: r.endDate,
          endTime: r.endTime,
          pickup: r.pickup.trim(),
          destination: r.destination.trim(),
        };
      })
    );
  }, [rows, fleetMap, pkgMap]);

  const selectedAddonsMetaJson = useMemo(() => {
    return JSON.stringify(
      addons
        .filter((a) => selectedAddons.includes(a.id))
        .map((a) => ({ id: a.id, name: a.name, price: Number(a.price || 0) }))
    );
  }, [addons, selectedAddons]);

  const combinedDestinations = useMemo(() => {
    const unique = Array.from(
      new Set(rows.map((r) => r.destination.trim()).filter(Boolean))
    );
    return unique.join(' · ') || defaultDestination || 'Sesuai Rute';
  }, [rows, defaultDestination]);

  return (
    <form className="offline-booking-form r2r-book-form" action={action}>
      <input type="hidden" name="offline" value="on" />
      <input type="hidden" name="customer_mode" value={customerMode} />
      <input type="hidden" name="fleet" value={primaryRow?.fleetId || ''} />
      <input type="hidden" name="package" value={primaryRow?.packageId || ''} />
      <input type="hidden" name="start" value={minStartIso} />
      <input type="hidden" name="end" value={maxEndIso} />
      <input type="hidden" name="pickup" value={primaryRow?.pickup || 'Sesuai Titik Jemput'} />
      <input type="hidden" name="destination" value={combinedDestinations} />
      <input
        type="hidden"
        name="passengers"
        value={String(primaryRow?.passengers || 1)}
      />
      <input type="hidden" name="multi_items_json" value={serializedMultiItems} />
      <input type="hidden" name="addons_meta_json" value={selectedAddonsMetaJson} />
      <input type="hidden" name="multi_total" value={String(estTotal)} />
      <input type="hidden" name="multi_dp" value={String(estDp)} />

      {/* 1. DATA CUSTOMER & KATEGORI SEWA (1 INVOICE) */}
      <div className="offline-sec">
        <div className="offline-sec-head">
          <span className="offline-sec-label">1. Data Customer &amp; Kategori Sewa (1 Invoice)</span>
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

        <div style={{ marginTop: 10 }}>
          <RentalTypeBookingField />
        </div>
      </div>

      {/* 2. DAFTAR UNIT & LAYANAN DINAMIS (BISA > 1 UNIT UNTUK 1 INVOICE) */}
      <div className="offline-sec">
        <div className="offline-sec-head">
          <span className="offline-sec-label">
            2. Unit &amp; Layanan ({rows.length} Baris · {totalUnitsCount} Unit dalam 1 Invoice)
          </span>
          <button
            type="button"
            className="btn r2r-btn-soft btn-xs"
            onClick={addUnitRow}
          >
            + Tambah Unit / Layanan
          </button>
        </div>

        <div className="r2r-multi-stack">
          {rows.map((row, idx) => {
            const pickedFleet = fleetMap.get(row.fleetId) || fleet[0];
            const days = calcInclusiveDays(row.startDate, row.endDate);
            const rowSub = Math.max(1, row.unitCount) * days * Math.max(0, row.unitPrice);

            return (
              <div key={row.key} className="r2r-multi-item-card">
                <div className="r2r-multi-item-head">
                  <div className="r2r-multi-item-title">
                    <span className="r2r-step-num">#{idx + 1}</span>
                    <div>
                      <strong>
                        {row.unitCount > 1 ? `${row.unitCount}x ` : ''}
                        {pickedFleet?.name || 'Pilih Armada'}
                      </strong>
                      <small>
                        {days} Hari ({row.startDate} {row.startTime} s/d {row.endDate} {row.endTime}{' '}
                        WIB){rowSub > 0 ? ` · Subtotal ${fmtRp(rowSub)}` : ''}
                      </small>
                    </div>
                  </div>
                  <div className="r2r-multi-item-tools">
                    <button
                      type="button"
                      className="btn r2r-btn-soft btn-xs"
                      onClick={() => duplicateRow(row)}
                    >
                      Duplikat
                    </button>
                    {rows.length > 1 && (
                      <button
                        type="button"
                        className="btn danger-soft btn-xs"
                        onClick={() => removeRow(row.key)}
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                </div>

                {/* Pilih Unit Armada dengan Foto */}
                <div
                  className="offline-fleet-grid"
                  role="radiogroup"
                  aria-label={`Pilih Unit Armada Baris ${idx + 1}`}
                >
                  {fleet.map((u) => {
                    const active = u.id === row.fleetId;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`offline-fleet-card ${active ? 'is-selected' : ''}`}
                        onClick={() =>
                          updateRow(row.key, {
                            fleetId: u.id,
                            passengers: Math.min(row.passengers, u.capacity),
                          })
                        }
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

                {/* Paket, Jumlah Unit, Tarif/Hari & Penumpang */}
                <div className="admin-multi-meta-grid">
                  <label className="offline-field">
                    <span>Paket / Layanan</span>
                    <select
                      value={row.packageId}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        const pk = pkgMap.get(nextId);
                        updateRow(row.key, {
                          packageId: nextId,
                          unitPrice: pk && !pk.quoteOnly && pk.price > 0 ? Number(pk.price) : row.unitPrice,
                        });
                      }}
                      required
                    >
                      {packages.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                          {!p.quoteOnly && p.price > 0 ? ` (${fmtRp(p.price)}/hr)` : ''}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="offline-field">
                    <span>Qty Unit</span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={row.unitCount}
                      onChange={(e) =>
                        updateRow(row.key, { unitCount: Math.max(1, Number(e.target.value) || 1) })
                      }
                      required
                    />
                  </label>

                  <label className="offline-field">
                    <span>Tarif / Unit / Hari (Rp)</span>
                    <CurrencyInput
                      key={`${row.key}-${row.packageId}`}
                      name={`_row_price_${idx}`}
                      defaultValue={row.unitPrice}
                      onValueChange={(val) => updateRow(row.key, { unitPrice: val })}
                    />
                  </label>

                  <label className="offline-field">
                    <span>Penumpang</span>
                    <input
                      type="number"
                      min={1}
                      max={(pickedFleet?.capacity || 20) * Math.max(1, row.unitCount)}
                      value={row.passengers}
                      onChange={(e) =>
                        updateRow(row.key, { passengers: Math.max(1, Number(e.target.value) || 1) })
                      }
                      required
                    />
                  </label>
                </div>

                {/* Tanggal Mulai, Jam Mulai, Tanggal Selesai, Jam Selesai */}
                <div className="r2r-date-range-grid">
                  <div className="offline-field">
                    <span>Tanggal Mulai *</span>
                    <ModernDatePicker
                      name={`_adm_start_${idx}`}
                      value={row.startDate}
                      onChange={(ymd) => updateRow(row.key, { startDate: ymd })}
                      required
                    />
                  </div>
                  <div className="offline-field">
                    <span>Jam Mulai (WIB)</span>
                    <LuxuryTimePicker
                      value={row.startTime}
                      onChange={(hm) => updateRow(row.key, { startTime: hm })}
                    />
                  </div>
                  <div className="offline-field">
                    <span>Tanggal Selesai *</span>
                    <ModernDatePicker
                      name={`_adm_end_${idx}`}
                      value={row.endDate}
                      onChange={(ymd) =>
                        updateRow(row.key, {
                          endDate: ymd < row.startDate ? row.startDate : ymd,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="offline-field">
                    <span>Jam Selesai (WIB)</span>
                    <LuxuryTimePicker
                      value={row.endTime}
                      onChange={(hm) => updateRow(row.key, { endTime: hm })}
                    />
                  </div>
                </div>

                {/* Rute Unit: Dari -> Ke */}
                <div className="offline-grid-2">
                  <label className="offline-field">
                    <span>Titik Jemput / Lokasi Awal *</span>
                    <input
                      type="text"
                      value={row.pickup}
                      onChange={(e) => updateRow(row.key, { pickup: e.target.value })}
                      placeholder="Contoh: Bandara Kualanamu / Hotel JW Marriott..."
                      required
                    />
                  </label>
                  <label className="offline-field">
                    <span>Tujuan Perjalanan *</span>
                    <input
                      type="text"
                      value={row.destination}
                      onChange={(e) => updateRow(row.key, { destination: e.target.value })}
                      placeholder="Contoh: Danau Toba / Berastagi / Dalam Kota..."
                      required
                    />
                  </label>
                </div>
              </div>
            );
          })}
        </div>

        <div className="r2r-add-more-bar" style={{ marginTop: 10 }}>
          <button type="button" className="btn r2r-btn-soft btn-sm" onClick={addUnitRow}>
            + Tambah Unit / Layanan Lain ke Invoice Ini ({rows.length} Baris)
          </button>
        </div>
      </div>

      {/* 3. LAYANAN TAMBAHAN (OPSIONAL) */}
      {addons.length > 0 && (
        <div className="offline-sec">
          <div className="offline-sec-head">
            <span className="offline-sec-label">
              3. Layanan Tambahan (Opsional · {selectedAddons.length} dipilih)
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
                    {a.price > 0 && <small>{fmtRp(a.price)}</small>}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. CATATAN & RINGKASAN 1 INVOICE */}
      <div className="offline-sec">
        <label className="offline-field">
          <span>Catatan / Keterangan Perjalanan</span>
          <textarea
            name="notes"
            rows={2}
            placeholder="Nomor penerbangan, agenda khusus, titik jemput tambahan..."
          />
        </label>

        <div className="offline-summary-footer">
          <div className="offline-summary-nums">
            <div>
              <small>Layanan dalam 1 Invoice</small>
              <strong>
                {rows.length} Baris · {totalUnitsCount} Unit
              </strong>
            </div>
            <div>
              <small>Estimasi Total 1 Invoice</small>
              <strong>{estTotal > 0 ? fmtRp(estTotal) : 'Sesuai Penawaran / Edit Invoice'}</strong>
            </div>
            <div>
              <small>Estimasi DP ({dpPercent}%)</small>
              <strong className="is-gold">{estDp > 0 ? fmtRp(estDp) : '-'}</strong>
            </div>
          </div>
          <SubmitOfflineBtn count={rows.length} />
        </div>
      </div>
    </form>
  );
}
