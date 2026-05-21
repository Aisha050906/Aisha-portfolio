import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

function DNACanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const h = canvas.height;
      const amplitude = Math.min(60, canvas.width * 0.12);
      const spacing = 18;
      const numPoints = Math.floor(h / spacing) + 2;

      for (let i = 0; i < numPoints; i++) {
        const y = (i * spacing) - (t % spacing);
        const phase = (i * spacing - t) * 0.04;
        const x1 = cx + Math.sin(phase) * amplitude;
        const x2 = cx + Math.sin(phase + Math.PI) * amplitude;
        const alpha = 0.06 + 0.04 * Math.sin(phase * 2);
        ctx.strokeStyle = `rgba(0, 212, 170, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
      }

      ctx.beginPath();
      for (let y = 0; y < h + 20; y += 2) {
        const phase = (y - t) * 0.04;
        const x = cx + Math.sin(phase) * amplitude;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(0, 212, 170, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      for (let y = 0; y < h + 20; y += 2) {
        const phase = (y - t) * 0.04;
        const x = cx + Math.sin(phase + Math.PI) * amplitude;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(77, 166, 255, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      for (let i = 0; i < numPoints; i++) {
        const y = (i * spacing) - (t % spacing);
        const phase = (i * spacing - t) * 0.04;
        const x = cx + Math.sin(phase) * amplitude;
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 170, 0.7)`;
        ctx.fill();
      }

      for (let i = 0; i < numPoints; i++) {
        const y = (i * spacing) - (t % spacing);
        const phase = (i * spacing - t) * 0.04;
        const x = cx + Math.sin(phase + Math.PI) * amplitude;
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(77, 166, 255, 0.6)`;
        ctx.fill();
      }

      t += 0.5;
      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      width: '100%', height: '100%',
      opacity: 0.8
    }} />
  );
}

function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: -Math.random() * 0.4 - 0.1,
      alpha: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.5 ? '0, 212, 170' : '77, 166, 255'
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 1, opacity: 0.6 }} />;
}

export default function HeroSection() {
  const { data, vars } = usePortfolio();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Particles />
      <section id="hero" style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '80px'
      }}>
        <div style={{
          position: 'absolute', top: '20%', left: '10%',
          width: 'clamp(250px, 40vw, 500px)', height: 'clamp(250px, 40vw, 500px)',
          background: 'radial-gradient(circle, rgba(0,212,170,0.06) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none', zIndex: 0
        }} />
        <div style={{
          position: 'absolute', top: '40%', right: '5%',
          width: 'clamp(200px, 30vw, 400px)', height: 'clamp(200px, 30vw, 400px)',
          background: 'radial-gradient(circle, rgba(77,166,255,0.05) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none', zIndex: 0
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: '1fr auto', gap: 'clamp(2rem, 5vw, 4rem)', alignItems: 'center' }}>
          <div>
            <div style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1) 0.1s'
            }}>
              <div className="section-label">Academic Portfolio</div>
            </div>

            <div style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1) 0.25s'
            }}>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 300,
                lineHeight: 1.0,
                letterSpacing: '-0.02em',
                marginBottom: '0.25rem',
                color: 'var(--text-primary)'
              }}>
                {vars.personalFirstName}
              </h1>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 600,
                lineHeight: 1.0,
                letterSpacing: '-0.02em',
                marginBottom: '1.5rem',
                background: 'linear-gradient(135deg, var(--accent-teal) 0%, var(--accent-blue) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                {vars.personalLastName}
              </h1>
            </div>

            <div style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1) 0.4s'
            }}>
              <div style={{
                display: 'flex', flexWrap: 'wrap', gap: '0.5rem',
                marginBottom: '1.5rem'
              }}>
                {[
                  vars.currentAcademicLabel,
                  vars.academicUniversity,
                  vars.currentAcademicSummary
                ].map((tag, i) => (
                  <span key={i} style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    padding: '0.35rem 0.8rem',
                    background: i === 0 ? 'var(--accent-teal-dim)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${i === 0 ? 'rgba(0,212,170,0.3)' : 'var(--border-subtle)'}`,
                    borderRadius: '100px',
                    color: i === 0 ? 'var(--accent-teal)' : 'var(--text-secondary)',
                    letterSpacing: '0.05em'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              <p style={{
                fontSize: '1.1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.75,
                maxWidth: '560px',
                marginBottom: '2.5rem',
                fontStyle: 'italic',
                fontFamily: 'var(--font-display)',
                fontWeight: 300
              }}>
                "{vars.personalTagline}"
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button className="btn-primary" onClick={() => scrollTo('about')}>
                  <span>Explore Portfolio</span>
                  <span>↓</span>
                </button>
                <button className="btn-secondary" onClick={() => scrollTo('contact')}>
                  <span>Get in Touch</span>
                </button>
                {vars.personalResumeUrl && (
                  <a href={vars.personalResumeUrl} download className="btn-secondary" style={{ textDecoration: 'none' }}>
                    <span>{'\uD83D\uDCC4'}</span>
                    <span>Resume</span>
                  </a>
                )}
              </div>
            </div>

            <div style={{
              display: 'flex', gap: '3rem', marginTop: '4rem', paddingTop: '2rem',
              borderTop: '1px solid var(--border-subtle)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1) 0.6s',
              flexWrap: 'wrap'
            }}>
              {[
                { num: vars.personalAge, label: 'Years Old' },
                { num: vars.academicSemesterLabel, label: 'Current Semester' },
                { num: data.researchInterests.length, label: 'Research Areas' },
                { num: data.skills.length, label: 'Skills' }
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 500,
                    color: 'var(--accent-teal)',
                    lineHeight: 1
                  }}>{stat.num}</div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    marginTop: '0.25rem'
                  }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            position: 'relative',
            width: 'clamp(100px, 12vw, 140px)',
            height: 'clamp(350px, 50vh, 520px)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(40px)',
            transition: 'all 1s cubic-bezier(0.4,0,0.2,1) 0.5s'
          }} className="dna-panel">
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, transparent 0%, var(--accent-teal-dim) 30%, var(--accent-teal-dim) 70%, transparent 100%)',
              borderRadius: '70px',
              border: '1px solid var(--border-subtle)'
            }} />
            <DNACanvas />
            <div style={{
              position: 'absolute', bottom: '1.5rem', left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-mono)', fontSize: '0.55rem',
              color: 'var(--accent-teal)', letterSpacing: '0.15em',
              textTransform: 'uppercase', whiteSpace: 'nowrap'
            }}>
              DNA Helix
            </div>
          </div>
        </div>

        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          opacity: visible ? 0.5 : 0,
          transition: 'opacity 1s 1s',
          animation: 'float 2s ease-in-out infinite'
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--accent-teal), transparent)' }} />
        </div>

        <style>{`
          @media (max-width: 900px) { .dna-panel { display: none !important; } }
          @media (max-width: 768px) {
            #hero .container { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}
