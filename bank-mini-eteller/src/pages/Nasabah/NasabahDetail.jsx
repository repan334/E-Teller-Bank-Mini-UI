import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { formatDate } from '../../utils/format';
import { FiArrowLeft, FiEdit2, FiCreditCard } from 'react-icons/fi';

export default function NasabahDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { nasabah, tabungan } = useData();
  const n = nasabah.find(x => x.id === id);

  if (!n) return (
    <div className="empty-state" style={{ paddingTop: 80 }}>
      <div className="empty-icon">😕</div>
      <h3>Nasabah tidak ditemukan</h3>
      <button className="btn btn-outline" style={{ marginTop: 16 }} onClick={() => navigate('/nasabah')}>Kembali</button>
    </div>
  );

  const rekening = tabungan.filter(t => t.nasabahId === id);

  const DetailRow = ({ label, value }) => (
    <div style={{ display: 'flex', gap: 16, padding: '10px 0', borderBottom: '1px solid rgba(42,63,85,0.5)' }}>
      <span style={{ width: 180, fontSize: 13, color: 'var(--text-muted)', flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 500 }}>{value || '-'}</span>
    </div>
  );

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Detail Nasabah</h1>
          <p>Informasi lengkap nasabah <strong>{n.nama}</strong></p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline" onClick={() => navigate('/nasabah')}><FiArrowLeft /> Kembali</button>
          <button className="btn btn-primary" onClick={() => navigate(`/nasabah/edit/${id}`)}><FiEdit2 /> Edit Data</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-light), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800, color: 'white', flexShrink: 0 }}>
                {n.nama[0]}
              </div>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700 }}>{n.nama}</h2>
                <span className="badge badge-success">✓ Terdaftar</span>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>ID: {n.id}</p>
              </div>
            </div>
            <div className="card-title" style={{ marginBottom: 12 }}>Data Pribadi</div>
            <DetailRow label="NIK" value={<span className="td-mono">{n.nik}</span>} />
            <DetailRow label="Tanggal Lahir" value={formatDate(n.tglLahir)} />
            <DetailRow label="Jenis Kelamin" value={n.jenisKelamin === 'L' ? '👨 Laki-laki' : '👩 Perempuan'} />
            <DetailRow label="Pekerjaan" value={n.pekerjaan} />
            <DetailRow label="Tgl Daftar" value={formatDate(n.tglDaftar)} />
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>Kontak</div>
            <DetailRow label="No. Telepon" value={n.telepon} />
            <DetailRow label="Email" value={n.email} />
            <DetailRow label="Alamat" value={n.alamat} />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">💳 Rekening Tabungan</div>
              <div className="card-subtitle">{rekening.length} rekening aktif</div>
            </div>
            <Link to="/tabungan/buka" className="btn btn-outline btn-sm">+ Buka Rekening</Link>
          </div>
          {rekening.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><FiCreditCard /></div>
              <h3>Belum ada rekening</h3>
              <p>Nasabah ini belum memiliki rekening tabungan</p>
            </div>
          ) : (
            rekening.map((r, i) => (
              <div key={i} style={{ padding: '14px 16px', background: 'rgba(36,85,164,0.08)', borderRadius: 10, border: '1px solid rgba(36,85,164,0.2)', marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontWeight: 700, marginBottom: 4 }}>{r.jenisProduk}</p>
                    <span className="td-mono" style={{ fontSize: 13 }}>{r.noRekening}</span>
                  </div>
                  <span className="badge badge-success">{r.status}</span>
                </div>
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Saldo</span>
                  <p style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent)' }}>
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(r.saldo)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
