import { usePortfolio } from '../context/PortfolioContext';
import { useInView } from '../hooks/useInView';

const categoryColors = {
  'Core Science': 'var(--accent-teal)',
  'Practical Skills': 'var(--accent-blue)',
  'Analytical': 'var(--accent-violet)'
};

export default function SkillsSection() {
  const { data } = usePortfolio();
  const [ref, inView] = useInView();

  const grouped = data.skills.reduce((acc, skill) => {
    const cat = skill.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" style={{
      padding: 'var(--section-padding)',
      background: 'linear-gradient(180deg, transparent 0%, rgba(77,166,255,0.02) 50%, transparent 100%)'
    }}>
      <div className="container">
        <div ref={ref} style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'clamp(2rem, 5vw, 5rem)', alignItems: 'start' }}>
            <div>
              <div className="section-label">Competencies</div>
              <h2 className="section-title">Skills &amp; <em style={{ color: 'var(--accent-blue)', fontStyle: 'italic' }}>Expertise</em></h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '2rem' }}>
                Building a strong toolkit of laboratory, analytical, and communication skills alongside my academic foundations.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {Object.entries(categoryColors).map(([cat, color]) => (
                  <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 'clamp(6px, 1vw, 8px)', height: 'clamp(6px, 1vw, 8px)', borderRadius: '50%', background: color }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}>{cat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(1.5rem, 4vh, 2.5rem)' }}>
              {Object.entries(grouped).map(([category, skills]) => (
                <div key={category}>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                    letterSpacing: '0.2em', color: categoryColors[category] || 'var(--accent-teal)',
                    textTransform: 'uppercase', marginBottom: '1.25rem',
                    paddingBottom: '0.75rem', borderBottom: `1px solid ${categoryColors[category] || 'var(--accent-teal)'}22`
                  }}>
                    {category}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {skills.map((skill, i) => (
                      <SkillBar key={skill.id} skill={skill} index={i} inView={inView} color={categoryColors[category]} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #skills .container > div > div { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}

function SkillBar({ skill, index, inView, color }) {
  const barColor = color || 'var(--accent-teal)';
  return (
    <div style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'none' : 'translateX(-20px)',
      transition: `all 0.6s cubic-bezier(0.4,0,0.2,1) ${index * 0.08}s`
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 400 }}>{skill.name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: barColor }}>{skill.level}%</span>
      </div>
      <div style={{
        height: 'clamp(2px, 0.5vh, 3px)',
        background: 'rgba(255,255,255,0.06)',
        borderRadius: '2px',
        overflow: 'hidden'
      }}>
        <div style={{
          height: '100%',
          width: inView ? `${skill.level}%` : '0%',
          background: `linear-gradient(90deg, ${barColor}, ${barColor}88)`,
          borderRadius: '2px',
          transition: `width 1.2s cubic-bezier(0.4,0,0.2,1) ${index * 0.1 + 0.3}s`,
          boxShadow: `0 0 8px ${barColor}66`
        }} />
      </div>
    </div>
  );
}
