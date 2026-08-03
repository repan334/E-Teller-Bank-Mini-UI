import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiBell } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const pageTitles = {
  '/dashboard': { title: 'Dashboard', sub: 'Selamat datang di Bank Mini eTeller' },
  '/nasabah': { title: 'Data Nasabah', sub: 'Kelola data nasabah bank' },
  '/nasabah/tambah': { title: 'Tambah Nasabah', sub: 'Registrasi nasabah baru' },
  '/tabungan': { title: 'Rekening Tabungan', sub: 'Daftar rekening tabungan nasabah' },
  '/tabungan/buka': { title: 'Buka Rekening', sub: 'Pembukaan rekening tabungan baru' },
  '/transaksi/setor': { title: 'Setor Tunai', sub: 'Proses setoran tunai nasabah' },
  '/transaksi/tarik': { title: 'Tarik Tunai', sub: 'Proses penarikan tunai nasabah' },
  '/transaksi/transfer': { title: 'Transfer', sub: 'Transfer antar rekening' },
  '/laporan': { title: 'Laporan Transaksi', sub: 'Riwayat semua transaksi' },
  '/admin/users': { title: 'Manajemen User', sub: 'Kelola akun teller & admin' },
};

export default function Topbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const pageInfo = pageTitles[location.pathname] || { title: 'Bank Mini', sub: 'eTeller System' };

  const now = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  return (
    <header className="topbar">
      <div className="topbar-title">
        <h2>{pageInfo.title}</h2>
        <p>{pageInfo.sub}</p>
      </div>
      <div className="topbar-actions">
        <span className="topbar-date">📅 {now}</span>
        <button className="btn btn-outline btn-icon" title="Notifikasi">
          <FiBell />
        </button>
      </div>
    </header>
  );
}
