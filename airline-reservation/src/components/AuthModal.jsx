import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, Loader, CheckCircle } from 'lucide-react';
import { useAuth } from '../App';

const API = 'http://localhost:5000/api';

/**
 * AuthModal – Login / Signup with real backend integration.
 * Uses global AuthContext so the whole app re-renders on login.
 */
const AuthModal = ({ onClose }) => {
  const { login } = useAuth();

  const [isLogin,   setIsLogin]   = useState(true);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [success,   setSuccess]   = useState('');
  const [showPass,  setShowPass]  = useState(false);

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/signup';
      const payload  = isLogin
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password };

      const res  = await fetch(`${API}${endpoint}`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setSuccess(isLogin ? 'Welcome back! Logging you in…' : 'Account created! Logging you in…');
        login(data.data);           // ← update global auth context
        setTimeout(onClose, 800);   // brief success flash then close
      } else {
        // surface validation errors if present
        if (data.errors && data.errors.length) {
          setError(data.errors.join(' '));
        } else {
          setError(data.message || 'Authentication failed.');
        }
      }
    } catch (err) {
      setError('Cannot connect to the backend server. Make sure it is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 10000, backdropFilter: 'blur(4px)',
    }}>
      <div
        className="modal-content auth-modal"
        onClick={e => e.stopPropagation()}
        style={{
          background: 'white', borderRadius: 16, width: '100%', maxWidth: 440,
          margin: 16, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.25)',
          animation: 'fadeInUp 0.25s ease',
        }}
      >
        {/* Hero */}
        <div style={{
          background: 'linear-gradient(135deg, #0f172a, #1e3a5f)',
          padding: '28px 28px 24px', color: 'white', position: 'relative',
        }}>
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 16, right: 16,
              background: 'rgba(255,255,255,0.1)', border: 'none',
              borderRadius: 8, padding: 8, cursor: 'pointer', color: 'white',
              display: 'flex', alignItems: 'center',
            }}
          >
            <X size={18} />
          </button>
          <div style={{ fontSize: 32, marginBottom: 8 }}>✈️</div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
            {isLogin ? 'Welcome Back' : 'Join AeroBooking'}
          </h2>
          <p style={{ margin: '6px 0 0', opacity: 0.7, fontSize: 14 }}>
            {isLogin
              ? 'Login to access your bookings and exclusive fares.'
              : 'Create an account to unlock member-only offers.'}
          </p>
        </div>

        {/* Form */}
        <div style={{ padding: '24px 28px 28px' }}>
          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <User size={13} /> Full Name
                </label>
                <input
                  type="text" name="name" placeholder="John Doe"
                  required value={formData.name} onChange={handleChange}
                  style={inputStyle}
                />
              </div>
            )}

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Mail size={13} /> Email Address
              </label>
              <input
                type="email" name="email" placeholder="you@example.com"
                required value={formData.email} onChange={handleChange}
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Lock size={13} /> Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password" placeholder="••••••••"
                  required minLength={6}
                  value={formData.password} onChange={handleChange}
                  style={{ ...inputStyle, paddingRight: 44 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af',
                    display: 'flex', alignItems: 'center',
                  }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div style={{
                background: '#fef2f2', border: '1px solid #fecaca',
                borderRadius: 8, padding: '10px 14px', marginBottom: 16,
                color: '#dc2626', fontSize: 13, lineHeight: 1.5,
              }}>
                {error}
              </div>
            )}

            {success && (
              <div style={{
                background: '#f0fdf4', border: '1px solid #bbf7d0',
                borderRadius: 8, padding: '10px 14px', marginBottom: 16,
                color: '#16a34a', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <CheckCircle size={15} /> {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '13px',
                background: loading ? '#94a3b8' : 'linear-gradient(135deg, #0066ff, #004cc4)',
                color: 'white', border: 'none', borderRadius: 10,
                fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'opacity 0.2s',
              }}
            >
              {loading
                ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Please wait…</>
                : (isLogin ? 'Log In' : 'Create Account')
              }
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 18, fontSize: 14, color: '#6b7280' }}>
            {isLogin ? "Don't have an account? " : 'Already a member? '}
            <button
              onClick={switchMode}
              style={{
                background: 'none', border: 'none', color: '#0066ff',
                fontWeight: 700, cursor: 'pointer', fontSize: 14,
              }}
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af', marginTop: 16 }}>
            By continuing, you agree to our Terms &amp; Privacy Policy.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

const inputStyle = {
  width: '100%', padding: '11px 14px',
  border: '1.5px solid #e5e7eb', borderRadius: 8,
  fontSize: 14, outline: 'none', boxSizing: 'border-box',
  transition: 'border-color 0.2s',
  fontFamily: 'inherit',
};

export default AuthModal;
