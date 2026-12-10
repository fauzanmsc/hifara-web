'use client';
import { useEffect, useState } from 'react';

export default function FloatingWhatsApp({
  phone,
  adminAvatar = '/images/avatar-admin.jpg',
}: {
  phone?: string;
  adminAvatar?: string;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('Toyota Alphard HEV Executive Lounge');
  const [msg, setMsg] = useState('');

  const cleanPhone = phone && /^62\d{7,14}$/.test(phone) ? phone : '6281242099798';

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      `Halo Admin HIFARA Medan,`,
      name ? `Nama saya *${name.trim()}*.` : '',
      `Saya tertarik dengan armada: *${unit}*.`,
      msg.trim() ? `Pesan: ${msg.trim()}` : 'Mohon informasi ketersediaan dan tarif terbaiknya.',
    ].filter(Boolean);
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setOpen(false);
  }

  return (
    <div className="wa-float-root no-print">
      {open && (
        <div className="wa-chat-panel" role="dialog" aria-label="Chat Admin HIFARA via WhatsApp">
          <div className="wa-chat-head">
            <div className="wa-admin-id">
              <div className="wa-avatar-wrap">
                <img src={adminAvatar} alt="Admin HIFARA Medan" />
                <span className="wa-online-dot" aria-hidden="true" />
              </div>
              <div>
                <strong>Concierge Admin HIFARA</strong>
                <small>
                  <span className="wa-status-pulse" /> Online · Medan &amp; Kualanamu
                </small>
              </div>
            </div>
            <button
              type="button"
              className="wa-close"
              aria-label="Tutup chat WhatsApp"
              onClick={() => setOpen(false)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="wa-chat-body">
            <div className="wa-bubble">
              <p>
                Halo! Selamat datang di <strong>HIFARA Medan</strong>. Ada yang bisa kami bantu
                untuk sewa <strong>Alphard</strong>, <strong>Hiace Premio</strong>, atau transfer
                Bandara Kualanamu?
              </p>
              <span>Admin Online · Balas cepat</span>
            </div>

            <form className="wa-form" onSubmit={handleSend}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama Anda"
                required
              />
              <select value={unit} onChange={(e) => setUnit(e.target.value)} aria-label="Pilih armada">
                <option value="Toyota Alphard HEV Executive Lounge">Toyota Alphard HEV Executive</option>
                <option value="Toyota Alphard 2.5 G Pearl Edition">Toyota Alphard 2.5 G Pearl</option>
                <option value="Toyota Hiace Premio Luxury VIP (9 Seat)">Hiace Premio Luxury VIP (9 Seat)</option>
                <option value="Toyota Hiace Premio Executive (12 Seat)">Hiace Premio Executive (12 Seat)</option>
                <option value="Paket Korporat / Wedding / Danau Toba">Paket Korporat / Wedding / Toba</option>
              </select>
              <textarea
                rows={2}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Tanggal, rute (mis. Kualanamu / Berastagi / Danau Toba)..."
              />
              <button type="submit" className="wa-send-btn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.48h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.4Zm-8.46 18.33h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.85-9.94 9.85Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>Kirim Chat WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`wa-fab ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Chat Admin HIFARA via WhatsApp"
        aria-expanded={open}
      >
        <span className="wa-fab-avatar">
          <img src={adminAvatar} alt="Admin Online" />
          <span className="wa-online-dot" />
        </span>
        <span className="wa-fab-text">
          <small>Online · Medan</small>
          <strong>Chat Admin WA</strong>
        </span>
        <span className="wa-fab-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.48h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.4Zm-8.46 18.33h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.85-9.94 9.85Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
          </svg>
        </span>
      </button>
    </div>
  );
}
