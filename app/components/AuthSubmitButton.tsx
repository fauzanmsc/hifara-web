'use client';
import { useFormStatus } from 'react-dom';

export default function AuthSubmitButton({
  label,
  pendingLabel = 'Memproses…',
}: {
  label: string;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="btn gold btn-shine auth-submit-btn"
      disabled={pending}
      aria-busy={pending}
    >
      {pending ? (
        <>
          <span className="auth-btn-spinner" aria-hidden="true" />
          <span>{pendingLabel}</span>
        </>
      ) : (
        <>
          <span>{label}</span>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="auth-btn-arrow"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </>
      )}
    </button>
  );
}
