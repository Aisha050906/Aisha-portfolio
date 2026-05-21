import { usePortfolio } from '../context/PortfolioContext';
import { useInView } from '../hooks/useInView';

const typeConfig = {
  education: { color: 'var(--accent-teal)', icon: '\uD83C\uDF93', label: 'Education' },
  milestone: { color: 'var(--accent-blue)', icon: '\uD83C\uDFDB\uFE0F', label: 'Milestone' },
  current: { color: '#f59e0b', icon: '\u26A1', label: 'Current' },
  future: { color: 'var(--accent-violet)', icon: '\uD83D\uDD2D', label: 'Future' }
};

export default function TimelineSection() {
  const { data } = usePortfolio();
  const [ref, inView] = useInView();
  const timelineItems = data.vars?.linkedTimeline || data.timeline;

  return (
    <section id="timeline" style={{ padding: 'var(--section-padding)' }}>
      <div className="container">
        <div ref={ref} style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)'
        }}>
          <div className="section-label">Journey</div>
          <h2 className="section-title">
            Academic <em style={{ color: 'var(--accent-teal)', fontStyle: 'italic' }}>Timeline</em>
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '4rem' }}>
            Every chapter of learning, from the first steps to the horizon ahead.
          </p>

          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: '50%',
              top: 0, bottom: 0,
              width: '1px',
              background: 'linear-gradient(to bottom, transparent, var(--accent-teal), var(--accent-teal), var(--accent-violet), transparent)',
              transform: 'translateX(-50%)',
              opacity: 0.3
            }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {timelineItems.map((item, i) => {
                const cfg = typeConfig[item.type] || typeConfig.education;
                const isLeft = i % 2 === 0;
                return (
                  <div key={item.id} style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto 1fr',
                    gap: '2rem',
                    alignItems: 'center',
                    marginBottom: '1rem',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : `translateX(${isLeft ? '-30px' : '30px'})`,
                    transition: `all 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 0.1}s`
                  }}>
                    <div style={{ textAlign: 'right' }}>
                      {isLeft ? (
                        <TimelineCard item={item} cfg={cfg} align="right" />
                      ) : (
                        <div style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          color: 'var(--text-muted)',
                          letterSpacing: '0.1em'
                        }}>{item.year}</div>
                      )}
                    </div>

                    <div style={{
                      width: '14px', height: '14px',
                      borderRadius: '50%',
                      background: cfg.color,
                      boxShadow: `0 0 0 4px rgba(6,9,15,1), 0 0 0 5px ${cfg.color}44`,
                      flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }} />

                    <div>
                      {!isLeft ? (
                        <TimelineCard item={item} cfg={cfg} align="left" />
                      ) : (
                        <div style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          color: 'var(--text-muted)',
                          letterSpacing: '0.1em'
                        }}>{item.year}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #timeline .container > div > div > div > div {
            grid-template-columns: auto 1fr !important;
            text-align: left !important;
          }
        }
      `}</style>
    </section>
  );
}

function TimelineCard({ item, cfg, align }) {
  return (
    <div style={{
      padding: '1.25rem 1.5rem',
      background: 'var(--bg-card)',
      border: `1px solid ${cfg.color}22`,
      borderRadius: '12px',
      textAlign: align === 'left' ? 'left' : 'right',
      position: 'relative',
      maxWidth: '380px',
      marginLeft: align === 'left' ? '0' : 'auto'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: align === 'left' ? 'flex-start' : 'flex-end', marginBottom: '0.4rem' }}>
        {align === 'right' && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: cfg.color, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{cfg.label}</span>
        )}
        <span>{cfg.icon}</span>
        {align === 'left' && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: cfg.color, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{cfg.label}</span>
        )}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 500, marginBottom: '0.4rem' }}>
        {item.event}
      </div>
      <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {item.description}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
        {item.year}
      </div>
      {item.type === 'current' && (
        <div style={{
          position: 'absolute', top: '0.75rem', right: align === 'left' ? '0.75rem' : 'auto', left: align === 'right' ? '0.75rem' : 'auto',
          display: 'flex', alignItems: 'center', gap: '0.35rem'
        }}>
          <div style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: '#f59e0b',
            animation: 'pulse-glow 1.5s ease-in-out infinite'
          }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: '#f59e0b', letterSpacing: '0.1em' }}>NOW</span>
        </div>
      )}
    </div>
  );
}
