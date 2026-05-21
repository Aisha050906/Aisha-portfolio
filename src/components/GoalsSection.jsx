import { usePortfolio } from '../context/PortfolioContext';
import { useInView } from '../hooks/useInView';

export default function GoalsSection() {
  const { data, vars } = usePortfolio();
  const [ref, inView] = useInView();

  return (
    <section id="goals" style={{ padding: 'var(--section-padding)' }}>
      <div className="container">
        <div ref={ref} style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            <div>
              <div className="section-label">Vision</div>
              <h2 className="section-title">
                Future <em style={{ color: 'var(--accent-blue)', fontStyle: 'italic' }}>Goals</em>
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: '2rem' }}>
                My aspirations are rooted in a deep commitment to science and its power to transform human health. Each goal is a step toward contributing meaningfully to biomedical research.
              </p>

              <div style={{
                padding: '1.5rem',
                background: 'linear-gradient(135deg, var(--accent-blue-dim), rgba(0,212,170,0.05))',
                border: '1px solid var(--border-card)',
                borderRadius: '14px'
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem', fontStyle: 'italic', fontWeight: 300,
                  color: 'var(--text-secondary)', lineHeight: 1.7
                }}>
                  "Science is not just a career — it's a calling to understand, innovate, and heal."
                </div>
                <div style={{ marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                  — {vars.personalName}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {data.goals.map((goal, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '1rem',
                  padding: '1.25rem 1.5rem',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-card)',
                  borderRadius: '12px',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateX(30px)',
                  transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s, background 0.2s, border-color 0.2s`,
                  cursor: 'default'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--bg-card-hover)';
                  e.currentTarget.style.borderColor = 'rgba(0,212,170,0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--bg-card)';
                  e.currentTarget.style.borderColor = 'var(--border-card)';
                }}
                >
                  <div style={{
                    width: '28px', height: '28px',
                    background: 'var(--accent-teal-dim)',
                    border: '1px solid rgba(0,212,170,0.2)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                    fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent-teal)'
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, paddingTop: '0.15rem' }}>
                    {goal}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #goals .container > div > div { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
