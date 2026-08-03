import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { formatRupiah, formatDateTime } from '../../utils/format';
import { FiArrowUpCircle, FiSearch, FiPrinter, FiCheck, FiAlertTriangle } from 'react-icons/fi';

export default function TarikTunai() {
  const { tabungan, tarik } = useData();
  const [noRek, setNoRek] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [keterangan, setKeterangan] = useState('Tarik tunai');
  const [step, setStep] = useState(1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const selectedTab = tabungan.find(t => t.noRekening === noRek);
  const nominal = Number(jumlah);

  const handleKonfirmasi = (e) => {
    e.preventDefault();
    if (!selectedTab) { setError('Rekening tidak ditemukan'); return; }
    if (!nominal || nominal < 10000) { setError('Minimal tarik Rp 10.000'); return; }
    if (nominal > selectedTab.saldo) { setError(`Saldo tidak mencukupi. Saldo tersedia: ${formatRupiah(selectedTab.saldo)}`); return; }
    if (selectedTab.saldo - nominal < 10000) { setError(`Saldo minimum rekening Rp 10.000. Saldo akan menjadi ${formatRupiah(selectedTab.saldo - nominal)}`); return; }
    setError('');
    setStep(2);
  };

  const handleProses = () => {
    const res = tarik(noRek, nominal, keterangan);
    setResult(res);
    setStep(3);
  };

  const handleReset = () => {
    setNoRek(''); setJumlah(''); setKeterangan('Tarik tunai');
    setStep(1); setResult(null); setError('');
  };

  if (step === 3) {
    return (
      <div style={{ maxWidth: 500, margin: '0 auto' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 32 }}>💵</div>
          <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>Tarik Tunai Berhasil!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Uang telah diserahkan kepada nasabah</p>

          <div className="trx-amount" style={{ color: 'var(--danger)' }}>{formatRupiah(nominal)}</div>

          <div className="trx-summary">
            <div className="trx-summary-row"><span>Nama</span><span>{result?.namaRekening}</span></div>
            <div className="trx-summary-row"><span>No. Rekening</span><span className="td-mono">{noRek}</span></div>
            <div className="trx-summary-row"><span>Keterangan</span><span>{keterangan}</span></div>
            <div className="trx-summary-row"><span>Saldo Sebelum</span><span>{formatRupiah(result?.saldo + nominal)}</span></div>
            <div className="trx-summary-row"><span style={{ fontWeight: 700 }}>Saldo Setelah</span><span style={{ fontWeight: 800, color: 'var(--accent)' }}>{formatRupiah(result?.saldo)}</span></div>
            <div className="trx-summary-row"><span>Waktu</span><span>{formatDateTime(new Date().toISOString())}</span></div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => window.print()}>
              <FiPrinter /> Cetak Bukti
            </button>
            <button className="btn btn-danger" style={{ flex: 1 }} onClick={handleReset}>
              <FiArrowUpCircle /> Transaksi Baru
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <div className="page-header">
        <div><h1>Tarik Tunai</h1><p>Proses penarikan tunai nasabah</p></div>
      </div>

      <div className="card">
        {step === 1 && (
          <form onSubmit={handleKonfirmasi}>
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label htmlFor="no-rekening-tarik">No. Rekening</label>
              <select
                id="no-rekening-tarik"
                className="form-control"
                value={noRek}
                onChange={e => { setNoRek(e.target.value); setError(''); }}
              >
                <option value="">-- Pilih No. Rekening --</option>
                {tabungan.map(t => (
                  <option key={t.noRekening} value={t.noRekening}>
                    {t.noRekening} - {t.namaRekening}
                  </option>
                ))}
              </select>
            </div>

            {selectedTab && (
              <div style={{ padding: '14px 16px', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontWeight: 700 }}>{selectedTab.namaRekening}</p>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedTab.jenisProduk}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Saldo Tersedia</span>
                    <p style={{ fontWeight: 700, color: 'var(--accent)' }}>{formatRupiah(selectedTab.saldo)}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label htmlFor="jumlah-tarik">Jumlah Penarikan (Rp)</label>
              <div className="input-group">
                <span className="input-prefix">Rp</span>
                <input
                  id="jumlah-tarik"
                  type="number"
                  className="form-control with-prefix"
                  placeholder="0"
                  min={10000}
                  max={selectedTab?.saldo}
                  value={jumlah}
                  onChange={e => setJumlah(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {[50000, 100000, 200000, 500000, 1000000].map(v => (
                <button type="button" key={v} className="btn btn-outline btn-sm"
                  onClick={() => setJumlah(String(v))}
                  style={{ borderColor: jumlah == v ? 'var(--danger)' : undefined, color: jumlah == v ? 'var(--danger)' : undefined }}>
                  {formatRupiah(v)}
                </button>
              ))}
            </div>

            <div className="form-group" style={{ marginBottom: 20 }}>
              <label htmlFor="keterangan-tarik">Keterangan</label>
              <input id="keterangan-tarik" type="text" className="form-control" value={keterangan} onChange={e => setKeterangan(e.target.value)} />
            </div>

            {error && <div className="alert alert-danger"><FiAlertTriangle /> {error}</div>}

            <button id="btn-konfirmasi-tarik" type="submit" className="btn btn-danger btn-lg">
              <FiCheck /> Konfirmasi Penarikan
            </button>
          </form>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, textAlign: 'center' }}>Konfirmasi Penarikan</h3>
            <div className="trx-amount" style={{ color: 'var(--danger)' }}>{formatRupiah(nominal)}</div>
            <div className="trx-summary">
              <div className="trx-summary-row"><span>Jenis Transaksi</span><span>Tarik Tunai</span></div>
              <div className="trx-summary-row"><span>Nama Nasabah</span><span>{selectedTab?.namaRekening}</span></div>
              <div className="trx-summary-row"><span>No. Rekening</span><span className="td-mono">{noRek}</span></div>
              <div className="trx-summary-row"><span>Jumlah Ditarik</span><span style={{ color: 'var(--danger)', fontWeight: 700 }}>-{formatRupiah(nominal)}</span></div>
              <div className="trx-summary-row"><span>Saldo Sebelum</span><span>{formatRupiah(selectedTab?.saldo)}</span></div>
              <div className="trx-summary-row"><span style={{ fontWeight: 700 }}>Saldo Setelah</span><span style={{ color: 'var(--accent)', fontWeight: 700 }}>{formatRupiah((selectedTab?.saldo || 0) - nominal)}</span></div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setStep(1)}>Ubah</button>
              <button id="btn-proses-tarik" className="btn btn-danger" style={{ flex: 2 }} onClick={handleProses}>
                💵 Proses Penarikan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
