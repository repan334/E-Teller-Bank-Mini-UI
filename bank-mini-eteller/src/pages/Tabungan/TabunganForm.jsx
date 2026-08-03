import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { FiSave, FiArrowLeft, FiSearch } from 'react-icons/fi';

const PRODUK = ['Tabungan Reguler', 'Tabungan Pelajar', 'Tabungan Bisnis', 'Tabungan Junior', 'Tabungan Haji'];

export default function TabunganForm() {
  const { nasabah, addTabungan } = useData();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nasabahId: '', jenisProduk: PRODUK[0], setorAwal: '' });
  const [nasabahSearch, setNasabahSearch] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const filteredNasabah = nasabah.filter(n =>
    n.nama.toLowerCase().includes(nasabahSearch.toLowerCase()) ||
    n.id.toLowerCase().includes(nasabahSearch.toLowerCase())
  );

  const selectedNasabah = nasabah.find(n => n.id === form.nasabahId);

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.nasabahId) e.nasabahId = 'Pilih nasabah terlebih dahulu';
    if (!form.setorAwal || Number(form.setorAwal) < 10000) e.setorAwal = 'Setoran awal minimal Rp 10.000';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const tab = addTabungan({ ...form, setorAwal: Number(form.setorAwal) });
    setSuccess(`Rekening ${tab.noRekening} berhasil dibuka!`);
    setTimeout(() => navigate('/tabungan'), 1500);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Buka Rekening Tabungan</h1>
          <p>Pembukaan rekening baru untuk nasabah</p>
        </div>
        <button className="btn btn-outline" onClick={() => navigate('/tabungan')}><FiArrowLeft /> Kembali</button>
      </div>

      {success && <div className="alert alert-success">✅ {success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>🔍 Pilih Nasabah</div>
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label>Cari Nasabah</label>
            <div className="input-group">
              <span className="input-icon"><FiSearch /></span>
              <input
                type="text"
                className="form-control"
                placeholder="Ketik nama atau ID nasabah..."
                value={nasabahSearch}
                onChange={e => setNasabahSearch(e.target.value)}
                style={{ paddingLeft: 42 }}
              />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 10, maxHeight: 240, overflowY: 'auto' }}>
            {filteredNasabah.map(n => (
              <div
                key={n.id}
                onClick={() => setForm(p => ({ ...p, nasabahId: n.id }))}
                style={{
                  padding: '12px 14px',
                  borderRadius: 8,
                  border: `2px solid ${form.nasabahId === n.id ? 'var(--accent)' : 'var(--border)'}`,
                  background: form.nasabahId === n.id ? 'rgba(240,165,0,0.08)' : 'rgba(255,255,255,0.02)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #2455a4,#f0a500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'white', fontSize: 13, flexShrink: 0 }}>{n.nama[0]}</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 13 }}>{n.nama}</p>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{n.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {errors.nasabahId && <span style={{ fontSize: 11, color: 'var(--danger)', marginTop: 8, display: 'block' }}>{errors.nasabahId}</span>}

          {selectedNasabah && (
            <div className="alert alert-info" style={{ marginTop: 16, marginBottom: 0 }}>
              ✅ Nasabah dipilih: <strong>{selectedNasabah.nama}</strong> ({selectedNasabah.nik})
            </div>
          )}
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>💳 Detail Rekening</div>
          <div className="form-grid">
            <div className="form-group">
              <label>Jenis Produk Tabungan</label>
              <select className="form-control" value={form.jenisProduk} onChange={set('jenisProduk')}>
                {PRODUK.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Setoran Awal (min. Rp 10.000) *</label>
              <div className="input-group">
                <span className="input-prefix">Rp</span>
                <input
                  type="number"
                  className="form-control with-prefix"
                  placeholder="0"
                  min={10000}
                  value={form.setorAwal}
                  onChange={set('setorAwal')}
                />
              </div>
              {errors.setorAwal && <span style={{ fontSize: 11, color: 'var(--danger)' }}>{errors.setorAwal}</span>}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/tabungan')}>Batal</button>
          <button id="btn-buka-rekening-submit" type="submit" className="btn btn-accent"><FiSave /> Buka Rekening</button>
        </div>
      </form>
    </>
  );
}
