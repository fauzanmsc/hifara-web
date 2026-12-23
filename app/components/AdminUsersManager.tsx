'use client';
import { useMemo, useState } from 'react';
import PasswordInput from './PasswordInput';
import WhatsAppIcon from './WhatsAppIcon';

export type ManagedUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'admin' | 'customer';
  isMaster: boolean;
  avatarUrl: string;
  emailConfirmed: boolean;
  createdLabel: string;
};

function getInitials(name: string, email: string) {
  const src = name.trim() || email.trim() || 'HF';
  return src
    .split(/[\s@]+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

export default function AdminUsersManager({
  users,
  currentUserId,
  migrationReady,
  action,
}: {
  users: ManagedUser[];
  currentUserId: string;
  migrationReady: boolean;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [tab, setTab] = useState<'all' | 'admin' | 'customer'>('all');
  const [query, setQuery] = useState('');
  const [creating, setCreating] = useState(false);
  const [previewUser, setPreviewUser] = useState<ManagedUser | null>(null);
  const [editUser, setEditUser] = useState<ManagedUser | null>(null);
  const [deleteUser, setDeleteUser] = useState<ManagedUser | null>(null);

  const stats = useMemo(() => {
    const masters = users.filter((u) => u.isMaster).length;
    const admins = users.filter((u) => u.role === 'admin').length;
    const customers = users.filter((u) => u.role !== 'admin').length;
    return [
      { label: 'Total Pengguna', value: String(users.length), accent: '#f0cf70' },
      { label: 'Admin Master', value: String(masters), accent: '#f59e0b' },
      { label: 'Total Admin', value: String(admins), accent: '#38bdf8' },
      { label: 'Pelanggan Terdaftar', value: String(customers), accent: '#34d399' },
    ];
  }, [users]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      if (tab === 'admin' && u.role !== 'admin') return false;
      if (tab === 'customer' && u.role !== 'customer') return false;
      if (!q) return true;
      return `${u.name} ${u.email} ${u.phone} ${u.role} ${u.isMaster ? 'master' : ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [users, tab, query]);

  return (
    <div className="crud-manager">
      {!migrationReady && (
        <div className="card user-migration-banner">
          <div>
            <strong>Migrasi Database Diperlukan untuk CRUD Pengguna Penuh</strong>
            <p style={{ margin: '4px 0 0', fontSize: 13 }}>
              Jalankan file <code>supabase/migrations/005_admin_user_management.sql</code> di
              Supabase SQL Editor agar fitur tambah pengguna, edit hak akses, reset kata sandi, dan
              proteksi Admin Master aktif penuh.
            </p>
          </div>
        </div>
      )}

      {/* KPI Strip */}
      <div className="admin-mini-stats">
        {stats.map((st) => (
          <div className="dash-card admin-mini-stat" key={st.label}>
            <small>{st.label}</small>
            <strong style={{ color: st.accent }}>{st.value}</strong>
          </div>
        ))}
      </div>

      {/* Filter & Search Toolbar */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter peran pengguna">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'all'}
              className={`crud-tab-btn ${tab === 'all' ? 'active' : ''}`}
              onClick={() => setTab('all')}
            >
              Semua ({users.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'admin'}
              className={`crud-tab-btn ${tab === 'admin' ? 'active' : ''}`}
              onClick={() => setTab('admin')}
            >
              Admin ({users.filter((u) => u.role === 'admin').length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'customer'}
              className={`crud-tab-btn ${tab === 'customer' ? 'active' : ''}`}
              onClick={() => setTab('customer')}
            >
              Pelanggan ({users.filter((u) => u.role === 'customer').length})
            </button>
          </div>

          <div className="crud-toolbar-right">
            <div className="crud-search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama, email, WhatsApp..."
                aria-label="Cari pengguna"
              />
            </div>

            <button type="button" className="btn gold btn-shine" onClick={() => setCreating(true)}>
              + Tambah Pengguna
            </button>
          </div>
        </div>
      </div>

      {/* Data Table */}
      {filtered.length ? (
        <div className="tablebox crud-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Pengguna</th>
                <th>WhatsApp</th>
                <th>Peran &amp; Hak Akses</th>
                <th>Terdaftar</th>
                <th style={{ width: 154, textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => {
                const isSelf = u.id === currentUserId;
                const cleanWa = (u.phone || '').replace(/\D/g, '');
                const waNumber = cleanWa.startsWith('0') ? '62' + cleanWa.slice(1) : cleanWa;
                const canDelete = !u.isMaster && !isSelf;

                return (
                  <tr key={u.id}>
                    <td>
                      <div className="slot-fleet-cell">
                        {u.avatarUrl ? (
                          <img src={u.avatarUrl} alt={u.name} className="user-row-avatar" />
                        ) : (
                          <div className={`crew-avatar-badge ${u.isMaster ? 'is-master' : ''}`}>
                            {getInitials(u.name, u.email)}
                          </div>
                        )}
                        <div>
                          <div className="crud-row-meta" style={{ marginTop: 0 }}>
                            <strong className="crud-row-title">{u.name || 'Tanpa Nama'}</strong>
                            {isSelf && (
                              <span className="cms-cat-pill" style={{ borderColor: '#34d399', color: '#34d399' }}>
                                Anda
                              </span>
                            )}
                          </div>
                          <div className="crud-row-sub">
                            {u.email || 'Jalankan migrasi 005 untuk melihat email'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {waNumber ? (
                        <a
                          href={`https://wa.me/${waNumber}`}
                          target="_blank"
                          rel="noreferrer"
                          className="crew-wa-link"
                        >
                          <WhatsAppIcon size={13} />
                          <span>{u.phone}</span>
                        </a>
                      ) : (
                        <span className="crud-row-sub">—</span>
                      )}
                    </td>
                    <td>
                      {u.isMaster ? (
                        <span className="user-role-pill is-master">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                          </svg>
                          Admin Master
                        </span>
                      ) : u.role === 'admin' ? (
                        <span className="user-role-pill is-admin">Admin Pengelola</span>
                      ) : (
                        <span className="user-role-pill is-customer">Pelanggan</span>
                      )}
                    </td>
                    <td>{u.createdLabel}</td>
                    <td>
                      <div className="crud-row-actions">
                        <button
                          type="button"
                          className="crud-act-btn act-view"
                          title="Preview Detail"
                          aria-label="Preview Detail"
                          onClick={() => setPreviewUser(u)}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          className="crud-act-btn act-edit"
                          title="Edit Pengguna"
                          aria-label="Edit Pengguna"
                          onClick={() => setEditUser(u)}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>

                        {canDelete ? (
                          <button
                            type="button"
                            className="crud-act-btn act-del"
                            title="Hapus Pengguna"
                            aria-label="Hapus Pengguna"
                            onClick={() => setDeleteUser(u)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 6h18" />
                              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            </svg>
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="crud-act-btn act-locked"
                            disabled
                            title={
                              u.isMaster
                                ? 'Admin Master dilindungi & tidak dapat dihapus'
                                : 'Akun yang sedang dipakai tidak dapat dihapus'
                            }
                            aria-label="Akun dilindungi"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="blank">Tidak ada pengguna yang cocok dengan filter pencarian.</div>
      )}

      {/* Preview Modal */}
      {previewUser && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewUser(null);
          }}
        >
          <div className="modal-card modal-crud-dark">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup detail"
              onClick={() => setPreviewUser(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="eyebrow">Detail Akun Pengguna</span>
            <h3>{previewUser.name || 'Pengguna HIFARA'}</h3>
            <p className="crud-modal-sub">{previewUser.email || '—'}</p>

            <div className="crud-preview-grid">
              <div className="crud-preview-item">
                <small>Hak Akses</small>
                <strong>
                  {previewUser.isMaster
                    ? 'Admin Master (Dilindungi)'
                    : previewUser.role === 'admin'
                    ? 'Admin Pengelola'
                    : 'Pelanggan'}
                </strong>
              </div>
              <div className="crud-preview-item">
                <small>WhatsApp</small>
                <div>{previewUser.phone || '—'}</div>
              </div>
              <div className="crud-preview-item">
                <small>Status Email</small>
                <div>{previewUser.emailConfirmed ? 'Terverifikasi' : 'Belum terverifikasi'}</div>
              </div>
              <div className="crud-preview-item">
                <small>Tanggal Daftar</small>
                <div>{previewUser.createdLabel}</div>
              </div>
            </div>

            <div className="modal-actions modal-actions-row" style={{ marginTop: 20 }}>
              <button
                type="button"
                className="btn gold"
                onClick={() => {
                  const target = previewUser;
                  setPreviewUser(null);
                  setEditUser(target);
                }}
              >
                Edit Pengguna
              </button>
              <button type="button" className="btn light" onClick={() => setPreviewUser(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create User Modal */}
      {creating && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCreating(false);
          }}
        >
          <div className="modal-card modal-crud-dark modal-crud-form">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup form tambah"
              onClick={() => setCreating(false)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="eyebrow">Tambah Akun Baru</span>
            <h3>Tambah Pengguna Dashboard</h3>
            <p className="crud-modal-sub">
              Akun langsung aktif &amp; terverifikasi sehingga bisa segera login ke HIFARA.
            </p>

            <form action={action} className="form">
              <input type="hidden" name="mode" value="user_create" />
              <div className="admin-form-grid">
                <label>
                  Nama Lengkap
                  <input name="name" type="text" required placeholder="Contoh: Rina Sari" />
                </label>
                <label>
                  No. WhatsApp
                  <input name="phone" type="tel" placeholder="Contoh: 0812xxxxxxxx" />
                </label>
                <label>
                  Email Login
                  <input name="email" type="email" required placeholder="nama@hifara.id" />
                </label>
                <label>
                  Peran / Hak Akses
                  <select name="role" defaultValue="customer">
                    <option value="customer">Pelanggan</option>
                    <option value="admin">Admin Pengelola</option>
                  </select>
                </label>
                <div className="field-span-2">
                  <PasswordInput
                    name="password"
                    label="Kata Sandi Awal (Minimal 8 karakter)"
                    placeholder="Minimal 8 karakter"
                    required
                  />
                </div>
              </div>

              <div className="modal-actions modal-actions-row" style={{ marginTop: 20 }}>
                <button type="button" className="btn light" onClick={() => setCreating(false)}>
                  Batal
                </button>
                <button type="submit" className="btn gold btn-shine">
                  + Buat Akun Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editUser && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditUser(null);
          }}
        >
          <div className="modal-card modal-crud-dark modal-crud-form">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup form edit"
              onClick={() => setEditUser(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="eyebrow">Perbarui Akun</span>
            <h3>Edit Pengguna: {editUser.name}</h3>
            <p className="crud-modal-sub">{editUser.email || '—'}</p>

            <form action={action} className="form">
              <input type="hidden" name="mode" value="user_update" />
              <input type="hidden" name="id" value={editUser.id} />

              <div className="admin-form-grid">
                <label>
                  Nama Lengkap
                  <input name="name" type="text" required defaultValue={editUser.name} />
                </label>
                <label>
                  No. WhatsApp
                  <input name="phone" type="tel" defaultValue={editUser.phone} placeholder="0812xxxxxxxx" />
                </label>
                <div className="field-span-2">
                  {editUser.isMaster || editUser.id === currentUserId ? (
                    <>
                      <input type="hidden" name="role" value="admin" />
                      <label>
                        Peran / Hak Akses (Terkunci)
                        <input
                          type="text"
                          value={
                            editUser.isMaster
                              ? 'Admin Master (Hak akses permanen & tidak dapat diturunkan)'
                              : 'Admin Pengelola (Akun aktif Anda)'
                          }
                          disabled
                        />
                      </label>
                    </>
                  ) : (
                    <label>
                      Peran / Hak Akses
                      <select name="role" defaultValue={editUser.role}>
                        <option value="customer">Pelanggan</option>
                        <option value="admin">Admin Pengelola</option>
                      </select>
                    </label>
                  )}
                </div>
                <div className="field-span-2">
                  <PasswordInput
                    name="password"
                    label="Reset Kata Sandi Baru (Opsional — kosongkan jika tidak diubah)"
                    placeholder="Kosongkan jika tetap menggunakan sandi lama"
                  />
                </div>
              </div>

              <div className="modal-actions modal-actions-row" style={{ marginTop: 20 }}>
                <button type="button" className="btn light" onClick={() => setEditUser(null)}>
                  Batal
                </button>
                <button type="submit" className="btn gold btn-shine">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal (Non-Master only) */}
      {deleteUser && !deleteUser.isMaster && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteUser(null);
          }}
        >
          <div className="modal-card modal-alert tone-warning">
            <div className="modal-icon" aria-hidden="true">!</div>
            <h3>Hapus Akun Pengguna?</h3>
            <p className="modal-text">
              Akun <strong>{deleteUser.name}</strong> ({deleteUser.email || deleteUser.role}) akan
              dihapus permanen dari sistem autentikasi dan tidak bisa login lagi.
            </p>
            <form action={action} className="modal-actions modal-actions-row">
              <input type="hidden" name="mode" value="user_delete" />
              <input type="hidden" name="id" value={deleteUser.id} />
              <button type="button" className="btn light" onClick={() => setDeleteUser(null)}>
                Batal
              </button>
              <button type="submit" className="btn danger">
                Ya, Hapus Permanen
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
