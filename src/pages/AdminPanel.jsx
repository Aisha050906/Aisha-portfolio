import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';

const tabs = [
  { id: 'personal', label: 'Personal', icon: '\uD83D\uDC64' },
  { id: 'academic', label: 'Academic', icon: '\uD83C\uDF93' },
  { id: 'skills', label: 'Skills', icon: '\u26A1' },
  { id: 'research', label: 'Research', icon: '\uD83D\uDD2C' },
  { id: 'achievements', label: 'Achievements', icon: '\uD83C\uDFC6' },
  { id: 'goals', label: 'Goals', icon: '\uD83C\uDFAF' },
  { id: 'education', label: 'Education', icon: '\uD83D\uDCDA' }
];

export default function AdminPanel() {
  const { data, isAdmin, logout, updateData, updateField, resetToDefault } = usePortfolio();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');
  const [saved, setSaved] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 768);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);

  useEffect(() => {
    if (!isAdmin) navigate('/admin/login');
  }, [isAdmin]);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setSidebarOpen(true);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const selectTab = (id) => {
    setActiveTab(id);
    if (window.innerWidth <= 768) setSidebarOpen(false);
  };

  if (!isAdmin) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-card)',
        padding: 'clamp(0.75rem, 2vh, 1rem) clamp(1rem, 3vw, 2rem)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        position: 'sticky', top: 0, zIndex: 100,
        gap: 'clamp(0.5rem, 2vw, 1rem)',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.5rem, 1vw, 1rem)' }}>
          <button onClick={() => setSidebarOpen(o => !o)} className="hamburger-btn" style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-secondary)', fontSize: '1.3rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '0.25rem', borderRadius: '6px',
            transition: 'all 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-teal)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
            {sidebarOpen ? '\u2715' : '\u2630'}
          </button>
          <span style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>{'\uD83E\uDDEC'}</span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.9rem, 1.5vw, 1rem)', color: 'var(--text-primary)' }}>Admin Dashboard</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.5rem, 0.8vw, 0.6rem)', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>AISHA KUMARI · PORTFOLIO</div>
          </div>
          {saved && (
            <div style={{
              padding: 'clamp(0.2rem, 0.5vh, 0.3rem) clamp(0.6rem, 1vw, 0.8rem)',
              background: 'var(--accent-teal-dim)',
              border: '1px solid rgba(0,212,170,0.3)',
              borderRadius: '100px',
              fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.55rem, 0.8vw, 0.65rem)',
              color: 'var(--accent-teal)', letterSpacing: '0.1em',
              animation: 'slideUp 0.3s ease',
              whiteSpace: 'nowrap'
            }}>
              {'\u2713'} Saved
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 'clamp(0.5rem, 1vw, 0.75rem)', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <button onClick={() => navigate('/')} style={btnGhostStyle}>
            View Site {'\u2192'}
          </button>
          <button onClick={() => { if(confirm('Reset all data to defaults?')) { resetToDefault(); showSaved(); } }} style={{ ...btnGhostStyle, color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}>
            Reset
          </button>
          <button onClick={() => { logout(); navigate('/'); }} style={{ ...btnGhostStyle, color: '#f59e0b', borderColor: 'rgba(245,158,11,0.2)' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, minHeight: '0', overflow: 'hidden', position: 'relative' }}>
        {(sidebarOpen || !isMobile) && (
          <>
            {isMobile && sidebarOpen && (
              <div onClick={() => setSidebarOpen(false)} style={{
                position: 'fixed', inset: 0, top: '57px',
                background: 'rgba(0,0,0,0.5)', zIndex: 98
              }} />
            )}
            <div className="admin-sidebar" style={{
              width: isMobile ? '250px' : 'clamp(200px, 22vw, 280px)', flexShrink: 0,
              background: 'var(--bg-secondary)',
              borderRight: isMobile ? 'none' : '1px solid var(--border-subtle)',
              padding: 'clamp(1rem, 2vh, 1.5rem) clamp(0.75rem, 1.5vw, 1rem)',
              display: 'flex', flexDirection: 'column', gap: '0.25rem',
              overflowY: 'auto',
              position: isMobile ? 'fixed' : 'relative',
              top: isMobile ? '57px' : 'auto',
              left: isMobile ? '0' : 'auto',
              bottom: isMobile ? '0' : 'auto',
              zIndex: isMobile ? 99 : 'auto',
              boxShadow: isMobile ? '4px 0 24px rgba(0,0,0,0.5)' : 'none'
            }}>
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => selectTab(tab.id)} style={{
                display: 'flex', alignItems: 'center', gap: 'clamp(0.5rem, 1vw, 0.75rem)',
                padding: 'clamp(0.6rem, 1vh, 0.7rem) clamp(0.7rem, 1.5vw, 0.9rem)',
                background: activeTab === tab.id ? 'var(--accent-teal-dim)' : 'transparent',
                border: `1px solid ${activeTab === tab.id ? 'rgba(0,212,170,0.2)' : 'transparent'}`,
                borderRadius: '8px',
                color: activeTab === tab.id ? 'var(--accent-teal)' : 'var(--text-muted)',
                fontSize: 'clamp(0.75rem, 1.2vw, 0.875rem)', fontFamily: 'var(--font-body)',
                cursor: 'pointer', textAlign: 'left', whiteSpace: 'nowrap'
              }}>
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
            </div>
          </>
        )}

        <div style={{ flex: 1, padding: 'clamp(1rem, 2.5vh, 2rem) clamp(1rem, 2.5vw, 2rem)', overflow: 'auto', minHeight: 0, width: '100%' }}>
          {activeTab === 'personal' && <PersonalEditor data={data} updateData={updateData} showSaved={showSaved} />}
          {activeTab === 'academic' && <AcademicEditor data={data} updateData={updateData} showSaved={showSaved} />}
          {activeTab === 'skills' && <SkillsEditor data={data} updateData={updateData} showSaved={showSaved} />}
          {activeTab === 'research' && <ResearchEditor data={data} updateData={updateData} showSaved={showSaved} />}
          {activeTab === 'achievements' && <AchievementsEditor data={data} updateData={updateData} showSaved={showSaved} />}
          {activeTab === 'goals' && <GoalsEditor data={data} updateData={updateData} showSaved={showSaved} />}
          {activeTab === 'education' && <EducationEditor data={data} updateData={updateData} showSaved={showSaved} />}
        </div>
      </div>

      <style>{`
        @keyframes slideUp { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        @media (min-width: 769px) {
          .hamburger-btn { display: none !important; }
        }
      `}</style>
    </div>
  );
}

