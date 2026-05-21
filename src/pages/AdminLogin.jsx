import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { ADMIN_USERNAME, ADMIN_PASSWORD } from '../data/portfolioData';

export default function AdminLogin() {
  const { data, isAdmin, login } = usePortfolio();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAdmin) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      login();
      navigate('/admin', { replace: true });
    } else {
      setError('Invalid credentials');
      setTimeout(() => setError(''), 2500);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-primary)',
      position: 'relative'
    }}>
      <div style={{
        position: 'absolute', top: '20%', left: '10%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(0,212,170,0.06) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '10%',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(77,166,255,0.05) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />

      <div style={{
        width: '100%', maxWidth: '400px',
        padding: '2.5rem',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-card)',
        borderRadius: '20px',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: 56, height: 56,
            background: 'linear-gradient(135deg, var(--accent-teal-dim), rgba(77,166,255,0.1))',
            border: '1px solid rgba(0,212,170,0.25)',
            borderRadius: '16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem',
            margin: '0 auto 1rem'
          }}>
            {'\uD83E\uDDEC'}
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            fontWeight: 400,
            color: 'var(--text-primary)',
            marginBottom: '0.3rem'
          }}>
            Admin Login
          </h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {data.personal.name} · Portfolio
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
              color: 'var(--text-muted)', letterSpacing: '0.12em',
              textTransform: 'uppercase', marginBottom: '0.4rem'
            }}>
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={e => { setUsername(e.target.value); setError(''); }}
              style={{
                width: '100%', padding: '0.7rem 1rem',
                background: 'var(--bg-primary)',
                border: `1px solid ${error ? '#ef4444' : 'var(--border-card)'}`,
                borderRadius: '10px',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
              onBlur={e => e.target.style.borderColor = error ? '#ef4444' : 'var(--border-card)'}
              placeholder="Enter username"
              autoFocus
            />
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
              color: 'var(--text-muted)', letterSpacing: '0.12em',
              textTransform: 'uppercase', marginBottom: '0.4rem'
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              style={{
                width: '100%', padding: '0.7rem 1rem',
                background: 'var(--bg-primary)',
                border: `1px solid ${error ? '#ef4444' : 'var(--border-card)'}`,
                borderRadius: '10px',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
              onBlur={e => e.target.style.borderColor = error ? '#ef4444' : 'var(--border-card)'}
              placeholder="Enter password"
            />
          </div>

          {error && (
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
              color: '#ef4444', marginBottom: '1rem',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          <button type="submit" style={{
            width: '100%', padding: '0.8rem',
            background: 'linear-gradient(135deg, var(--accent-teal) 0%, #00a884 100%)',
            border: 'none', borderRadius: '10px',
            color: 'var(--bg-primary)',
            fontSize: '0.9rem', fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.3s',
            fontFamily: 'var(--font-body)'
          }}
          onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 8px 24px rgba(0,212,170,0.3)'; }}
          onMouseLeave={e => { e.target.style.transform = 'none'; e.target.style.boxShadow = 'none'; }}
          >
            Sign In
          </button>
        </form>

        <button
          onClick={() => navigate('/')}
          style={{
            display: 'block', margin: '1.25rem auto 0',
            background: 'none', border: 'none',
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.06em',
            transition: 'color 0.2s'
          }}
          onMouseEnter={e => e.target.style.color = 'var(--accent-teal)'}
          onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
        >
          {'\u2190'} Back to Portfolio
        </button>
      </div>
    </div>
  );
}
