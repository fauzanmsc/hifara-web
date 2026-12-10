'use client';
import { useState } from 'react';

export default function PasswordInput({
  name = 'password',
  label = 'Kata sandi (minimal 8 karakter)',
  required = true,
  placeholder = '••••••••',
}: {
  name?: string;
  label?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const [show, setShow] = useState(false);

  return (
    <label className="pw-field">
      <span>{label}</span>
      <div className="pw-input-wrap">
        <input
          name={name}
          type={show ? 'text' : 'password'}
          required={required}
          placeholder={placeholder}
          autoComplete="current-password"
        />
        <button
          type="button"
          className="pw-toggle-btn"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
          title={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
        >
          {show ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
              <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
              <line x1="1" y1="1" x2="23" y2="23" />
              <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>
    </label>
  );
}
