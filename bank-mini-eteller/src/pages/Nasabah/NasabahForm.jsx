import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { FiSave, FiArrowLeft, FiUser } from 'react-icons/fi';

const emptyForm = {
  nik: '', nama: '', tglLahir: '', jenisKelamin: 'L',
  telepon: '', email: '', alamat: '', pekerjaan: ''
};

export default function NasabahForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { nasabah, addNasabah, updateNasabah } = useData();
  const [form, setForm] = useState(emptyForm);
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      const found = nasabah.find(n => n.id === id);
      if (found) setForm({ ...found });
      else navigate('/nasabah');
    }
  }, [id, nasabah]);

  const validate = () => {
    const e = {};
    if (!form.nik || form.nik.length !== 16) e.nik = 'NIK harus 16 digit';
    if (!form.nama) e.nama = 'Nama wajib diisi';
    if (!form.tglLahir) e.tglLahir = 'Tanggal lahir wajib diisi';
    if (!form.telepon) e.telepon = 'Telepon wajib diisi';
    if (!form.alamat) e.alamat = 'Alamat wajib diisi';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    if (isEdit) {
      updateNasabah(id, form);
      setSuccess('Data nasabah berhasil diperbarui!');
    } else {
      addNasabah(form);
      setSuccess('Nasabah berhasil ditambahkan!');
      setForm(emptyForm);
    }
    setTimeout(() => navigate('/nasabah'), 1200);
  };

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{isEdit ? 'Edit Nasabah' : 'Tambah Nasabah Baru'}</h1>
          <p>{isEdit ? `Memperbarui data ${form.nama}` : 'Isi formulir untuk mendaftarkan nasabah baru'}</p>
        </div>
        <button className="btn btn-outline" onClick={() => navigate('/nasabah')}>
          <FiArrowLeft /> Kembali
        </button>
      </div>

      {success && <div className="alert alert-success">✅ {success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <div>
              <div className="card-title">📋 Data Pribadi</div>
              <div className="card-subtitle">Informasi identitas nasabah</div>
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="nik">NIK (16 Digit) *</label>
              <input id="nik" type="text" className="form-control" maxLength={16} value={form.nik} onChange={set('nik')} placeholder="Nomor Induk Kependudukan" />
              {errors.nik && <span style={{ fontSize: 11, color: 'var(--danger)' }}>{errors.nik}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="nama">Nama Lengkap *</label>
              <input id="nama" type="text" className="form-control" value={form.nama} onChange={set('nama')} placeholder="Nama sesuai KTP" />
              {errors.nama && <span style={{ fontSize: 11, color: 'var(--danger)' }}>{errors.nama}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="tglLahir">Tanggal Lahir *</label>
              <input id="tglLahir" type="date" className="form-control" value={form.tglLahir} onChange={set('tglLahir')} />
              {errors.tglLahir && <span style={{ fontSize: 11, color: 'var(--danger)' }}>{errors.tglLahir}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="jenisKelamin">Jenis Kelamin</label>
              <select id="jenisKelamin" className="form-control" value={form.jenisKelamin} onChange={set('jenisKelamin')}>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="pekerjaan">Pekerjaan</label>
              <select id="pekerjaan" className="form-control" value={form.pekerjaan} onChange={set('pekerjaan')}>
                <option value="">-- Pilih Pekerjaan --</option>
                <option value="Pegawai Negeri Sipil">Pegawai Negeri Sipil</option>
                <option value="Pegawai Swasta">Pegawai Swasta</option>
                <option value="Wiraswasta">Wiraswasta</option>
                <option value="Guru">Guru</option>
                <option value="Dokter">Dokter</option>
                <option value="TNI/Polri">TNI/Polri</option>
                <option value="Petani">Petani</option>
                <option value="Pelajar/Mahasiswa">Pelajar/Mahasiswa</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <div>
              <div className="card-title">📱 Kontak & Alamat</div>
              <div className="card-subtitle">Informasi kontak nasabah</div>
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="telepon">No. Telepon *</label>
              <input id="telepon" type="tel" className="form-control" value={form.telepon} onChange={set('telepon')} placeholder="08xxxxxxxxxx" />
              {errors.telepon && <span style={{ fontSize: 11, color: 'var(--danger)' }}>{errors.telepon}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" className="form-control" value={form.email} onChange={set('email')} placeholder="email@contoh.com" />
            </div>
            <div className="form-group full">
              <label htmlFor="alamat">Alamat Lengkap *</label>
              <textarea id="alamat" className="form-control" rows={3} value={form.alamat} onChange={set('alamat')} placeholder="Alamat sesuai KTP" />
              {errors.alamat && <span style={{ fontSize: 11, color: 'var(--danger)' }}>{errors.alamat}</span>}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/nasabah')}>Batal</button>
          <button id="btn-simpan-nasabah" type="submit" className="btn btn-accent">
            <FiSave /> {isEdit ? 'Simpan Perubahan' : 'Daftarkan Nasabah'}
          </button>
        </div>
      </form>
    </>
  );
}