const field = (extra = {}) => ({
  width: '100%', padding: '0.65rem 1rem',
  background: 'var(--bg-secondary)',
  border: '1px solid var(--border-card)',
  borderRadius: '8px', color: 'var(--text-primary)',
  fontSize: '0.9rem', fontFamily: 'var(--font-body)',
  outline: 'none', marginBottom: '1rem',
  transition: 'border-color 0.2s', ...extra
});

const labelStyle = {
  display: 'block',
  fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
  color: 'var(--text-muted)', letterSpacing: '0.12em',
  textTransform: 'uppercase', marginBottom: '0.4rem'
};

const sectionHead = { fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 400 };
const sectionSub = { fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.7 };

const btnGhostStyle = {
  padding: '0.4rem 1rem',
  background: 'transparent',
  border: '1px solid var(--border-card)',
  borderRadius: '8px',
  color: 'var(--text-secondary)',
  fontSize: '0.8rem', fontFamily: 'var(--font-mono)',
  letterSpacing: '0.06em', cursor: 'pointer',
  transition: 'all 0.2s'
};

const saveBtnStyle = {
  padding: '0.6rem 1.75rem',
  background: 'linear-gradient(135deg, var(--accent-teal), #00a884)',
  border: 'none', borderRadius: '8px',
  color: 'var(--bg-primary)', fontSize: '0.875rem', fontWeight: 500,
  fontFamily: 'var(--font-body)', cursor: 'pointer', transition: 'all 0.2s'
};

