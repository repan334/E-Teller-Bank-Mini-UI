import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHome, FiUsers, FiCreditCard, FiArrowDownCircle,
  FiArrowUpCircle, FiRepeat, FiFileText, FiLogOut,
  FiSettings, FiShield
} from 'react-icons/fi';
import { BsBank2 } from 'react-icons/bs';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
  ];

  const nasabahItems = [
    { to: '/nasabah', icon: <FiUsers />, label: 'Data Nasabah' },
    { to: '/tabungan', icon: <FiCreditCard />, label: 'Rekening Tabungan' },
  ];

  const transaksiItems = [
    { to: '/transaksi/setor', icon: <FiArrowDownCircle />, label: 'Setor Tunai' },
    { to: '/transaksi/tarik', icon: <FiArrowUpCircle />, label: 'Tarik Tunai' },
    { to: '/transaksi/transfer', icon: <FiRepeat />, label: 'Transfer' },
  ];

  const laporanItems = [
    { to: '/laporan', icon: <FiFileText />, label: 'Laporan Transaksi' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon"><BsBank2 /></div>
        <div className="brand-text">
          <h2>Bank Mini</h2>
          <span>eTeller System</span>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Menu Utama</div>
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Nasabah & Rekening</div>
        {nasabahItems.map(item => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Transaksi Teller</div>
        {transaksiItems.map(item => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Laporan</div>
        {laporanItems.map(item => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>

      {user?.role === 'admin' && (
        <div className="sidebar-section">
          <div className="sidebar-section-label">Admin</div>
          <NavLink to="/admin/users" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon"><FiShield /></span>
            Manajemen User
          </NavLink>
        </div>
      )}

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">{user?.nama?.[0]?.toUpperCase() || 'T'}</div>
          <div className="user-info">
            <p>{user?.nama || 'Teller'}</p>
            <span>{user?.role || 'Teller'}</span>
          </div>
        </div>
        <button className="nav-item" onClick={handleLogout} style={{ width: '100%', border: 'none', background: 'none', marginTop: 8 }}>
          <span className="nav-icon" style={{ color: '#f87171' }}><FiLogOut /></span>
          <span style={{ color: '#f87171' }}>Logout</span>
        </button>
      </div>
    </aside>
  );
}
