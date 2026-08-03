import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NasabahList from './pages/Nasabah/NasabahList';
import NasabahForm from './pages/Nasabah/NasabahForm';
import NasabahDetail from './pages/Nasabah/NasabahDetail';
import TabunganList from './pages/Tabungan/TabunganList';
import TabunganForm from './pages/Tabungan/TabunganForm';
import SetorTunai from './pages/Transaksi/SetorTunai';
import TarikTunai from './pages/Transaksi/TarikTunai';
import Transfer from './pages/Transaksi/Transfer';
import Laporan from './pages/Laporan/Laporan';
import ManajemenUser from './pages/Admin/ManajemenUser';

function PrivateRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />

      {/* Protected */}
      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />

        {/* Nasabah */}
        <Route path="nasabah" element={<NasabahList />} />
        <Route path="nasabah/tambah" element={<NasabahForm />} />
        <Route path="nasabah/edit/:id" element={<NasabahForm />} />
        <Route path="nasabah/:id" element={<NasabahDetail />} />

        {/* Tabungan */}
        <Route path="tabungan" element={<TabunganList />} />
        <Route path="tabungan/buka" element={<TabunganForm />} />

        {/* Transaksi */}
        <Route path="transaksi/setor" element={<SetorTunai />} />
        <Route path="transaksi/tarik" element={<TarikTunai />} />
        <Route path="transaksi/transfer" element={<Transfer />} />

        {/* Laporan */}
        <Route path="laporan" element={<Laporan />} />

        {/* Admin Only */}
        <Route path="admin/users" element={<PrivateRoute adminOnly><ManajemenUser /></PrivateRoute>} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <AppRoutes />
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
