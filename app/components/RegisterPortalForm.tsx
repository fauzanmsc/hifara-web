'use client';

import { useState } from 'react';
import Link from 'next/link';
import AuthSubmitButton from './AuthSubmitButton';
import PasswordInput from './PasswordInput';
import FileDropPreviewField from './FileDropPreviewField';
import BusinessTypeSelect from './BusinessTypeSelect';

export default function RegisterPortalForm({
  action,
  nextVal = '',
  defaultRole = 'customer',
}: {
  action: (formData: FormData) => void | Promise<void>;
  nextVal?: string;
  defaultRole?: 'customer' | 'r2r';
}) {
  const [role, setRole] = useState<'customer' | 'r2r'>(defaultRole);
  const isR2R = role === 'r2r';

  return (
    <form action={action} className="form auth-form auth-reg-form">
      <input type="hidden" name="mode" value="register" />
      <input type="hidden" name="next" value={isR2R ? '/akun/mitra' : nextVal} />
      <input type="hidden" name="account_type" value={role} />

      {/* ROLE SELECTOR CARDS: CUSTOMER PERSONAL vs MITRA RENTAL (R2R) */}
      <div className="auth-role-block">
        <span className="auth-role-heading">Pilih Jenis Akses Akun</span>
        <div className="auth-role-grid" role="radiogroup" aria-label="Pilih Jenis Akun">
          <button
            type="button"
            role="radio"
            aria-checked={!isR2R}
            className={`auth-role-card ${!isR2R ? 'is-active' : ''}`}
            onClick={() => setRole('customer')}
          >
            <span className="auth-role-ico is-cust" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            <span className="auth-role-copy">
              <strong>Pelanggan / User</strong>
              <small>Sewa personal, wisata, bandara &amp; wedding</small>
            </span>
            <span className="auth-role-check" aria-hidden="true">
              {!isR2R ? '✓' : ''}
            </span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={isR2R}
            className={`auth-role-card ${isR2R ? 'is-active is-r2r' : ''}`}
            onClick={() => setRole('r2r')}
          >
            <span className="auth-role-ico is-r2r" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                <path d="M2 13h20" />
              </svg>
            </span>
            <span className="auth-role-copy">
              <strong>Mitra Rental (R2R)</strong>
              <small>Khusus bisnis CV/PT/Rental · Booking unit &amp; TOP</small>
            </span>
            <span className="auth-role-check" aria-hidden="true">
              {isR2R ? '✓' : ''}
            </span>
          </button>
        </div>

        <div className={`auth-role-info ${isR2R ? 'is-r2r' : ''}`}>
          {isR2R ? (
            <>
              <span className="auth-role-pill">Akses Bisnis B2B · Approval Admin</span>
              <p>
                Dapatkan <strong>Dashboard Bisnis Mitra R2R</strong> untuk booking multi-unit
                tersedia di HIFARA, manajemen DP/Pelunasan, dan termin pembayaran. Pengajuan akan
                diverifikasi oleh Admin HIFARA.
              </p>
            </>
          ) : (
            <>
              <span className="auth-role-pill">Akses Langsung · Portal Pelanggan</span>
              <p>
                Kelola reservasi perjalanan, pantau jadwal driver, unduh invoice resmi, dan
                hubungi Admin HIFARA langsung dari Portal Pelanggan Anda.
              </p>
            </>
          )}
        </div>
      </div>

      {/* SECTION 01: AKUN LOGIN & IDENTITAS */}
      <div className="auth-reg-sec">
        {isR2R && (
          <div className="auth-reg-sec-head">
            <span className="auth-reg-step">01</span>
            <div>
              <h4>Akun Login &amp; Identitas PIC / Owner</h4>
              <small>Penanggung jawab resmi yang mewakili usaha rental Anda.</small>
            </div>
          </div>
        )}

        <div className="two">
          <label className="field">
            <span>{isR2R ? 'Nama Lengkap PIC / Owner *' : 'Nama Lengkap *'}</span>
            <input
              name="name"
              type="text"
              required
              minLength={2}
              placeholder={isR2R ? 'Contoh: Budi Santoso' : 'Nama lengkap Anda'}
            />
          </label>
          <label className="field">
            <span>Nomor WhatsApp Aktif *</span>
            <input
              name="phone"
              type="tel"
              required
              minLength={8}
              placeholder="0812xxxxxxxx"
            />
          </label>
        </div>

        {isR2R && (
          <div className="two">
            <label className="field">
              <span>Jabatan / Peran</span>
              <input
                name="pic_position"
                type="text"
                defaultValue="Owner / Operasional"
                placeholder="Owner / Direktur / Operasional"
              />
            </label>
            <label className="field">
              <span>Nomor KTP (NIK 16 Digit) *</span>
              <input
                name="pic_ktp_number"
                type="text"
                required
                minLength={12}
                placeholder="Contoh: 1271012304880001"
              />
            </label>
          </div>
        )}

        <div className="two">
          <label className="auth-icon-field">
            <span>{isR2R ? 'Email Resmi / Bisnis *' : 'Alamat Email *'}</span>
            <div className="auth-input-wrap">
              <span className="auth-input-icon" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <input
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                placeholder={isR2R ? 'operasional@rentalanda.id' : 'nama@email.com'}
              />
            </div>
          </label>

          <PasswordInput
            name="password"
            label="Kata Sandi (min. 8 karakter) *"
            required
            withIcon
            autoComplete="new-password"
            placeholder="Minimal 8 karakter"
          />
        </div>

        {isR2R && (
          <label className="field">
            <span>Alamat Identitas Pribadi / Domisili PIC *</span>
            <input
              name="pic_address"
              type="text"
              required
              minLength={5}
              placeholder="Alamat lengkap sesuai KTP / domisili PIC"
            />
          </label>
        )}
      </div>

      {/* SECTION 02 & 03: KHUSUS MITRA RENTAL (R2R) */}
      {isR2R && (
        <>
          <div className="auth-reg-sec">
            <div className="auth-reg-sec-head">
              <span className="auth-reg-step">02</span>
              <div>
                <h4>Profil Usaha &amp; Legalitas Bisnis Rental</h4>
                <small>Data perusahaan/usaha yang bekerja sama dengan HIFARA.</small>
              </div>
            </div>

            <div className="two">
              <label className="field">
                <span>Nama CV / PT / Bisnis Rental *</span>
                <input
                  name="company_name"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Contoh: CV Nusantara Trans"
                />
              </label>

              <BusinessTypeSelect name="business_type" label="Bentuk Usaha" defaultValue="CV" required />
            </div>

            <div className="two">
              <label className="field">
                <span>Alamat Lengkap Kantor / Garasi *</span>
                <input
                  name="office_address"
                  type="text"
                  required
                  minLength={5}
                  placeholder="Jl. Contoh No. 88, Kecamatan..."
                />
              </label>

              <label className="field">
                <span>Kota / Domisili Usaha</span>
                <input name="city" type="text" placeholder="Contoh: Medan / Deli Serdang" />
              </label>
            </div>

            <div className="two">
              <label className="field">
                <span>Nomor NPWP (Opsional)</span>
                <input name="npwp_number" type="text" placeholder="09.123.456.7-123.000" />
              </label>

              <label className="field">
                <span>No. Akta / NIB CV/PT (Opsional)</span>
                <input name="deed_number" type="text" placeholder="AHU-0012345 / NIB..." />
              </label>
            </div>
          </div>

          <div className="auth-reg-sec">
            <div className="auth-reg-sec-head">
              <span className="auth-reg-step">03</span>
              <div>
                <h4>Dokumen Verifikasi (Opsional Saat Daftar)</h4>
                <small>
                  Mempercepat proses persetujuan Admin HIFARA. Bisa juga dilengkapi setelah login.
                </small>
              </div>
            </div>

            <div className="auth-reg-docs-grid">
              <FileDropPreviewField
                name="ktp_file"
                label="Foto KTP PIC / Owner"
                hint="JPG, PNG, PDF (maks. 4 MB)"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                previewTitle="Foto KTP PIC / Owner"
              />
              <FileDropPreviewField
                name="deed_file"
                label="Dokumen CV/PT atau NPWP"
                hint="Akta / NIB / NPWP (maks. 4 MB)"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                previewTitle="Dokumen Legalitas Bisnis"
              />
            </div>
          </div>
        </>
      )}

      <div className="auth-consent-box">
        <p>
          {isR2R ? (
            <>
              Dengan mendaftar sebagai <strong>Mitra Rental (R2R)</strong>, Anda menyetujui{' '}
              <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>,{' '}
              <Link href="/kebijakan-privasi">Kebijakan Privasi</Link>, serta ketentuan transaksi
              resmi rekening <strong>PT HIFARA GROUP</strong>.
            </>
          ) : (
            <>
              Dengan mendaftar, Anda menyetujui{' '}
              <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link> dan{' '}
              <Link href="/kebijakan-privasi">Kebijakan Privasi</Link>.
            </>
          )}
        </p>
        <label className="check">
          <input name="consent" type="checkbox" required />
          <span>
            {isR2R
              ? 'Saya menyatakan data usaha di atas benar & menyetujui ketentuan Kemitraan R2R.'
              : 'Saya menyetujui syarat dan kebijakan privasi.'}
          </span>
        </label>
      </div>

      <AuthSubmitButton
        label={isR2R ? 'Daftar & Ajukan Kemitraan R2R' : 'Buat Akun Pelanggan Sekarang'}
        pendingLabel={isR2R ? 'Mendaftarkan Mitra R2R...' : 'Mendaftarkan Akun...'}
      />
    </form>
  );
}
