import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BsBank2 } from 'react-icons/bs';
import { FiUser, FiLock, FiEye, FiEyeOff, FiLogIn } from 'react-icons/fi';

const USERS = [
  { id: 1, username: 'admin', password: 'admin123', nama: 'Administrator', role: 'admin' },
  { id: 2, username: 'teller01', password: 'teller123', nama: 'Teller 01', role: 'teller' },
  { id: 3, username: 'teller02', password: 'teller123', nama: 'Teller 02', role: 'teller' },
];

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const found = USERS.find(u => u.username === form.username && u.password === form.password);
      if (found) {
        login({ id: found.id, nama: found.nama, username: found.username, role: found.role });
        navigate('/dashboard');
      } else {
        setError('Username atau password salah!');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon"><BsBank2 /></div>
          <div className="auth-logo-text">
            <h1>Bank Mini</h1>
            <span>eTeller System</span>
          </div>
        </div>
        <div className="auth-divider" />
        <p className="auth-subtitle">Masukkan kredensial Anda untuk mengakses sistem</p>

        {error && (
          <div className="alert alert-danger" style={{ marginBottom: 20 }}>
            <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label htmlFor="username">Username</label>
            <div className="input-group">
              <span className="input-icon"><FiUser /></span>
              <input
                id="username"
                type="text"
                className="form-control"
                placeholder="Masukkan username..."
                value={form.username}
                onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                required
                autoFocus
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 24 }}>
            <label htmlFor="password">Password</label>
            <div className="input-group" style={{ position: 'relative' }}>
              <span className="input-icon"><FiLock /></span>
              <input
                id="password"
                type={showPass ? 'text' : 'password'}
                className="form-control"
                placeholder="Masukkan password..."
                value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                required
                style={{ paddingRight: 42 }}
              />
              <button
                type="button"
                onClick={() => setShowPass(p => !p)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }}
              >
                {showPass ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <button
            id="btn-login"
            type="submit"
            className="btn btn-accent btn-lg"
            disabled={loading}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="spinner" style={{ width: 16, height: 16, border: '2px solid rgba(0,0,0,0.3)', borderTop: '2px solid #000', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'inline-block' }} />
                Masuk...
              </span>
            ) : (
              <><FiLogIn /> Masuk ke Sistem</>
            )}
          </button>
        </form>

        <div style={{ marginTop: 24, padding: 14, background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border)' }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Demo Akun</p>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.8 }}>
            <span style={{ color: 'var(--accent)' }}>Admin:</span> admin / admin123<br />
            <span style={{ color: 'var(--accent)' }}>Teller:</span> teller01 / teller123
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
    </div>
  );
}
