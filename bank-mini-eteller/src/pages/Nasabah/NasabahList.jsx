import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { formatDate } from '../../utils/format';
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiEye, FiUsers } from 'react-icons/fi';

export default function NasabahList() {
  const { nasabah, deleteNasabah } = useData();
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const navigate = useNavigate();

  const filtered = nasabah.filter(n =>
    n.nama.toLowerCase().includes(search.toLowerCase()) ||
    n.id.toLowerCase().includes(search.toLowerCase()) ||
    n.nik.includes(search) ||
    n.telepon.includes(search)
  );

  const handleDelete = (id) => {
    deleteNasabah(id);
    setDeleteConfirm(null);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Data Nasabah</h1>
          <p>Total {nasabah.length} nasabah terdaftar</p>
        </div>
        <div className="page-header-actions">
          <Link to="/nasabah/tambah" id="btn-tambah-nasabah" className="btn btn-accent">
            <FiPlus /> Tambah Nasabah
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="search-bar">
          <div className="search-input-wrapper">
            <span className="input-icon"><FiSearch /></span>
            <input
              id="search-nasabah"
              type="text"
              className="form-control"
              placeholder="Cari nama, ID, NIK, atau telepon..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 42 }}
            />
          </div>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {filtered.length} dari {nasabah.length} data
          </span>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID Nasabah</th>
                <th>Nama Lengkap</th>
                <th>NIK</th>
                <th>Telepon</th>
                <th>Pekerjaan</th>
                <th>Tgl Daftar</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <div className="empty-icon"><FiUsers /></div>
                      <h3>Tidak ada data nasabah</h3>
                      <p>Coba ubah kata kunci pencarian</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(n => (
                  <tr key={n.id}>
                    <td><span className="td-mono">{n.id}</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-light), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'white', flexShrink: 0 }}>
                          {n.nama[0]}
                        </div>
                        <div>
                          <p style={{ fontWeight: 600 }}>{n.nama}</p>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{n.email}</span>
                        </div>
                      </div>
                    </td>
                    <td><span className="td-mono">{n.nik}</span></td>
                    <td>{n.telepon}</td>
                    <td>{n.pekerjaan}</td>
                    <td>{formatDate(n.tglDaftar)}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          className="btn btn-outline btn-icon btn-sm"
                          onClick={() => navigate(`/nasabah/${n.id}`)}
                          title="Detail"
                        >
                          <FiEye />
                        </button>
                        <button
                          className="btn btn-outline btn-icon btn-sm"
                          onClick={() => navigate(`/nasabah/edit/${n.id}`)}
                          title="Edit"
                        >
                          <FiEdit2 />
                        </button>
                        <button
                          className="btn btn-danger btn-icon btn-sm"
                          onClick={() => setDeleteConfirm(n)}
                          title="Hapus"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: 'center' }}>
              <div className="confirm-icon danger">🗑️</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Hapus Nasabah?</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                Anda akan menghapus data <strong style={{ color: 'var(--text)' }}>{deleteConfirm.nama}</strong>.<br />
                Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setDeleteConfirm(null)}>Batal</button>
              <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm.id)}>
                <FiTrash2 /> Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
