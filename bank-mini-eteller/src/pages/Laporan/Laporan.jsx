import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { formatRupiah, formatDateTime } from '../../utils/format';
import { FiDownload, FiPrinter, FiFilter } from 'react-icons/fi';

export default function Laporan() {
  const { transaksi, tabungan } = useData();
  const [filterJenis, setFilterJenis] = useState('');
  const [filterRek, setFilterRek] = useState('');
  const [filterTgl, setFilterTgl] = useState('');
  const [tab, setTab] = useState('transaksi');

  const filtered = [...transaksi].reverse().filter(t => {
    const matchJenis = !filterJenis || t.jenis === filterJenis;
    const matchRek = !filterRek || t.noRekening === filterRek;
    const matchTgl = !filterTgl || t.tgl.startsWith(filterTgl);
    return matchJenis && matchRek && matchTgl;
  });

  const totalSetor = filtered.filter(t => t.jenis.includes('Setor')).reduce((s, t) => s + t.jumlah, 0);
  const totalTarik = filtered.filter(t => t.jenis.includes('Tarik')).reduce((s, t) => s + t.jumlah, 0);
  const totalTransfer = filtered.filter(t => t.jenis.includes('Transfer')).reduce((s, t) => s + t.jumlah, 0);

  const jenisColors = {
    'Setor Tunai': 'badge-success',
    'Setor Awal': 'badge-success',
    'Tarik Tunai': 'badge-danger',
    'Transfer': 'badge-info',
    'Transfer Keluar': 'badge-danger',
    'Transfer Masuk': 'badge-success',
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Laporan Transaksi</h1>
          <p>Riwayat dan laporan semua transaksi bank</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline" onClick={() => window.print()}>
            <FiPrinter /> Cetak
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card blue">
          <div className="stat-icon">📋</div>
          <div className="stat-value">{filtered.length}</div>
          <div className="stat-label">Total Transaksi</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon">⬇️</div>
          <div className="stat-value">{formatRupiah(totalSetor)}</div>
          <div className="stat-label">Total Setor</div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon">⬆️</div>
          <div className="stat-value">{formatRupiah(totalTarik)}</div>
          <div className="stat-label">Total Tarik</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon">🔄</div>
          <div className="stat-value">{formatRupiah(totalTransfer)}</div>
          <div className="stat-label">Total Transfer</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab-btn ${tab === 'transaksi' ? 'active' : ''}`} onClick={() => setTab('transaksi')}>
          📋 Riwayat Transaksi
        </button>
        <button className={`tab-btn ${tab === 'rekening' ? 'active' : ''}`} onClick={() => setTab('rekening')}>
          💳 Posisi Rekening
        </button>
      </div>

      {tab === 'transaksi' && (
        <div className="card">
          {/* Filter */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20, padding: '14px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: 13, fontWeight: 600 }}>
              <FiFilter /> Filter:
            </div>
            <select className="form-control" style={{ maxWidth: 200 }} value={filterJenis} onChange={e => setFilterJenis(e.target.value)}>
              <option value="">Semua Jenis</option>
              <option value="Setor Tunai">Setor Tunai</option>
              <option value="Setor Awal">Setor Awal</option>
              <option value="Tarik Tunai">Tarik Tunai</option>
              <option value="Transfer Keluar">Transfer Keluar</option>
              <option value="Transfer Masuk">Transfer Masuk</option>
            </select>
            <select className="form-control" style={{ maxWidth: 240 }} value={filterRek} onChange={e => setFilterRek(e.target.value)}>
              <option value="">Semua Rekening</option>
              {tabungan.map(t => <option key={t.noRekening} value={t.noRekening}>{t.noRekening} - {t.namaRekening}</option>)}
            </select>
            <input type="date" className="form-control" style={{ maxWidth: 180 }} value={filterTgl} onChange={e => setFilterTgl(e.target.value)} />
            {(filterJenis || filterRek || filterTgl) && (
              <button className="btn btn-outline btn-sm" onClick={() => { setFilterJenis(''); setFilterRek(''); setFilterTgl(''); }}>
                ✕ Reset
              </button>
            )}
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID Transaksi</th>
                  <th>Tanggal & Waktu</th>
                  <th>No. Rekening</th>
                  <th>Nama</th>
                  <th>Jenis</th>
                  <th>Jumlah</th>
                  <th>Saldo Akhir</th>
                  <th>Teller</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={8}><div className="empty-state"><div className="empty-icon">📋</div><h3>Tidak ada transaksi</h3></div></td></tr>
                ) : (
                  filtered.map(t => (
                    <tr key={t.id}>
                      <td><span className="td-mono">{t.id}</span></td>
                      <td style={{ fontSize: 12 }}>{formatDateTime(t.tgl)}</td>
                      <td><span className="td-mono" style={{ fontSize: 12 }}>{t.noRekening}</span></td>
                      <td>{t.namaRekening}</td>
                      <td><span className={`badge ${jenisColors[t.jenis] || 'badge-accent'}`}>{t.jenis}</span></td>
                      <td>
                        <span style={{ fontWeight: 700, color: t.jenis.includes('Setor') || t.jenis === 'Transfer Masuk' ? 'var(--success)' : 'var(--danger)' }}>
                          {t.jenis.includes('Setor') || t.jenis === 'Transfer Masuk' ? '+' : '-'}{formatRupiah(t.jumlah)}
                        </span>
                      </td>
                      <td style={{ color: 'var(--accent)', fontWeight: 600 }}>{formatRupiah(t.saldoAkhir)}</td>
                      <td><span className="badge badge-accent">{t.teller}</span></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'rekening' && (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>No. Rekening</th>
                  <th>Nama Pemilik</th>
                  <th>Jenis Produk</th>
                  <th>Tgl Buka</th>
                  <th>Status</th>
                  <th>Saldo</th>
                </tr>
              </thead>
              <tbody>
                {tabungan.map(t => (
                  <tr key={t.noRekening}>
                    <td><span className="td-mono">{t.noRekening}</span></td>
                    <td>{t.namaRekening}</td>
                    <td><span className="badge badge-info">{t.jenisProduk}</span></td>
                    <td style={{ fontSize: 13 }}>{t.tglBuka}</td>
                    <td><span className={`badge ${t.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>{t.status}</span></td>
                    <td style={{ fontWeight: 700, color: 'var(--accent)' }}>{formatRupiah(t.saldo)}</td>
                  </tr>
                ))}
                <tr style={{ background: 'rgba(240,165,0,0.06)', fontWeight: 700 }}>
                  <td colSpan={5} style={{ textAlign: 'right', color: 'var(--text)' }}>TOTAL DANA KELOLAAN</td>
                  <td style={{ color: 'var(--accent)', fontSize: 16 }}>{formatRupiah(tabungan.reduce((s, t) => s + t.saldo, 0))}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
