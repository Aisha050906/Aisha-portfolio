import { usePortfolio } from '../context/PortfolioContext';

export default function Footer() {
  const { data, vars } = usePortfolio();

  return (
    <footer style={{
      padding: '3rem 0',
      borderTop: '1px solid var(--border-subtle)',
      position: 'relative', zIndex: 2
    }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: 28, height: 28,
              background: 'linear-gradient(135deg, var(--accent-teal), var(--accent-blue))',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.75rem'
            }}>{'\uD83E\uDDEC'}</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              {vars.personalName}
            </span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
            {'\u00A9'} {new Date().getFullYear()} · {vars.footerCourseLabel} · {vars.footerUniversityShort}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
            BUILT WITH {'\uD83E\uDDEC'} SCIENCE & CODE
          </div>
        </div>
      </div>
    </footer>
  );
}
