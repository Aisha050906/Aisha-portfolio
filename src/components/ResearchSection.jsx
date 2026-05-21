import { usePortfolio } from '../context/PortfolioContext';
import { useInView } from '../hooks/useInView';

export default function ResearchSection() {
  const { data } = usePortfolio();
  const [ref, inView] = useInView();

  return (
    <section id="research" style={{
      padding: 'var(--section-padding)',
      background: 'linear-gradient(180deg, transparent 0%, rgba(0,212,170,0.02) 50%, transparent 100%)'
    }}>
      <div className="container">
        <div ref={ref} style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 5vh, 4rem)' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>
              <span style={{ display: 'block', width: 'clamp(1rem, 3vw, 2rem)', height: '1px', background: 'var(--accent-teal)' }} />
              Research Focus
              <span style={{ display: 'block', width: 'clamp(1rem, 3vw, 2rem)', height: '1px', background: 'var(--accent-teal)' }} />
            </div>
            <h2 className="section-title" style={{ textAlign: 'center' }}>
              Areas of <em style={{ color: 'var(--accent-teal)', fontStyle: 'italic' }}>Scientific Inquiry</em>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto', textAlign: 'center' }}>
              Driven by curiosity and a desire to understand life at its most fundamental level — from molecules to medicine.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(1rem, 2.5vw, 1.5rem)'
          }}>
            {data.researchInterests.map((interest, i) => (
              <ResearchCard key={interest.id} interest={interest} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResearchCard({ interest, index, inView }) {
  return (
    <div
      className="glass-card"
      style={{
        padding: 'clamp(1rem, 3vw, 2rem)',
        position: 'relative',
        overflow: 'hidden',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(30px)',
        transition: `all 0.7s cubic-bezier(0.4,0,0.2,1) ${index * 0.1}s`,
        cursor: 'default'
      }}
    >
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 'clamp(70px, 15vw, 100px)', height: 'clamp(70px, 15vw, 100px)',
        background: 'radial-gradient(circle, rgba(0,212,170,0.08), transparent)',
        borderRadius: '50%',
        transform: 'translate(30%, -30%)'
      }} />

      <div style={{
        position: 'absolute', top: '1.25rem', right: '1.5rem',
        fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
        color: 'var(--text-muted)', letterSpacing: '0.1em'
      }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{interest.icon}</div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.3rem', fontWeight: 500,
        color: 'var(--text-primary)', marginBottom: '0.75rem', lineHeight: 1.2
      }}>
        {interest.title}
      </h3>

      <p style={{
        fontSize: '0.875rem', color: 'var(--text-secondary)',
        lineHeight: 1.75, fontWeight: 300
      }}>
        {interest.description}
      </p>

      <div style={{
        marginTop: '1.5rem', paddingTop: '1rem',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex', alignItems: 'center', gap: '0.5rem'
      }}>
        <div style={{ width: 'clamp(4px, 1vw, 6px)', height: 'clamp(4px, 1vw, 6px)', borderRadius: '50%', background: 'var(--accent-teal)' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--accent-teal)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Active Interest
        </span>
      </div>
    </div>
  );
}
