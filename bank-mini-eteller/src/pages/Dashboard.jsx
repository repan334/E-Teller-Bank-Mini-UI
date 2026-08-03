import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { formatRupiah, formatDateTime } from '../utils/format';
import {
  FiUsers, FiCreditCard, FiArrowDownCircle,
  FiArrowUpCircle, FiRepeat, FiTrendingUp
} from 'react-icons/fi';

export default function Dashboard() {
  const { nasabah, tabungan, transaksi } = useData();
  const { user } = useAuth();

  const totalSaldo = tabungan.reduce((s, t) => s + t.saldo, 0);
  const trxHariIni = transaksi.filter(t => {
    const d = new Date(t.tgl);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  });

  const recentTrx = [...transaksi].reverse().slice(0, 6);

  const stats = [
    { label: 'Total Nasabah', value: nasabah.length, icon: <FiUsers />, color: 'blue', change: '+2 bulan ini', dir: 'up' },
    { label: 'Rekening Aktif', value: tabungan.filter(t => t.status === 'Aktif').length, icon: <FiCreditCard />, color: 'green', change: '+1 minggu ini', dir: 'up' },
    { label: 'Total Dana Kelolaan', value: formatRupiah(totalSaldo), icon: <FiTrendingUp />, color: 'orange', change: '+5.2% bulan ini', dir: 'up' },
    { label: 'Transaksi Hari Ini', value: trxHariIni.length, icon: <FiRepeat />, color: 'red', change: 'transaksi', dir: 'up' },
  ];

  const quickActions = [
    { to: '/transaksi/setor', icon: <FiArrowDownCircle />, label: 'Setor Tunai', bg: 'rgba(16,185,129,0.15)', color: '#34d399' },
    { to: '/transaksi/tarik', icon: <FiArrowUpCircle />, label: 'Tarik Tunai', bg: 'rgba(239,68,68,0.15)', color: '#f87171' },
    { to: '/transaksi/transfer', icon: <FiRepeat />, label: 'Transfer', bg: 'rgba(59,130,246,0.15)', color: '#60a5fa' },
    { to: '/nasabah/tambah', icon: <FiUsers />, label: 'Nasabah Baru', bg: 'rgba(240,165,0,0.15)', color: '#f0a500' },
    { to: '/tabungan/buka', icon: <FiCreditCard />, label: 'Buka Rekening', bg: 'rgba(139,92,246,0.15)', color: '#a78bfa' },
  ];

  const trxColors = {
    'Setor Tunai': { bg: 'rgba(16,185,129,0.15)', color: '#34d399' },
    'Setor Awal': { bg: 'rgba(16,185,129,0.15)', color: '#34d399' },
    'Tarik Tunai': { bg: 'rgba(239,68,68,0.15)', color: '#f87171' },
    'Transfer': { bg: 'rgba(59,130,246,0.15)', color: '#60a5fa' },
    'Transfer Keluar': { bg: 'rgba(239,68,68,0.15)', color: '#f87171' },
    'Transfer Masuk': { bg: 'rgba(16,185,129,0.15)', color: '#34d399' },
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Selamat Datang, {user?.nama} 👋</h1>
          <p>Ringkasan aktivitas Bank Mini hari ini</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.color}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-change ${s.dir}`}>↑ {s.change}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ marginBottom: 28 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 12 }}>
          Aksi Cepat
        </h3>
        <div className="quick-actions">
          {quickActions.map((qa, i) => (
            <Link key={i} to={qa.to} className="quick-action-card">
              <div className="qa-icon" style={{ background: qa.bg, color: qa.color, fontSize: 22 }}>{qa.icon}</div>
              <span className="qa-label">{qa.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Transactions & Info */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Transaksi Terbaru</div>
              <div className="card-subtitle">6 transaksi terakhir</div>
            </div>
            <Link to="/laporan" className="btn btn-outline btn-sm">Lihat Semua</Link>
          </div>
          {recentTrx.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>Belum ada transaksi</h3>
            </div>
          ) : (
            recentTrx.map((t, i) => {
              const c = trxColors[t.jenis] || { bg: 'rgba(240,165,0,0.15)', color: '#f0a500' };
              const isCredit = t.jenis.includes('Setor') || t.jenis === 'Transfer Masuk';
              return (
                <div key={i} className="trx-list-item">
                  <div className="trx-item-icon" style={{ background: c.bg, color: c.color, fontSize: 16 }}>
                    {isCredit ? <FiArrowDownCircle /> : <FiArrowUpCircle />}
                  </div>
                  <div className="trx-item-info">
                    <p>{t.jenis}</p>
                    <span>{t.namaRekening} · {formatDateTime(t.tgl)}</span>
                  </div>
                  <div className={`trx-item-amount ${isCredit ? 'credit' : 'debit'}`}>
                    {isCredit ? '+' : '-'}{formatRupiah(t.jumlah)}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 16 }}>📊 Rekening Terbesar</div>
            {[...tabungan].sort((a, b) => b.saldo - a.saldo).slice(0, 3).map((t, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{t.namaRekening}</p>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{t.noRekening}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent)' }}>{formatRupiah(t.saldo)}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(36,85,164,0.2), rgba(240,165,0,0.1))', borderColor: 'rgba(240,165,0,0.2)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Total Dana Kelolaan</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent)' }}>{formatRupiah(totalSaldo)}</div>
            <div style={{ fontSize: 12, color: 'var(--success)', marginTop: 8 }}>↑ 5.2% dari bulan lalu</div>
          </div>
        </div>
      </div>
    </>
  );
}
