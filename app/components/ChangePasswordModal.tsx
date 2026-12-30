'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';

function SubmitPwdBtn({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine" disabled={pending || disabled}>
      {pending ? 'Menyimpan Kata Sandi...' : 'Simpan Kata Sandi Baru'}
    </button>
  );
}

export default function ChangePasswordModal({
  action,
  backPath = '/akun/profil',
  buttonLabel = 'Atur Ulang Kata Sandi',
  buttonClass = 'btn r2r-btn-soft btn-sm',
}: {
  action: (formData: FormData) => void | Promise<void>;
  backPath?: string;
  buttonLabel?: string;
  buttonClass?: string;
}) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const tooShort = password.length > 0 && password.length < 8;
  const mismatch = confirm.length > 0 && password !== confirm;
  const canSubmit = password.length >= 8 && password === confirm;

  const strength =
    password.length === 0
      ? 0
      : password.length < 8
      ? 1
      : /[A-Z]/.test(password) && /\d/.test(password) && password.length >= 10
      ? 3
      : 2;

  const strengthLabel =
    strength === 3 ? 'Kuat' : strength === 2 ? 'Cukup Baik' : strength === 1 ? 'Minimal 8 karakter' : '';

  return (
    <>
      <button type="button" className={buttonClass} onClick={() => setOpen(true)}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <span>{buttonLabel}</span>
      </button>

      {open && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Atur Ulang Kata Sandi"
          onClick={() => setOpen(false)}
        >
          <div className="modal-box r2r-pay-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">Keamanan Akun</span>
                <h3>Atur Ulang Kata Sandi Langsung</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup modal"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>

            <form action={action} className="r2r-pay-form">
              <input type="hidden" name="mode" value="change_password" />
              <input type="hidden" name="back" value={backPath} />

              <label className="r2r-field">
                <span>Kata Sandi Baru (Minimal 8 Karakter) *</span>
                <div className="pwd-input-wrap">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                    autoComplete="new-password"
                    placeholder="Masukkan kata sandi baru..."
                  />
                  <button
                    type="button"
                    className="pwd-eye-btn"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label={showPwd ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                  >
                    {showPwd ? 'Tutup' : 'Lihat'}
                  </button>
                </div>
                {strength > 0 && (
                  <div className={`pwd-strength is-lvl-${strength}`}>
                    <span className="pwd-strength-bars" aria-hidden="true">
                      <i className={strength >= 1 ? 'on' : ''} />
                      <i className={strength >= 2 ? 'on' : ''} />
                      <i className={strength >= 3 ? 'on' : ''} />
                    </span>
                    <small>{strengthLabel}</small>
                  </div>
                )}
                {tooShort && (
                  <small className="pwd-err-txt">Kata sandi minimal 8 karakter.</small>
                )}
              </label>

              <label className="r2r-field">
                <span>Ulangi Kata Sandi Baru *</span>
                <input
                  type={showPwd ? 'text' : 'password'}
                  name="confirm_password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  minLength={8}
                  required
                  autoComplete="new-password"
                  placeholder="Ketik ulang kata sandi baru..."
                />
                {mismatch && (
                  <small className="pwd-err-txt">Konfirmasi kata sandi tidak cocok.</small>
                )}
              </label>

              <div className="r2r-modal-actions">
                <button
                  type="button"
                  className="btn r2r-btn-soft"
                  onClick={() => setOpen(false)}
                >
                  Batal
                </button>
                <SubmitPwdBtn disabled={!canSubmit} />
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
