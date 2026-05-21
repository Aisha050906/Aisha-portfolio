import { usePortfolio } from '../context/PortfolioContext';
import { useInView } from '../hooks/useInView';

export default function AboutSection() {
  const { data, vars } = usePortfolio();
  const [ref, inView] = useInView();

  return (
    <section id="about" style={{ padding: 'var(--section-padding)' }}>
      <div className="container">
        <div ref={ref} style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'clamp(2rem, 5vw, 5rem)', alignItems: 'center' }}>
            <div>
              <div className="section-label">About</div>
              <h2 className="section-title">
                Academic <em style={{ color: 'var(--accent-teal)', fontStyle: 'italic' }}>Journey</em>
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                {vars.personalBio}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {data.education.map(edu => (
                  <div key={edu.id} style={{
                    padding: '0.6rem 1rem',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-card)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', gap: '0.5rem'
                  }}>
                    <span style={{ fontSize: '1rem' }}>
                      {edu.level === 'Undergraduate' ? '\uD83C\uDF93' : edu.level === 'Intermediate (Class XII)' ? '\uD83D\uDCDA' : '\uD83C\uDFEB'}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{edu.level}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{
                padding: 'clamp(1rem, 3vw, 2rem)',
                background: 'linear-gradient(135deg, var(--accent-teal-dim), rgba(77,166,255,0.05))',
                border: '1px solid var(--border-card)',
                borderRadius: '20px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute', top: '-50px', right: '-50px',
                  width: 'clamp(150px, 20vw, 200px)', height: 'clamp(150px, 20vw, 200px)',
                  background: 'radial-gradient(circle, rgba(0,212,170,0.08), transparent)',
                  borderRadius: '50%'
                }} />
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  color: 'var(--accent-teal)',
                  marginBottom: '1.5rem',
                  lineHeight: 1.2
                }}>
                  {vars.personalName}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.5rem, 2vh, 1rem)' }}>
                  {[
                    { label: 'Age', value: `${vars.personalAge} years` },
                    { label: 'Location', value: vars.personalLocation },
                    { label: 'University', value: vars.academicUniversity },
                    { label: 'Degree', value: vars.currentAcademicLabel },
                    { label: 'Current Year', value: vars.currentAcademicSummary }
                  ].map((item, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      padding: '0.6rem 0',
                      borderBottom: i < 4 ? '1px solid var(--border-subtle)' : 'none'
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.65rem',
                        color: 'var(--text-muted)',
                        width: '100px',
                        flexShrink: 0,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        paddingTop: '0.1rem'
                      }}>
                        {item.label}
                      </span>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #about .container > div > div { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
