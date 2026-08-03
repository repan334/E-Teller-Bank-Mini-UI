import React, { useState } from 'react';
import { FiUsers, FiPlus, FiEdit2, FiTrash2, FiShield } from 'react-icons/fi';

const defaultUsers = [
  { id: 1, nama: 'Administrator', username: 'admin', role: 'admin', status: 'Aktif', tglBuat: '2024-01-01' },
  { id: 2, nama: 'Teller 01', username: 'teller01', role: 'teller', status: 'Aktif', tglBuat: '2024-01-05' },
  { id: 3, nama: 'Teller 02', username: 'teller02', role: 'teller', status: 'Aktif', tglBuat: '2024-01-05' },
];

export default function ManajemenUser() {
  const [users, setUsers] = useState(defaultUsers);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nama: '', username: '', password: '', role: 'teller' });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    const newUser = { ...form, id: Date.now(), status: 'Aktif', tglBuat: new Date().toISOString().split('T')[0] };
    setUsers(p => [...p, newUser]);
    setForm({ nama: '', username: '', password: '', role: 'teller' });
    setShowForm(false);
  };

  const toggleStatus = (id) => {
    setUsers(p => p.map(u => u.id === id ? { ...u, status: u.status === 'Aktif' ? 'Nonaktif' : 'Aktif' } : u));
  };

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Manajemen User</h1>
          <p>Kelola akun teller dan administrator sistem</p>
        </div>
        <button className="btn btn-accent" onClick={() => setShowForm(true)}>
          <FiPlus /> Tambah User
        </button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Username</th>
                <th>Role</th>
                <th>Status</th>
                <th>Tgl Dibuat</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: u.role === 'admin' ? 'linear-gradient(135deg, #f0a500, #d4920a)' : 'linear-gradient(135deg, #2455a4, #1a3a5c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'white', flexShrink: 0 }}>
                        {u.nama[0]}
                      </div>
                      <span style={{ fontWeight: 600 }}>{u.nama}</span>
                    </div>
                  </td>
                  <td><span className="td-mono">{u.username}</span></td>
                  <td>
                    <span className={`badge ${u.role === 'admin' ? 'badge-accent' : 'badge-info'}`}>
                      {u.role === 'admin' ? '🛡️ Admin' : '👤 Teller'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${u.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td>{u.tglBuat}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        className={`btn btn-sm ${u.status === 'Aktif' ? 'btn-outline' : 'btn-success'}`}
                        onClick={() => toggleStatus(u.id)}
                        style={{ fontSize: 11 }}
                      >
                        {u.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                      </button>
                      {u.id !== 1 && (
                        <button className="btn btn-danger btn-icon btn-sm" onClick={() => setDeleteTarget(u)}>
                          <FiTrash2 />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">➕ Tambah User Baru</h3>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form onSubmit={handleAdd}>
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label>Nama Lengkap</label>
                <input type="text" className="form-control" value={form.nama} onChange={set('nama')} required />
              </div>
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label>Username</label>
                <input type="text" className="form-control" value={form.username} onChange={set('username')} required />
              </div>
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label>Password</label>
                <input type="password" className="form-control" value={form.password} onChange={set('password')} required minLength={6} />
              </div>
              <div className="form-group" style={{ marginBottom: 20 }}>
                <label>Role</label>
                <select className="form-control" value={form.role} onChange={set('role')}>
                  <option value="teller">Teller</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Batal</button>
                <button type="submit" className="btn btn-accent"><FiPlus /> Tambah</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteTarget && (
        <div className="modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ textAlign: 'center' }}>
            <div className="confirm-icon danger">🗑️</div>
            <h3 style={{ marginBottom: 8 }}>Hapus User?</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              Hapus akun <strong style={{ color: 'var(--text)' }}>{deleteTarget.nama}</strong>?
            </p>
            <div className="modal-footer" style={{ justifyContent: 'center' }}>
              <button className="btn btn-outline" onClick={() => setDeleteTarget(null)}>Batal</button>
              <button className="btn btn-danger" onClick={() => { setUsers(p => p.filter(u => u.id !== deleteTarget.id)); setDeleteTarget(null); }}>Hapus</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
