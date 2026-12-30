'use client';

import { useFormStatus } from 'react-dom';
import FileDropPreviewField from './FileDropPreviewField';
import type { R2RPartnerRecord } from '../../lib/r2r';

function SubmitR2RBtn({ isResubmit }: { isResubmit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine r2r-submit-btn" disabled={pending}>
      {pending
        ? 'Mengirim Pengajuan Kemitraan...'
        : isResubmit
        ? 'Kirim Ulang Pengajuan Kemitraan R2R'
        : 'Ajukan Kemitraan R2R Sekarang'}
    </button>
  );
}

export default function R2RApplicationForm({
  action,
  defaultName = '',
  defaultPhone = '',
  defaultEmail = '',
  existing = null,
  backPath = '/kemitraan-r2r',
}: {
  action: (formData: FormData) => void | Promise<void>;
  defaultName?: string;
  defaultPhone?: string;
  defaultEmail?: string;
  existing?: R2RPartnerRecord | null;
  backPath?: string;
}) {
  return (
    <form className="r2r-apply-form" action={action}>
      <input type="hidden" name="mode" value="r2r_apply" />
      <input type="hidden" name="back" value={backPath} />
      <input type="hidden" name="existing_ktp_url" value={existing?.ktpUrl || ''} />
      <input type="hidden" name="existing_pic_photo_url" value={existing?.picPhotoUrl || ''} />
      <input type="hidden" name="existing_npwp_url" value={existing?.npwpUrl || ''} />
      <input type="hidden" name="existing_deed_url" value={existing?.deedUrl || ''} />

      <div className="r2r-form-section">
        <div className="r2r-form-sec-head">
          <span className="r2r-step-num">01</span>
          <div>
            <h4>Data Diri Penanggung Jawab (PIC)</h4>
            <small>Identitas penanggung jawab yang mewakili usaha rental Anda.</small>
          </div>
        </div>

        <div className="r2r-grid-2">
          <label className="r2r-field">
            <span>Nama Lengkap PIC *</span>
            <input
              type="text"
              name="pic_name"
              defaultValue={existing?.picName || defaultName}
              placeholder="Contoh: Budi Santoso"
              required
              minLength={2}
            />
          </label>

          <label className="r2r-field">
            <span>Jabatan / Peran</span>
            <input
              type="text"
              name="pic_position"
              defaultValue={existing?.picPosition || 'Owner / Operasional'}
              placeholder="Owner / Direktur / Manager Operasional"
            />
          </label>

          <label className="r2r-field">
            <span>Nomor WhatsApp Aktif *</span>
            <input
              type="tel"
              name="pic_phone"
              defaultValue={existing?.picPhone || defaultPhone}
              placeholder="Contoh: 0812xxxxxxxx"
              required
              minLength={8}
            />
          </label>

          <label className="r2r-field">
            <span>Nomor KTP (NIK 16 Digit) *</span>
            <input
              type="text"
              name="pic_ktp_number"
              defaultValue={existing?.picKtpNumber || ''}
              placeholder="Contoh: 1271012304880001"
              required
              minLength={12}
            />
          </label>

          <label className="r2r-field">
            <span>Email Resmi *</span>
            <input
              type="email"
              name="pic_email"
              defaultValue={existing?.picEmail || defaultEmail}
              placeholder="operasional@rentalanda.com"
              required
            />
          </label>

          <label className="r2r-field r2r-span-2">
            <span>Alamat Identitas Pribadi / Domisili PIC *</span>
            <input
              type="text"
              name="pic_address"
              defaultValue={existing?.picAddress || ''}
              placeholder="Alamat lengkap sesuai KTP / domisili PIC"
              required
              minLength={5}
            />
          </label>
        </div>

        <div className="r2r-doc-upload-grid">
          <FileDropPreviewField
            name="pic_photo_file"
            label="Foto PIC / Owner"
            hint="Foto diri jelas PIC/Owner (JPG/PNG/WEBP maks. 4 MB)"
            accept="image/jpeg,image/png,image/webp"
            existingUrl={existing?.picPhotoUrl || ''}
            previewTitle="Foto PIC / Owner"
          />

          <FileDropPreviewField
            name="ktp_file"
            label="Foto KTP PIC / Owner"
            hint="JPG, PNG, WEBP, atau PDF (maks. 4 MB)"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            existingUrl={existing?.ktpUrl || ''}
            previewTitle="Foto KTP PIC / Owner"
          />
        </div>
      </div>

      <div className="r2r-form-section">
        <div className="r2r-form-sec-head">
          <span className="r2r-step-num">02</span>
          <div>
            <h4>Data Usaha / CV / PT / Bisnis Rental</h4>
            <small>Data perusahaan/usaha yang melakukan kerja sama penyewaan unit dengan HIFARA.</small>
          </div>
        </div>

        <div className="r2r-grid-2">
          <label className="r2r-field">
            <span>Nama CV / PT / Bisnis Rental *</span>
            <input
              type="text"
              name="company_name"
              defaultValue={existing?.companyName || ''}
              placeholder="Contoh: CV Nusantara Trans / PT Jaya Rent Car"
              required
              minLength={2}
            />
          </label>

          <label className="r2r-field">
            <span>Bentuk Usaha *</span>
            <select name="business_type" defaultValue={existing?.businessType || 'CV'} required>
              <option value="CV">CV (Commanditaire Vennootschap)</option>
              <option value="PT">PT (Perseroan Terbatas)</option>
              <option value="Usaha Rental">Usaha Rental / Travel</option>
              <option value="Perorangan">Perorangan / Pemilik Armada</option>
            </select>
          </label>

          <label className="r2r-field r2r-span-2">
            <span>Alamat Lengkap Kantor / Garasi *</span>
            <input
              type="text"
              name="office_address"
              defaultValue={existing?.officeAddress || ''}
              placeholder="Jl. Contoh No. 123, Kecamatan..."
              required
              minLength={5}
            />
          </label>

          <label className="r2r-field">
            <span>Kota / Domisili</span>
            <input
              type="text"
              name="city"
              defaultValue={existing?.city || ''}
              placeholder="Contoh: Medan / Deli Serdang"
            />
          </label>

          <label className="r2r-field">
            <span>Nomor NPWP Perusahaan / Pemilik</span>
            <input
              type="text"
              name="npwp_number"
              defaultValue={existing?.npwpNumber || ''}
              placeholder="Contoh: 09.123.456.7-123.000"
            />
          </label>

          <label className="r2r-field">
            <span>Nomor Akta / NIB / SK Pendirian CV/PT</span>
            <input
              type="text"
              name="deed_number"
              defaultValue={existing?.deedNumber || ''}
              placeholder="Contoh: AHU-0012345 / NIB 1234567890"
            />
          </label>

          <label className="r2r-field r2r-span-2">
            <span>Catatan Kebutuhan Unit (Opsional)</span>
            <input
              type="text"
              name="notes"
              defaultValue={existing?.notes || ''}
              placeholder="Misal: rutin butuh Alphard & Hiace untuk tamu VIP"
            />
          </label>
        </div>

        <div className="r2r-doc-upload-grid">
          <FileDropPreviewField
            name="npwp_file"
            label="Dokumen / Foto NPWP"
            hint="JPG, PNG, WEBP, atau PDF (maks. 4 MB)"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            existingUrl={existing?.npwpUrl || ''}
            previewTitle="Dokumen NPWP"
          />

          <FileDropPreviewField
            name="deed_file"
            label="Dokumen Pendirian CV / PT (Akta / NIB)"
            hint="JPG, PNG, WEBP, atau PDF (maks. 4 MB)"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            existingUrl={existing?.deedUrl || ''}
            previewTitle="Dokumen Pendirian CV / PT"
          />
        </div>
      </div>

      <label className="r2r-consent">
        <input type="checkbox" name="consent" value="on" required />
        <span>
          Saya menyatakan data di atas benar dan menyetujui ketentuan Kemitraan R2R serta Payment
          Terms resmi <strong>PT HIFARA GROUP</strong> (transaksi di luar rekening resmi PT HIFARA
          GROUP dianggap tidak sah).
        </span>
      </label>

      <SubmitR2RBtn isResubmit={existing?.status === 'rejected'} />
    </form>
  );
}