function Field({ label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {type === 'textarea' ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={{ ...field(), height: '100px', resize: 'vertical' }}
          onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
          onBlur={e => e.target.style.borderColor = 'var(--border-card)'}
        />
      ) : (
        <input type={type} value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={field()}
          onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
          onBlur={e => e.target.style.borderColor = 'var(--border-card)'}
        />
      )}
    </div>
  );
}

function PersonalEditor({ data, updateData, showSaved }) {
  const [form, setForm] = useState({ ...data.personal });
  const set = k => v => setForm(f => ({ ...f, [k]: v }));
  const save = () => { updateData('personal', form); showSaved(); };

  return (
    <div>
      <h2 style={sectionHead}>Personal Information</h2>
      <p style={sectionSub}>Edit your basic personal details shown across the portfolio.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.5rem' }}>
        <Field label="Full Name" value={form.name} onChange={set('name')} />
        <Field label="Age" value={form.age} onChange={set('age')} type="number" />
        <Field label="Location" value={form.location} onChange={set('location')} />
        <Field label="Email" value={form.email} onChange={set('email')} type="email" />
        <Field label="LinkedIn URL" value={form.linkedin} onChange={set('linkedin')} />
        <Field label="GitHub URL" value={form.github} onChange={set('github')} />
        <Field label="Instagram URL" value={form.instagram} onChange={set('instagram')} />
        <Field label="Resume / CV URL" value={form.resumeUrl} onChange={set('resumeUrl')} />
      </div>
      <Field label="Tagline (Hero Quote)" value={form.tagline} onChange={set('tagline')} placeholder="Your inspiring tagline..." />
      <Field label="Bio (About Section)" value={form.bio} onChange={set('bio')} type="textarea" placeholder="Write about yourself..." />
      <button style={saveBtnStyle} onClick={save}>Save Personal Info</button>
    </div>
  );
}

function AcademicEditor({ data, updateData, showSaved }) {
  const [form, setForm] = useState({ ...data.academic });
  const set = k => v => setForm(f => ({ ...f, [k]: v }));
  const save = () => { updateData('academic', form); showSaved(); };

  return (
    <div>
      <h2 style={sectionHead}>Academic Details</h2>
      <p style={sectionSub}>Update your current academic status and details.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.5rem' }}>
        <Field label="University" value={form.university} onChange={set('university')} />
        <Field label="Degree" value={form.degree} onChange={set('degree')} />
        <Field label="Course" value={form.course} onChange={set('course')} />
        <Field label="Current Semester" value={form.semester} onChange={set('semester')} type="number" />
        <Field label="Year (e.g. Second Year)" value={form.year} onChange={set('year')} />
        <Field label="CGPA (optional)" value={form.cgpa} onChange={set('cgpa')} placeholder="e.g. 8.5" />
      </div>
      <button style={saveBtnStyle} onClick={save}>Save Academic Info</button>
    </div>
  );
}

