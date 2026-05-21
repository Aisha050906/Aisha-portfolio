import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ADMIN_SECRET_CODE } from '../data/portfolioData';

export default function FloatingAdminAccess() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code === ADMIN_SECRET_CODE) {
      setOpen(false);
      setCode('');
      navigate('/admin/login');
    } else {
      setError('Invalid access code');
      setTimeout(() => setError(''), 2000);
    }
  };

  return (
    <>
      <button
        onClick={() => { setOpen(!open); setCode(''); setError(''); }}
        style={{
          position: 'fixed', bottom: 'clamp(1rem, 3vh, 2rem)', right: 'clamp(1rem, 3vw, 2rem)',
          width: 'clamp(44px, 8vw, 48px)', height: 'clamp(44px, 8vw, 48px)',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-card)',
          borderRadius: '14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
          cursor: 'pointer',
          zIndex: 999,
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          transition: 'all 0.3s',
          color: open ? 'var(--accent-teal)' : 'var(--text-muted)'
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-teal)'; e.currentTarget.style.color = 'var(--accent-teal)'; }}
        onMouseLeave={e => { if (!open) { e.currentTarget.style.borderColor = 'var(--border-card)'; e.currentTarget.style.color = 'var(--text-muted)'; } }}
        title="Admin Access"
      >
        {open ? '\u2715' : '\u2699'}
      </button>

      {open && (
        <div style={{
          position: 'fixed', bottom: 'clamp(5rem, calc(8vw + 3rem), 5.5rem)', right: 'clamp(1rem, 3vw, 2rem)',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-card)',
          borderRadius: '14px',
          padding: 'clamp(1rem, 2vh, 1.25rem)',
          zIndex: 998,
          width: 'clamp(180px, 40vw, 240px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          animation: 'slideUp 0.25s cubic-bezier(0.34,1.56,0.64,1)'
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Admin Access
          </div>
          <form onSubmit={handleSubmit}>
            <input
              type="password"
              placeholder="Enter secret code..."
              value={code}
              onChange={e => { setCode(e.target.value); setError(''); }}
              autoFocus
              style={{
                width: '100%', padding: '0.6rem 0.9rem',
                background: 'var(--bg-primary)',
                border: `1px solid ${error ? '#ef4444' : 'var(--border-card)'}`,
                borderRadius: '8px',
                color: 'var(--text-primary)',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-mono)',
                outline: 'none',
                marginBottom: '0.6rem',
                transition: 'border-color 0.2s'
              }}
            />
            {error && (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#ef4444', marginBottom: '0.6rem' }}>
                {error}
              </div>
            )}
            <button type="submit" style={{
              width: '100%', padding: '0.6rem',
              background: 'var(--accent-teal-dim)',
              border: '1px solid rgba(0,212,170,0.3)',
              borderRadius: '8px',
              color: 'var(--accent-teal)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem', letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}>
              Unlock {'\u2192'}
            </button>
          </form>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
