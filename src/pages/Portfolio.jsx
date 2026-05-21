import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ResearchSection from '../components/ResearchSection';
import TimelineSection from '../components/TimelineSection';
import SkillsSection from '../components/SkillsSection';
import EducationSection from '../components/EducationSection';
import AchievementsSection from '../components/AchievementsSection';
import GoalsSection from '../components/GoalsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function Portfolio() {
  return (
    <div style={{ position: 'relative', zIndex: 2 }}>
      <Navbar />
      <HeroSection />

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--accent-teal-dim), transparent)', margin: '0 5%' }} />

      <AboutSection />

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-subtle), transparent)', margin: '0 5%' }} />

      <ResearchSection />

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-subtle), transparent)', margin: '0 5%' }} />

      <TimelineSection />

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-subtle), transparent)', margin: '0 5%' }} />

      <SkillsSection />

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-subtle), transparent)', margin: '0 5%' }} />

      <EducationSection />

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-subtle), transparent)', margin: '0 5%' }} />

      <AchievementsSection />

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-subtle), transparent)', margin: '0 5%' }} />

      <GoalsSection />

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--accent-teal-dim), transparent)', margin: '0 5%' }} />

      <ContactSection />

      <Footer />
    </div>
  );
}
