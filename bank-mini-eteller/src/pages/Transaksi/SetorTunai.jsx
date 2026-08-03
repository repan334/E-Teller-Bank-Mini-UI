import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { formatRupiah, formatDateTime } from '../../utils/format';
import { FiArrowDownCircle, FiSearch, FiPrinter, FiCheck } from 'react-icons/fi';

export default function SetorTunai() {
  const { tabungan, setor } = useData();
  const [noRek, setNoRek] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [keterangan, setKeterangan] = useState('Setor tunai');
  const [step, setStep] = useState(1); // 1=input, 2=konfirmasi, 3=sukses
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const selectedTab = tabungan.find(t => t.noRekening === noRek);
  const nominal = Number(jumlah);

  const handleSearch = (e) => {
    setNoRek(e.target.value);
    setError('');
  };

  const handleKonfirmasi = (e) => {
    e.preventDefault();
    if (!selectedTab) { setError('Rekening tidak ditemukan'); return; }
    if (!nominal || nominal < 10000) { setError('Minimal setor Rp 10.000'); return; }
    setStep(2);
  };

  const handleProses = () => {
    const res = setor(noRek, nominal, keterangan);
    setResult(res);
    setStep(3);
  };

  const handleReset = () => {
    setNoRek(''); setJumlah(''); setKeterangan('Setor tunai');
    setStep(1); setResult(null); setError('');
  };

  if (step === 3) {
    return (
      <div style={{ maxWidth: 500, margin: '0 auto' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 32 }}>✅</div>
          <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>Setor Tunai Berhasil!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Transaksi telah diproses</p>

          <div className="trx-amount">{formatRupiah(nominal)}</div>

          <div className="trx-summary">
            <div className="trx-summary-row"><span>Nama</span><span>{result?.namaRekening}</span></div>
            <div className="trx-summary-row"><span>No. Rekening</span><span className="td-mono">{noRek}</span></div>
            <div className="trx-summary-row"><span>Keterangan</span><span>{keterangan}</span></div>
            <div className="trx-summary-row"><span>Saldo Sebelum</span><span>{formatRupiah(result?.saldo - nominal)}</span></div>
            <div className="trx-summary-row"><span style={{ fontWeight: 700, color: 'var(--text)' }}>Saldo Setelah</span><span style={{ fontWeight: 800, color: 'var(--success)' }}>{formatRupiah(result?.saldo)}</span></div>
            <div className="trx-summary-row"><span>Waktu</span><span>{formatDateTime(new Date().toISOString())}</span></div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => window.print()}>
              <FiPrinter /> Cetak Bukti
            </button>
            <button className="btn btn-accent" style={{ flex: 1 }} onClick={handleReset}>
              <FiArrowDownCircle /> Transaksi Baru
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <div className="page-header">
        <div><h1>Setor Tunai</h1><p>Proses setoran tunai nasabah</p></div>
      </div>

      {step === 2 && (
        <div className="alert alert-warning">
          ⚠️ Mohon periksa kembali data transaksi sebelum memproses
        </div>
      )}

      <div className="card">
        {step === 1 && (
          <form onSubmit={handleKonfirmasi}>
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label htmlFor="no-rekening-setor">No. Rekening</label>
              <div className="input-group">
                <span className="input-icon"><FiSearch /></span>
                <select
                  id="no-rekening-setor"
                  className="form-control"
                  value={noRek}
                  onChange={handleSearch}
                  style={{ paddingLeft: 42 }}
                >
                  <option value="">-- Pilih No. Rekening --</option>
                  {tabungan.map(t => (
                    <option key={t.noRekening} value={t.noRekening}>
                      {t.noRekening} - {t.namaRekening}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedTab && (
              <div style={{ padding: '14px 16px', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 8, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontWeight: 700 }}>{selectedTab.namaRekening}</p>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedTab.jenisProduk}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Saldo Saat Ini</span>
                    <p style={{ fontWeight: 700, color: 'var(--accent)' }}>{formatRupiah(selectedTab.saldo)}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label htmlFor="jumlah-setor">Jumlah Setoran (Rp)</label>
              <div className="input-group">
                <span className="input-prefix">Rp</span>
                <input
                  id="jumlah-setor"
                  type="number"
                  className="form-control with-prefix"
                  placeholder="0"
                  min={10000}
                  value={jumlah}
                  onChange={e => setJumlah(e.target.value)}
                />
              </div>
            </div>

            {/* Quick amount */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {[50000, 100000, 200000, 500000, 1000000].map(v => (
                <button type="button" key={v} className="btn btn-outline btn-sm"
                  onClick={() => setJumlah(String(v))}
                  style={{ borderColor: jumlah == v ? 'var(--accent)' : undefined, color: jumlah == v ? 'var(--accent)' : undefined }}>
                  {formatRupiah(v)}
                </button>
              ))}
            </div>

            <div className="form-group" style={{ marginBottom: 20 }}>
              <label htmlFor="keterangan-setor">Keterangan</label>
              <input id="keterangan-setor" type="text" className="form-control" value={keterangan} onChange={e => setKeterangan(e.target.value)} />
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button id="btn-konfirmasi-setor" type="submit" className="btn btn-success btn-lg">
              <FiCheck /> Konfirmasi Setoran
            </button>
          </form>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, textAlign: 'center' }}>Konfirmasi Transaksi</h3>
            <div className="trx-amount">{formatRupiah(nominal)}</div>
            <div className="trx-summary">
              <div className="trx-summary-row"><span>Jenis Transaksi</span><span>Setor Tunai</span></div>
              <div className="trx-summary-row"><span>Nama Nasabah</span><span>{selectedTab?.namaRekening}</span></div>
              <div className="trx-summary-row"><span>No. Rekening</span><span className="td-mono">{noRek}</span></div>
              <div className="trx-summary-row"><span>Jumlah</span><span style={{ color: 'var(--success)', fontWeight: 700 }}>+{formatRupiah(nominal)}</span></div>
              <div className="trx-summary-row"><span>Keterangan</span><span>{keterangan}</span></div>
              <div className="trx-summary-row"><span>Saldo Sebelum</span><span>{formatRupiah(selectedTab?.saldo)}</span></div>
              <div className="trx-summary-row"><span style={{ fontWeight: 700 }}>Saldo Setelah</span><span style={{ color: 'var(--success)', fontWeight: 700 }}>{formatRupiah((selectedTab?.saldo || 0) + nominal)}</span></div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setStep(1)}>Ubah</button>
              <button id="btn-proses-setor" className="btn btn-success" style={{ flex: 2 }} onClick={handleProses}>
                ✅ Proses Setor
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
