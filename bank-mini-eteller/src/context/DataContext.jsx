import React, { createContext, useContext, useState } from 'react';

const DataContext = createContext(null);

const defaultNasabah = [
  { id: 'NSB001', nik: '3271234567890001', nama: 'Budi Santoso', telepon: '081234567890', alamat: 'Jl. Merdeka No. 10, Bandung', tglLahir: '1990-05-15', jenisKelamin: 'L', pekerjaan: 'Pegawai Swasta', email: 'budi@email.com', tglDaftar: '2024-01-10' },
  { id: 'NSB002', nik: '3271234567890002', nama: 'Siti Rahayu', telepon: '082345678901', alamat: 'Jl. Sudirman No. 5, Jakarta', tglLahir: '1992-08-22', jenisKelamin: 'P', pekerjaan: 'Guru', email: 'siti@email.com', tglDaftar: '2024-02-14' },
  { id: 'NSB003', nik: '3271234567890003', nama: 'Ahmad Fauzi', telepon: '083456789012', alamat: 'Jl. Gatot Subroto No. 8, Surabaya', tglLahir: '1985-03-10', jenisKelamin: 'L', pekerjaan: 'Wiraswasta', email: 'ahmad@email.com', tglDaftar: '2024-03-01' },
];

const defaultTabungan = [
  { noRekening: 'TAB-001-2024', nasabahId: 'NSB001', namaRekening: 'Budi Santoso', jenisProduk: 'Tabungan Reguler', saldo: 5500000, tglBuka: '2024-01-10', status: 'Aktif' },
  { noRekening: 'TAB-002-2024', nasabahId: 'NSB002', namaRekening: 'Siti Rahayu', jenisProduk: 'Tabungan Pelajar', saldo: 2350000, tglBuka: '2024-02-14', status: 'Aktif' },
  { noRekening: 'TAB-003-2024', nasabahId: 'NSB003', namaRekening: 'Ahmad Fauzi', jenisProduk: 'Tabungan Bisnis', saldo: 12750000, tglBuka: '2024-03-01', status: 'Aktif' },
];

const defaultTransaksi = [
  { id: 'TRX-0001', noRekening: 'TAB-001-2024', namaRekening: 'Budi Santoso', jenis: 'Setor Tunai', jumlah: 2000000, saldoAkhir: 5500000, teller: 'admin', tgl: '2024-07-01T09:15:00', keterangan: 'Setor tunai nasabah' },
  { id: 'TRX-0002', noRekening: 'TAB-002-2024', namaRekening: 'Siti Rahayu', jenis: 'Tarik Tunai', jumlah: 500000, saldoAkhir: 2350000, teller: 'admin', tgl: '2024-07-02T10:30:00', keterangan: 'Penarikan tunai' },
  { id: 'TRX-0003', noRekening: 'TAB-001-2024', namaRekening: 'Budi Santoso', jenis: 'Transfer', jumlah: 1000000, saldoAkhir: 4500000, teller: 'admin', tgl: '2024-07-03T14:00:00', keterangan: 'Transfer ke TAB-002-2024' },
  { id: 'TRX-0004', noRekening: 'TAB-003-2024', namaRekening: 'Ahmad Fauzi', jenis: 'Setor Tunai', jumlah: 5000000, saldoAkhir: 12750000, teller: 'teller01', tgl: '2024-07-04T08:00:00', keterangan: 'Setor tunai bisnis' },
];

export function DataProvider({ children }) {
  const [nasabah, setNasabah] = useState(defaultNasabah);
  const [tabungan, setTabungan] = useState(defaultTabungan);
  const [transaksi, setTransaksi] = useState(defaultTransaksi);

  const addNasabah = (data) => {
    const id = `NSB${String(nasabah.length + 1).padStart(3, '0')}`;
    const newNasabah = { ...data, id, tglDaftar: new Date().toISOString().split('T')[0] };
    setNasabah(prev => [...prev, newNasabah]);
    return newNasabah;
  };

  const updateNasabah = (id, data) => {
    setNasabah(prev => prev.map(n => n.id === id ? { ...n, ...data } : n));
  };

  const deleteNasabah = (id) => {
    setNasabah(prev => prev.filter(n => n.id !== id));
  };

  const addTabungan = (data) => {
    const num = String(tabungan.length + 1).padStart(3, '0');
    const year = new Date().getFullYear();
    const noRekening = `TAB-${num}-${year}`;
    const nasabahData = nasabah.find(n => n.id === data.nasabahId);
    const newTab = {
      ...data, noRekening,
      namaRekening: nasabahData?.nama || '',
      saldo: Number(data.setorAwal) || 0,
      tglBuka: new Date().toISOString().split('T')[0],
      status: 'Aktif'
    };
    setTabungan(prev => [...prev, newTab]);
    if (data.setorAwal > 0) {
      addTransaksiInternal(noRekening, nasabahData?.nama, 'Setor Awal', Number(data.setorAwal), Number(data.setorAwal), 'Setoran awal pembukaan rekening');
    }
    return newTab;
  };

  const addTransaksiInternal = (noRek, namaRek, jenis, jumlah, saldoAkhir, ket) => {
    const id = `TRX-${String(transaksi.length + 1).padStart(4, '0')}`;
    setTransaksi(prev => [...prev, {
      id, noRekening: noRek, namaRekening: namaRek,
      jenis, jumlah, saldoAkhir, teller: 'admin',
      tgl: new Date().toISOString(), keterangan: ket
    }]);
  };

  const setor = (noRekening, jumlah, keterangan) => {
    let result = null;
    setTabungan(prev => prev.map(t => {
      if (t.noRekening === noRekening) {
        const saldoBaru = t.saldo + jumlah;
        addTransaksiInternal(noRekening, t.namaRekening, 'Setor Tunai', jumlah, saldoBaru, keterangan || 'Setor tunai');
        result = { ...t, saldo: saldoBaru };
        return result;
      }
      return t;
    }));
    return result;
  };

  const tarik = (noRekening, jumlah, keterangan) => {
    let result = null;
    setTabungan(prev => prev.map(t => {
      if (t.noRekening === noRekening) {
        if (t.saldo < jumlah) return t;
        const saldoBaru = t.saldo - jumlah;
        addTransaksiInternal(noRekening, t.namaRekening, 'Tarik Tunai', jumlah, saldoBaru, keterangan || 'Tarik tunai');
        result = { ...t, saldo: saldoBaru };
        return result;
      }
      return t;
    }));
    return result;
  };

  const transfer = (dari, ke, jumlah, keterangan) => {
    const tabDari = tabungan.find(t => t.noRekening === dari);
    const tabKe = tabungan.find(t => t.noRekening === ke);
    if (!tabDari || !tabKe || tabDari.saldo < jumlah) return false;
    setTabungan(prev => prev.map(t => {
      if (t.noRekening === dari) return { ...t, saldo: t.saldo - jumlah };
      if (t.noRekening === ke) return { ...t, saldo: t.saldo + jumlah };
      return t;
    }));
    addTransaksiInternal(dari, tabDari.namaRekening, 'Transfer Keluar', jumlah, tabDari.saldo - jumlah, `Transfer ke ${ke} - ${keterangan}`);
    addTransaksiInternal(ke, tabKe.namaRekening, 'Transfer Masuk', jumlah, tabKe.saldo + jumlah, `Transfer dari ${dari} - ${keterangan}`);
    return true;
  };

  return (
    <DataContext.Provider value={{
      nasabah, tabungan, transaksi,
      addNasabah, updateNasabah, deleteNasabah,
      addTabungan, setor, tarik, transfer
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
