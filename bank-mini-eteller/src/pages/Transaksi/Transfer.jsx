import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { formatRupiah, formatDateTime } from '../../utils/format';
import { FiRepeat, FiCheck, FiPrinter, FiAlertTriangle } from 'react-icons/fi';

export default function Transfer() {
  const { tabungan, transfer } = useData();
  const [dari, setDari] = useState('');
  const [ke, setKe] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [keterangan, setKeterangan] = useState('Transfer');
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const tabDari = tabungan.find(t => t.noRekening === dari);
  const tabKe = tabungan.find(t => t.noRekening === ke);
  const nominal = Number(jumlah);

  const handleKonfirmasi = (e) => {
    e.preventDefault();
    if (!dari) { setError('Pilih rekening asal'); return; }
    if (!ke) { setError('Pilih rekening tujuan'); return; }
    if (dari === ke) { setError('Rekening asal dan tujuan tidak boleh sama'); return; }
    if (!nominal || nominal < 10000) { setError('Minimal transfer Rp 10.000'); return; }
    if (nominal > tabDari.saldo) { setError(`Saldo tidak mencukupi. Saldo: ${formatRupiah(tabDari.saldo)}`); return; }
    setError('');
    setStep(2);
  };

  const handleProses = () => {
    const ok = transfer(dari, ke, nominal, keterangan);
    if (ok) setSuccess(true);
    else setError('Transfer gagal diproses');
    setStep(3);
  };

  const handleReset = () => {
    setDari(''); setKe(''); setJumlah(''); setKeterangan('Transfer');
    setStep(1); setSuccess(false); setError('');
  };

  if (step === 3) {
    return (
      <div style={{ maxWidth: 500, margin: '0 auto' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: success ? 'rgba(59,130,246,0.15)' : 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 32 }}>
            {success ? '🔄' : '❌'}
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>
            {success ? 'Transfer Berhasil!' : 'Transfer Gagal'}
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
            {success ? 'Dana telah berhasil ditransfer' : error}
          </p>

          {success && (
            <>
              <div className="trx-amount" style={{ color: 'var(--info)' }}>{formatRupiah(nominal)}</div>
              <div className="trx-summary">
                <div className="trx-summary-row"><span>Dari</span><span>{tabDari?.namaRekening} · <span className="td-mono">{dari}</span></span></div>
                <div className="trx-summary-row"><span>Kepada</span><span>{tabKe?.namaRekening} · <span className="td-mono">{ke}</span></span></div>
                <div className="trx-summary-row"><span>Jumlah</span><span style={{ color: 'var(--info)', fontWeight: 700 }}>{formatRupiah(nominal)}</span></div>
                <div className="trx-summary-row"><span>Keterangan</span><span>{keterangan}</span></div>
                <div className="trx-summary-row"><span>Waktu</span><span>{formatDateTime(new Date().toISOString())}</span></div>
              </div>
            </>
          )}

          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            {success && (
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => window.print()}>
                <FiPrinter /> Cetak
              </button>
            )}
            <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleReset}>
              <FiRepeat /> Transaksi Baru
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <div className="page-header">
        <div><h1>Transfer</h1><p>Transfer saldo antar rekening</p></div>
      </div>

      <div className="card">
        {step === 1 && (
          <form onSubmit={handleKonfirmasi}>
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label htmlFor="rek-dari">Rekening Asal</label>
              <select id="rek-dari" className="form-control" value={dari} onChange={e => { setDari(e.target.value); setError(''); }}>
                <option value="">-- Pilih Rekening Asal --</option>
                {tabungan.map(t => <option key={t.noRekening} value={t.noRekening}>{t.noRekening} - {t.namaRekening} ({formatRupiah(t.saldo)})</option>)}
              </select>
            </div>

            {tabDari && (
              <div style={{ padding: '10px 14px', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, marginBottom: 16, fontSize: 13 }}>
                <span style={{ color: 'var(--text-muted)' }}>Saldo tersedia:</span>
                <strong style={{ color: 'var(--accent)', marginLeft: 8 }}>{formatRupiah(tabDari.saldo)}</strong>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0', color: 'var(--text-muted)' }}>
              <FiRepeat style={{ fontSize: 20 }} />
            </div>

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label htmlFor="rek-ke">Rekening Tujuan</label>
              <select id="rek-ke" className="form-control" value={ke} onChange={e => { setKe(e.target.value); setError(''); }}>
                <option value="">-- Pilih Rekening Tujuan --</option>
                {tabungan.filter(t => t.noRekening !== dari).map(t => <option key={t.noRekening} value={t.noRekening}>{t.noRekening} - {t.namaRekening}</option>)}
              </select>
            </div>

            {tabKe && (
              <div style={{ padding: '10px 14px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 8, marginBottom: 16, fontSize: 13 }}>
                <span style={{ color: 'var(--text-muted)' }}>Penerima:</span>
                <strong style={{ marginLeft: 8 }}>{tabKe.namaRekening}</strong>
              </div>
            )}

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label htmlFor="jumlah-transfer">Jumlah Transfer (Rp)</label>
              <div className="input-group">
                <span className="input-prefix">Rp</span>
                <input id="jumlah-transfer" type="number" className="form-control with-prefix" placeholder="0" min={10000} value={jumlah} onChange={e => setJumlah(e.target.value)} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {[50000, 100000, 200000, 500000, 1000000].map(v => (
                <button type="button" key={v} className="btn btn-outline btn-sm"
                  onClick={() => setJumlah(String(v))}
                  style={{ borderColor: jumlah == v ? 'var(--info)' : undefined, color: jumlah == v ? 'var(--info)' : undefined }}>
                  {formatRupiah(v)}
                </button>
              ))}
            </div>

            <div className="form-group" style={{ marginBottom: 20 }}>
              <label htmlFor="keterangan-transfer">Keterangan</label>
              <input id="keterangan-transfer" type="text" className="form-control" value={keterangan} onChange={e => setKeterangan(e.target.value)} />
            </div>

            {error && <div className="alert alert-danger"><FiAlertTriangle /> {error}</div>}

            <button id="btn-konfirmasi-transfer" type="submit" className="btn btn-primary btn-lg">
              <FiCheck /> Konfirmasi Transfer
            </button>
          </form>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, textAlign: 'center' }}>Konfirmasi Transfer</h3>
            <div className="trx-amount" style={{ color: 'var(--info)' }}>{formatRupiah(nominal)}</div>
            <div className="trx-summary">
              <div className="trx-summary-row"><span>Dari</span><span>{tabDari?.namaRekening}</span></div>
              <div className="trx-summary-row"><span>No. Rekening Asal</span><span className="td-mono">{dari}</span></div>
              <div className="trx-summary-row"><span>Kepada</span><span>{tabKe?.namaRekening}</span></div>
              <div className="trx-summary-row"><span>No. Rekening Tujuan</span><span className="td-mono">{ke}</span></div>
              <div className="trx-summary-row"><span>Jumlah</span><span style={{ color: 'var(--info)', fontWeight: 700 }}>{formatRupiah(nominal)}</span></div>
              <div className="trx-summary-row"><span>Saldo Asal Setelah</span><span style={{ color: 'var(--accent)', fontWeight: 700 }}>{formatRupiah((tabDari?.saldo || 0) - nominal)}</span></div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setStep(1)}>Ubah</button>
              <button id="btn-proses-transfer" className="btn btn-primary" style={{ flex: 2 }} onClick={handleProses}>
                🔄 Proses Transfer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
