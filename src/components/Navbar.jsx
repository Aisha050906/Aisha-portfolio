import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';

export default function Navbar() {
  const { data, vars, isAdmin } = usePortfolio();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Research', href: '#research' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Skills', href: '#skills' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNav = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      padding: scrolled ? '0.75rem 5%' : '1.25rem 5%',
      background: scrolled ? 'rgba(6, 9, 15, 0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0, 212, 170, 0.08)' : '1px solid transparent',
      transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: 36, height: 36,
          background: 'linear-gradient(135deg, var(--accent-teal), var(--accent-blue))',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1rem'
        }}>{'\uD83E\uDDEC'}</div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 500, letterSpacing: '0.02em', color: 'var(--text-primary)' }}>
            {vars.personalFirstName} <span style={{ color: 'var(--accent-teal)' }}>{vars.personalLastName}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Academic Portfolio
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
        {navLinks.map(link => (
          <button
            key={link.label}
            onClick={() => handleNav(link.href)}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              color: 'var(--text-secondary)',
              fontWeight: 400,
              letterSpacing: '0.02em',
              transition: 'color 0.2s',
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '0.25rem 0',
              borderBottom: '1px solid transparent'
            }}
            onMouseEnter={e => { e.target.style.color = 'var(--accent-teal)'; e.target.style.borderBottomColor = 'var(--accent-teal)'; }}
            onMouseLeave={e => { e.target.style.color = 'var(--text-secondary)'; e.target.style.borderBottomColor = 'transparent'; }}
          >
            {link.label}
          </button>
        ))}
        {isAdmin && (
          <button
            onClick={() => navigate('/admin')}
            style={{
              padding: '0.4rem 1rem',
              background: 'var(--accent-teal-dim)',
              border: '1px solid var(--accent-teal)',
              borderRadius: 6,
              color: 'var(--accent-teal)',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.05em',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            Admin Panel
          </button>
        )}
      </div>

      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          display: 'none',
          flexDirection: 'column', gap: '5px',
          background: 'none', border: 'none', cursor: 'pointer', padding: '4px'
        }}
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: 24, height: 1.5,
            background: 'var(--accent-teal)',
            transition: 'all 0.3s',
            transform: mobileOpen ? (i === 0 ? 'translateY(6.5px) rotate(45deg)' : i === 2 ? 'translateY(-6.5px) rotate(-45deg)' : 'scaleX(0)') : 'none'
          }} />
        ))}
      </button>

      {mobileOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'rgba(6, 9, 15, 0.98)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '1.5rem 5%',
          display: 'flex', flexDirection: 'column', gap: '1rem'
        }}>
          {navLinks.map(link => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                background: 'none', border: 'none',
                textAlign: 'left', padding: '0.5rem 0',
                borderBottom: '1px solid var(--border-subtle)',
                cursor: 'pointer', fontFamily: 'var(--font-body)'
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => { setMobileOpen(false); navigate('/admin/login'); }}
            style={{
              color: 'var(--accent-teal)',
              fontSize: '1rem',
              background: 'var(--accent-teal-dim)',
              border: '1px solid rgba(0,212,170,0.2)',
              textAlign: 'left', padding: '0.5rem 0.75rem',
              borderRadius: '8px', marginTop: '0.25rem',
              cursor: 'pointer', fontFamily: 'var(--font-body)'
            }}
          >
            {'\u2699'} Admin
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