function SkillsEditor({ data, updateData, showSaved }) {
  const [skills, setSkills] = useState([...data.skills]);
  const update = (i, k, v) => setSkills(s => s.map((sk, idx) => idx === i ? { ...sk, [k]: v } : sk));
  const add = () => setSkills(s => [...s, { id: `s${Date.now()}`, name: '', level: 70, category: 'Core Science' }]);
  const remove = (i) => setSkills(s => s.filter((_, idx) => idx !== i));
  const save = () => { updateData('skills', skills); showSaved(); };

  return (
    <div>
      <h2 style={sectionHead}>Skills</h2>
      <p style={sectionSub}>Manage your skills and proficiency levels.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {skills.map((skill, i) => (
          <div key={skill.id || i} style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto',
            gap: '0.75rem', alignItems: 'center',
            padding: '1rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
            borderRadius: '10px'
          }}>
            <input value={skill.name} onChange={e => update(i, 'name', e.target.value)} placeholder="Skill name" style={{ ...field(), marginBottom: 0 }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-card)'} />
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Level: {skill.level}%</div>
              <input type="range" min="0" max="100" value={skill.level} onChange={e => update(i, 'level', parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-teal)' }} />
            </div>
            <select value={skill.category} onChange={e => update(i, 'category', e.target.value)}
              style={{ ...field(), marginBottom: 0, background: 'var(--bg-secondary)' }}>
              <option>Core Science</option>
              <option>Practical Skills</option>
              <option>Analytical</option>
              <option>General</option>
            </select>
            <button onClick={() => remove(i)} style={{ color: '#ef4444', fontSize: '1.1rem', background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}>{'\u2715'}</button>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button onClick={add} style={{ ...btnGhostStyle, color: 'var(--accent-teal)', borderColor: 'rgba(0,212,170,0.25)' }}>+ Add Skill</button>
        <button style={saveBtnStyle} onClick={save}>Save Skills</button>
      </div>
    </div>
  );
}

function ResearchEditor({ data, updateData, showSaved }) {
  const [items, setItems] = useState([...data.researchInterests]);
  const update = (i, k, v) => setItems(s => s.map((it, idx) => idx === i ? { ...it, [k]: v } : it));
  const add = () => setItems(s => [...s, { id: `r${Date.now()}`, title: '', description: '', icon: '\uD83D\uDD2C' }]);
  const remove = (i) => setItems(s => s.filter((_, idx) => idx !== i));
  const save = () => { updateData('researchInterests', items); showSaved(); };

  return (
    <div>
      <h2 style={sectionHead}>Research Interests</h2>
      <p style={sectionSub}>Manage your research focus areas.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
        {items.map((item, i) => (
          <div key={item.id || i} style={{ padding: '1.25rem', background: 'var(--bg-card)', border: '1px solid var(--border-card)', borderRadius: '12px', position: 'relative' }}>
            <button onClick={() => remove(i)} style={{ position: 'absolute', top: '1rem', right: '1rem', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{'\u2715'}</button>
            <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: '1rem', marginBottom: '0.5rem' }}>
              <div>
                <label style={labelStyle}>Icon</label>
                <input value={item.icon} onChange={e => update(i, 'icon', e.target.value)} style={{ ...field(), marginBottom: 0, textAlign: 'center', fontSize: '1.5rem' }}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-card)'} />
              </div>
              <div>
                <label style={labelStyle}>Title</label>
                <input value={item.title} onChange={e => update(i, 'title', e.target.value)} style={{ ...field(), marginBottom: 0 }} placeholder="Research area..."
                  onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-card)'} />
              </div>
            </div>
            <label style={labelStyle}>Description</label>
            <textarea value={item.description} onChange={e => update(i, 'description', e.target.value)}
              style={{ ...field({ height: '80px', resize: 'vertical' }), marginBottom: 0 }} placeholder="Describe this research area..."
              onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-card)'} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button onClick={add} style={{ ...btnGhostStyle, color: 'var(--accent-teal)', borderColor: 'rgba(0,212,170,0.25)' }}>+ Add Interest</button>
        <button style={saveBtnStyle} onClick={save}>Save Research</button>
      </div>
    </div>
  );
}

function AchievementsEditor({ data, updateData, showSaved }) {
  const [items, setItems] = useState([...data.achievements]);
  const update = (i, k, v) => setItems(s => s.map((it, idx) => idx === i ? { ...it, [k]: v } : it));
  const add = () => setItems(s => [...s, { id: `a${Date.now()}`, title: '', description: '', year: new Date().getFullYear(), category: 'Academic' }]);
  const remove = (i) => setItems(s => s.filter((_, idx) => idx !== i));
  const save = () => { updateData('achievements', items); showSaved(); };

  return (
    <div>
      <h2 style={sectionHead}>Achievements</h2>
      <p style={sectionSub}>Add certificates, awards, workshops, and academic milestones.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
        {items.map((item, i) => (
          <div key={item.id || i} style={{ padding: '1.25rem', background: 'var(--bg-card)', border: '1px solid var(--border-card)', borderRadius: '12px', position: 'relative' }}>
            <button onClick={() => remove(i)} style={{ position: 'absolute', top: '1rem', right: '1rem', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>{'\u2715'}</button>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '0.75rem' }}>
              <div><label style={labelStyle}>Title</label>
                <input value={item.title} onChange={e => update(i, 'title', e.target.value)} style={{ ...field(), marginBottom: 0 }}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-card)'} /></div>
              <div><label style={labelStyle}>Category</label>
                <select value={item.category} onChange={e => update(i, 'category', e.target.value)} style={{ ...field(), marginBottom: 0, background: 'var(--bg-secondary)' }}>
                  {['Academic','Education','Research','Workshop','Award','Certificate'].map(c => <option key={c}>{c}</option>)}
                </select></div>
              <div><label style={labelStyle}>Year</label>
                <input type="number" value={item.year} onChange={e => update(i, 'year', parseInt(e.target.value))} style={{ ...field(), marginBottom: 0 }}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-card)'} /></div>
            </div>
            <label style={{ ...labelStyle, marginTop: '0.75rem' }}>Description</label>
            <textarea value={item.description} onChange={e => update(i, 'description', e.target.value)}
              style={{ ...field({ height: '70px', resize: 'vertical' }), marginBottom: 0 }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-card)'} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button onClick={add} style={{ ...btnGhostStyle, color: 'var(--accent-teal)', borderColor: 'rgba(0,212,170,0.25)' }}>+ Add Achievement</button>
        <button style={saveBtnStyle} onClick={save}>Save Achievements</button>
      </div>
    </div>
  );
}

function GoalsEditor({ data, updateData, showSaved }) {
  const [goals, setGoals] = useState([...data.goals]);
  const update = (i, v) => setGoals(g => g.map((goal, idx) => idx === i ? v : goal));
  const add = () => setGoals(g => [...g, '']);
  const remove = (i) => setGoals(g => g.filter((_, idx) => idx !== i));
  const save = () => { updateData('goals', goals); showSaved(); };

  return (
    <div>
      <h2 style={sectionHead}>Future Goals</h2>
      <p style={sectionSub}>Define and manage your academic and research aspirations.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
        {goals.map((goal, i) => (
          <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{
              width: 28, height: 28, flexShrink: 0,
              background: 'var(--accent-teal-dim)', border: '1px solid rgba(0,212,170,0.2)',
              borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent-teal)'
            }}>
              {String(i + 1).padStart(2, '0')}
            </div>
            <input value={goal} onChange={e => update(i, e.target.value)} style={{ ...field(), marginBottom: 0, flex: 1 }} placeholder="Enter a goal..."
              onFocus={e => e.target.style.borderColor = 'rgba(0,212,170,0.4)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-card)'} />
            <button onClick={() => remove(i)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem' }}>{'\u2715'}</button>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button onClick={add} style={{ ...btnGhostStyle, color: 'var(--accent-teal)', borderColor: 'rgba(0,212,170,0.25)' }}>+ Add Goal</button>
        <button style={saveBtnStyle} onClick={save}>Save Goals</button>
      </div>
    </div>
  );
}

function EducationEditor({ data, updateData, showSaved }) {
  const [items, setItems] = useState([...data.education]);
  const update = (i, k, v) => setItems(s => s.map((it, idx) => idx === i ? { ...it, [k]: v } : it));
  const save = () => { updateData('education', items); showSaved(); };

  return (
    <div>
      <h2 style={sectionHead}>Education</h2>
      <p style={sectionSub}>Update your educational background details.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {items.map((edu, i) => (
          <div key={edu.id || i} style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--border-card)', borderRadius: '12px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent-teal)', marginBottom: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {edu.level}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
              <Field label="Institution" value={edu.institution} onChange={v => update(i, 'institution', v)} />
              <Field label="Degree / Stream" value={edu.degree} onChange={v => update(i, 'degree', v)} />
              <Field label="Board / University" value={edu.board} onChange={v => update(i, 'board', v)} />
              <Field label="Location" value={edu.location} onChange={v => update(i, 'location', v)} />
              <Field label="Year" value={edu.year} onChange={v => update(i, 'year', v)} />
              <Field label="Status" value={edu.status} onChange={v => update(i, 'status', v)} />
              <Field label="Marks / CGPA" value={edu.marks} onChange={v => update(i, 'marks', v)} />
            </div>
            <Field label="Description" value={edu.description} onChange={v => update(i, 'description', v)} type="textarea" />
          </div>
        ))}
      </div>
      <button style={saveBtnStyle} onClick={save}>Save Education</button>
    </div>
  );
}
