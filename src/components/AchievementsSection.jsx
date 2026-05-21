import { usePortfolio } from '../context/PortfolioContext';
import { useInView } from '../hooks/useInView';

const categoryIcons = {
  Academic: '\uD83C\uDFC6',
  Education: '\uD83C\uDF93',
  Research: '\uD83D\uDD2C',
  Workshop: '\u2699\uFE0F',
  Award: '\uD83E\uDD47',
  Certificate: '\uD83D\uDCDC'
};

export default function AchievementsSection() {
  const { data } = usePortfolio();
  const [ref, inView] = useInView();

  if (!data.achievements || data.achievements.length === 0) {
    return null;
  }

  return (
    <section id="achievements" style={{
      padding: 'var(--section-padding)',
      background: 'linear-gradient(180deg, transparent 0%, rgba(167,139,250,0.02) 50%, transparent 100%)'
    }}>
      <div className="container">
        <div ref={ref} style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)'
        }}>
          <div className="section-label">Recognition</div>
          <h2 className="section-title">
            Achievements &amp; <em style={{ color: 'var(--accent-violet)', fontStyle: 'italic' }}>Milestones</em>
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '3.5rem' }}>
            Every step forward, documented — from academic milestones to workshops and beyond.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem'
          }}>
            {data.achievements.map((item, i) => {
              const icon = categoryIcons[item.category] || '\uD83C\uDF1F';
              return (
                <div key={item.id}
                  className="glass-card"
                  style={{
                    padding: '1.75rem',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'scale(0.95)',
                    transition: `all 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 0.1}s`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.75rem' }}>{icon}</span>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem' }}>
                      <span style={{
                        fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
                        padding: '0.2rem 0.6rem',
                        background: 'var(--accent-violet-dim)',
                        border: '1px solid rgba(167,139,250,0.2)',
                        borderRadius: '100px',
                        color: 'var(--accent-violet)', letterSpacing: '0.08em', textTransform: 'uppercase'
                      }}>
                        {item.category}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                        {item.year}
                      </span>
                    </div>
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontSize: '1.1rem',
                    fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.5rem'
                  }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
