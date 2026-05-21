import { usePortfolio } from '../context/PortfolioContext';
import { useInView } from '../hooks/useInView';

export default function ContactSection() {
  const { vars } = usePortfolio();
  const [ref, inView] = useInView();

  const links = [
    {
      label: 'Email',
      value: vars.personalEmail,
      href: `mailto:${vars.personalEmail}`,
      icon: '\u2709\uFE0F',
      color: 'var(--accent-teal)'
    },
    {
      label: 'LinkedIn',
      value: vars.personalLinkedin ? vars.personalLinkedin.replace(/^https?:\/\//, '').replace(/\/$/, '') : '',
      href: vars.personalLinkedin,
      icon: '\uD83D\uDCBC',
      color: 'var(--accent-blue)'
    },
    {
      label: 'GitHub',
      value: vars.personalGithub ? vars.personalGithub.replace(/^https?:\/\//, '').replace(/\/$/, '') : '',
      href: vars.personalGithub,
      icon: '\uD83D\uDCBB',
      color: 'var(--accent-violet)'
    },
    {
      label: 'Instagram',
      value: vars.personalInstagram ? `@${vars.personalInstagram.split('/').filter(Boolean).pop() || vars.personalInstagram.split('/').filter(Boolean).pop() || ''}` : '',
      href: vars.personalInstagram,
      icon: '\uD83D\uDCF8',
      color: '#f472b6'
    }
  ];

  return (
    <section id="contact" style={{
      padding: 'var(--section-padding)',
      background: 'linear-gradient(180deg, transparent 0%, rgba(0,212,170,0.03) 50%, transparent 100%)'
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
              Connect
              <span style={{ display: 'block', width: 'clamp(1rem, 3vw, 2rem)', height: '1px', background: 'var(--accent-teal)' }} />
            </div>
            <h2 className="section-title" style={{ textAlign: 'center' }}>
              Get in <em style={{ color: 'var(--accent-teal)', fontStyle: 'italic' }}>Touch</em>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'center', margin: '0 auto' }}>
              Whether you're a fellow researcher, mentor, or just curious — I'd love to connect and collaborate.
            </p>
          </div>

          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(0.75rem, 2vw, 1rem)', marginBottom: 'clamp(1.5rem, 4vh, 3rem)' }}>
              {links.map((link, i) => link.value && (
                <a
                  key={i}
                  href={link.href}
                  target={link.label !== 'Email' ? '_blank' : undefined}
                  rel="noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '1.25rem 1.5rem',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-card)',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(20px)',
                    transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s, background 0.2s, border-color 0.2s`
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--bg-card-hover)';
                    e.currentTarget.style.borderColor = 'rgba(0,212,170,0.3)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'var(--bg-card)';
                    e.currentTarget.style.borderColor = 'var(--border-card)';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  <div style={{
                    width: 'clamp(32px, 8vw, 40px)', height: 'clamp(32px, 8vw, 40px)',
                    background: `${link.color}15`,
                    border: `1px solid ${link.color}33`,
                    borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 'clamp(1rem, 1.5vw, 1.1rem)', flexShrink: 0
                  }}>
                    {link.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      {link.label}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '160px' }}>
                      {link.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {vars.personalResumeUrl ? (
              <a
                href={vars.personalResumeUrl}
                download
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: '0.75rem', padding: '1.1rem',
                  background: 'linear-gradient(135deg, var(--accent-teal) 0%, #00a884 100%)',
                  color: 'var(--bg-primary)', borderRadius: '12px',
                  fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none',
                  transition: 'all 0.3s',
                  boxShadow: '0 4px 20px rgba(0,212,170,0.2)'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,212,170,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,212,170,0.2)'; }}
              >
                <span>{'\uD83D\uDCC4'}</span>
                <span>Download Resume / CV</span>
              </a>
            ) : (
              <div style={{
                padding: '1.1rem',
                background: 'var(--bg-card)',
                border: '1px dashed var(--border-card)',
                borderRadius: '12px',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-mono)'
              }}>
                {'\uD83D\uDCC4'} Resume coming soon — check back later
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #contact .container > div > div > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
