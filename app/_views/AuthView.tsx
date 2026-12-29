import Link from "next/link";
import AlertModal from "../components/AlertModal";
import AuthSubmitButton from "../components/AuthSubmitButton";
import AuthVisualShowcase from "../components/AuthVisualShowcase";
import PasswordInput from "../components/PasswordInput";
import { authAction } from "../actions";
import { Btn, Hidden, Input, type Search, val } from "./shared";

export function AuthForm({ mode, q, notice }: { mode: string; q: Search; notice: string }) {
  const register = mode === 'register';
  const reset = mode === 'reset';
  const update = mode === 'update';
  const isAdmin = mode === 'admin';
  const isLogin = !register && !reset && !update;
  const nextVal = val(q, 'next');
  const nextSuffix = nextVal ? `?next=${encodeURIComponent(nextVal)}` : '';

  const badgeText = register
    ? 'Registrasi Pelanggan'
    : reset
    ? 'Pemulihan Akses'
    : update
    ? 'Keamanan Akun'
    : isAdmin
    ? 'Akses Administrator'
    : 'Portal Pelanggan & Admin';

  const headingLead = register
    ? 'Daftar'
    : reset
    ? 'Pulihkan'
    : update
    ? 'Atur Ulang'
    : isAdmin
    ? 'Admin'
    : 'Login';

  const headingAccent = register
    ? 'Akun Baru'
    : reset
    ? 'Kata Sandi'
    : update
    ? 'Kata Sandi'
    : 'Akses';

  const subText = register
    ? 'Buat akun untuk mengelola reservasi, invoice resmi, dan riwayat perjalanan Anda.'
    : reset
    ? 'Masukkan email terdaftar untuk menerima tautan pemulihan kata sandi.'
    : update
    ? 'Masukkan kata sandi baru minimal 8 karakter untuk mengamankan akun Anda.'
    : 'Masuk dengan email dan kata sandi Anda untuk melanjutkan ke dashboard.';

  const submitLabel = register
    ? 'Buat Akun Sekarang'
    : reset
    ? 'Kirim Tautan Pemulihan'
    : update
    ? 'Simpan Kata Sandi Baru'
    : 'Masuk ke Portal';

  const pendingLabel = register
    ? 'Mendaftarkan…'
    : reset
    ? 'Mengirim…'
    : update
    ? 'Menyimpan…'
    : 'Memverifikasi…';

  return (
    <div className="auth-portal">
      <div className="auth-ambient-orb auth-ambient-orb-1" aria-hidden="true" />
      <div className="auth-ambient-orb auth-ambient-orb-2" aria-hidden="true" />
      <div className="auth-ambient-grid" aria-hidden="true" />
      <AlertModal message={notice} />

      <div className="auth-stage">
        <AuthVisualShowcase isAdmin={isAdmin} />

        <main className="auth-panel">
          <section className="auth-card-modern" aria-labelledby="auth-heading">
            {/* Mode Switcher Pill (Masuk / Daftar) */}
            {(isLogin || register) && !isAdmin && (
              <nav className="auth-mode-switch" aria-label="Pilih mode akses">
                <Link
                  href={`/masuk${nextSuffix}`}
                  className={`auth-mode-tab ${isLogin ? 'is-active' : ''}`}
                  aria-current={isLogin ? 'page' : undefined}
                >
                  Masuk
                </Link>
                <Link
                  href={`/daftar${nextSuffix}`}
                  className={`auth-mode-tab ${register ? 'is-active' : ''}`}
                  aria-current={register ? 'page' : undefined}
                >
                  Daftar Akun
                </Link>
              </nav>
            )}

            <div className="auth-card-head">
              <span className="auth-eyebrow-pill">
                <span className="auth-eyebrow-dot" aria-hidden="true" />
                {badgeText}
              </span>
              <h2 id="auth-heading">
                {headingLead} <span className="auth-heading-accent">{headingAccent}</span>
              </h2>
              <p className="auth-sub">{subText}</p>
            </div>

            <form action={authAction} className="form auth-form">
              <Hidden name="mode" value={mode} />
              <Hidden name="next" value={nextVal} />

              {register && (
                <div className="two">
                  <Input name="name" label="Nama Lengkap" required placeholder="Nama lengkap" />
                  <Input name="phone" label="Nomor WhatsApp" type="tel" required placeholder="0812xxxxxxxx" />
                </div>
              )}

              {!update && (
                <label className="auth-icon-field">
                  <span>Alamat Email</span>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon" aria-hidden="true">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        shapeRendering="geometricPrecision"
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
                      placeholder="nama@email.com"
                    />
                  </div>
                </label>
              )}

              {!reset && (
                <PasswordInput
                  name="password"
                  label={register || update ? 'Kata Sandi (minimal 8 karakter)' : 'Kata Sandi'}
                  required
                  withIcon
                  autoComplete={register || update ? 'new-password' : 'current-password'}
                  placeholder="Masukkan kata sandi"
                  labelAction={
                    isLogin ? (
                      <Link href="/lupa-kata-sandi" className="auth-forgot-inline">
                        Lupa kata sandi?
                      </Link>
                    ) : undefined
                  }
                />
              )}

              {register && (
                <div className="auth-consent-box">
                  <p>
                    Dengan mendaftar, Anda menyetujui{' '}
                    <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link> dan{' '}
                    <Link href="/kebijakan-privasi">Kebijakan Privasi</Link>.
                  </p>
                  <Input
                    name="consent"
                    label="Saya menyetujui syarat dan kebijakan privasi."
                    type="checkbox"
                    required
                  />
                </div>
              )}

              <AuthSubmitButton label={submitLabel} pendingLabel={pendingLabel} />
            </form>

            <div className="auth-links-foot">
              {isLogin && (
                <div className="auth-foot-register">
                  <span>Belum punya akun?</span>
                  <Link href={`/daftar${nextSuffix}`} className="auth-foot-cta">
                    Daftar Sekarang →
                  </Link>
                </div>
              )}

              {register && (
                <div className="auth-foot-register">
                  <span>Sudah memiliki akun?</span>
                  <Link href={`/masuk${nextSuffix}`} className="auth-foot-cta">
                    Masuk ke Portal →
                  </Link>
                </div>
              )}

              {(reset || update) && (
                <Link href="/masuk" className="auth-secondary-back">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                  <span>Kembali ke Login Akses</span>
                </Link>
              )}

              {/* Quick Utility Bar */}
              <div className="auth-utility-row">
                <span className="auth-trust-badge">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>Koneksi Terenkripsi</span>
                </span>
                <Link href="/lacak-reservasi" className="auth-guest-track">
                  Lacak Reservasi Tamu →
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}


export function VerifyEmailView({ notice }: { notice: string }) {
  return (
    <div className="auth-portal auth-portal-single">
      <div className="auth-ambient-orb auth-ambient-orb-1" aria-hidden="true" />
      <div className="auth-ambient-grid" aria-hidden="true" />
      <AlertModal message={notice} />
      <div className="auth-card-modern auth-card-standalone" style={{ textAlign: "center" }}>
        <Link href="/" className="brand" style={{ justifyContent: "center", marginBottom: 18 }}>
          <img src="/hifara-light.svg" alt="HIFARA" className="brand-logo" />
        </Link>
        <span className="auth-eyebrow-pill" style={{ marginInline: "auto" }}>
          Verifikasi Akun · HIFARA
        </span>
        <h2>Periksa Email Anda</h2>
        <p className="auth-sub" style={{ marginBottom: 24 }}>
          Buka tautan verifikasi yang baru saja dikirim ke alamat email Anda untuk mengaktifkan
          akun HIFARA.
        </p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Btn href="/masuk" kind="gold">
            Ke Halaman Login Akses
          </Btn>
          <Btn href="/" kind="outline">
            Kembali ke Beranda
          </Btn>
        </div>
      </div>
    </div>
  );
}
