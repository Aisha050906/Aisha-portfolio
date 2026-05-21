import { usePortfolio } from '../context/PortfolioContext';
import { useInView } from '../hooks/useInView';

const levelIcons = {
  'Undergraduate': '\uD83C\uDF93',
  'Intermediate (Class XII)': '\uD83D\uDCDA',
  'Matriculation (Class X)': '\uD83C\uDFEB'
};

export default function EducationSection() {
  const { data } = usePortfolio();
  const [ref, inView] = useInView();
  const educationRecords = data.vars?.linkedEducation || data.education;

  return (
    <section id="education" style={{ padding: 'var(--section-padding)' }}>
      <div className="container">
        <div ref={ref} style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>
              <span style={{ display: 'block', width: '2rem', height: '1px', background: 'var(--accent-teal)' }} />
              Education
              <span style={{ display: 'block', width: '2rem', height: '1px', background: 'var(--accent-teal)' }} />
            </div>
            <h2 className="section-title" style={{ textAlign: 'center' }}>
              Educational <em style={{ color: 'var(--accent-teal)', fontStyle: 'italic' }}>Background</em>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {educationRecords.map((edu, i) => (
              <EducationCard key={edu.id} edu={edu} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationCard({ edu, index, inView }) {
  const icon = levelIcons[edu.level] || '\uD83D\uDCD6';
  const isPursuing = edu.status === 'Pursuing';

  return (
    <div
      className="glass-card"
      style={{
        padding: '2rem',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(30px)',
        transition: `all 0.7s cubic-bezier(0.4,0,0.2,1) ${index * 0.15}s`,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {isPursuing && (
        <div style={{
          position: 'absolute', top: '1rem', right: '1rem',
          display: 'flex', alignItems: 'center', gap: '0.4rem',
          padding: '0.25rem 0.7rem',
          background: 'rgba(0,212,170,0.1)',
          border: '1px solid rgba(0,212,170,0.3)',
          borderRadius: '100px'
        }}>
          <div style={{
            width: '5px', height: '5px', borderRadius: '50%',
            background: 'var(--accent-teal)',
            animation: 'pulse-glow 1.5s ease-in-out infinite'
          }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--accent-teal)', letterSpacing: '0.1em' }}>CURRENT</span>
        </div>
      )}

      <div style={{
        width: 52, height: 52,
        background: isPursuing
          ? 'linear-gradient(135deg, var(--accent-teal-dim), rgba(77,166,255,0.1))'
          : 'rgba(255,255,255,0.04)',
        border: `1px solid ${isPursuing ? 'rgba(0,212,170,0.25)' : 'var(--border-card)'}`,
        borderRadius: '14px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.5rem',
        marginBottom: '1.25rem'
      }}>
        {icon}
      </div>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
        {edu.level}
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: '1.2rem',
        fontWeight: 500, color: 'var(--text-primary)',
        marginBottom: '0.5rem', lineHeight: 1.3
      }}>
        {edu.institution}
      </h3>

      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
        color: isPursuing ? 'var(--accent-teal)' : 'var(--accent-blue)',
        marginBottom: '0.75rem', letterSpacing: '0.05em'
      }}>
        {edu.degree}
      </div>

      <div style={{
        display: 'flex', gap: '0.75rem', marginBottom: '1rem',
        flexWrap: 'wrap'
      }}>
        {[edu.location, edu.year].map((tag, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
            color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem'
          }}>
            <span>{i === 0 ? '\uD83D\uDCCD' : '\uD83D\uDCC5'}</span>
            {tag}
          </span>
        ))}
      </div>

      <p style={{
        fontSize: '0.85rem', color: 'var(--text-secondary)',
        lineHeight: 1.7, borderTop: '1px solid var(--border-subtle)',
        paddingTop: '1rem'
      }}>
        {edu.description}
      </p>

      {edu.marks && !isPursuing && (
        <div style={{
          marginTop: '1rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          color: 'var(--text-muted)'
        }}>
          Completed: {edu.marks}
        </div>
      )}
    </div>
  );
}
