import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { formatRupiah, formatDate } from '../../utils/format';
import { FiPlus, FiSearch, FiEye, FiCreditCard } from 'react-icons/fi';

export default function TabunganList() {
  const { tabungan } = useData();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = tabungan.filter(t =>
    t.noRekening.toLowerCase().includes(search.toLowerCase()) ||
    t.namaRekening.toLowerCase().includes(search.toLowerCase()) ||
    t.jenisProduk.toLowerCase().includes(search.toLowerCase())
  );

  const totalSaldo = filtered.reduce((s, t) => s + t.saldo, 0);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Rekening Tabungan</h1>
          <p>Total {tabungan.length} rekening · Dana Kelolaan: {formatRupiah(totalSaldo)}</p>
        </div>
        <div className="page-header-actions">
          <Link to="/tabungan/buka" id="btn-buka-rekening" className="btn btn-accent">
            <FiPlus /> Buka Rekening
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card green">
          <div className="stat-icon"><FiCreditCard /></div>
          <div className="stat-value">{tabungan.filter(t => t.status === 'Aktif').length}</div>
          <div className="stat-label">Rekening Aktif</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon">💰</div>
          <div className="stat-value">{formatRupiah(totalSaldo)}</div>
          <div className="stat-label">Total Saldo</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon">📊</div>
          <div className="stat-value">{formatRupiah(totalSaldo / (tabungan.length || 1))}</div>
          <div className="stat-label">Rata-rata Saldo</div>
        </div>
      </div>

      <div className="card">
        <div className="search-bar">
          <div className="search-input-wrapper">
            <span className="input-icon"><FiSearch /></span>
            <input
              id="search-tabungan"
              type="text"
              className="form-control"
              placeholder="Cari no. rekening, nama, atau produk..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 42 }}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>No. Rekening</th>
                <th>Nama Pemilik</th>
                <th>Produk</th>
                <th>Saldo</th>
                <th>Tgl Buka</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7}><div className="empty-state"><div className="empty-icon"><FiCreditCard /></div><h3>Tidak ada rekening</h3></div></td></tr>
              ) : (
                filtered.map(t => (
                  <tr key={t.noRekening}>
                    <td><span className="td-mono">{t.noRekening}</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, #2455a4, #f0a500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white', flexShrink: 0 }}>
                          {t.namaRekening[0]}
                        </div>
                        {t.namaRekening}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-info">{t.jenisProduk}</span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{formatRupiah(t.saldo)}</span>
                    </td>
                    <td>{formatDate(t.tglBuka)}</td>
                    <td>
                      <span className={`badge ${t.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                        {t.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-outline btn-icon btn-sm"
                        onClick={() => navigate(`/tabungan/${t.noRekening}`)}
                        title="Detail"
                      >
                        <FiEye />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
