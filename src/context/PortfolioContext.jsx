import { createContext, useContext, useState } from 'react';
import { defaultData } from '../data/portfolioData';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [data] = useState(defaultData);
  const [theme, setTheme] = useState('dark');



  // Computed vars
  const nameParts = data.personal.name?.trim().split(' ').filter(Boolean) || [];
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  const locationCity = data.personal.location?.split(',')[0] || data.personal.location || '';

  const vars = {
    personalName: data.personal.name,
    personalFirstName: firstName,
    personalLastName: lastName,
    personalAge: data.personal.age,
    personalTagline: data.personal.tagline,
    personalBio: data.personal.bio,
    personalLocation: data.personal.location,
    personalEmail: data.personal.email,
    personalLinkedin: data.personal.linkedin,
    personalGithub: data.personal.github,
    personalInstagram: data.personal.instagram,
    personalResumeUrl: data.personal.resumeUrl,
    academicUniversity: data.academic.university,
    academicDegree: data.academic.degree,
    academicCourse: data.academic.course,
    academicSemester: data.academic.semester,
    academicYear: data.academic.year,
    academicCgpa: data.academic.cgpa,
    currentAcademicLabel: `${data.academic.degree} · ${data.academic.course}`,
    currentAcademicSummary: `${data.academic.year} · Semester ${data.academic.semester}`,
    academicSemesterLabel: `Sem ${data.academic.semester}`,
    footerCourseLabel: data.academic.course.split(',')[0],
    footerUniversityShort: data.academic.university.split(' ').slice(0, 2).join(' '),
    linkedEducation: data.education.map(edu => edu.level === 'Undergraduate' ? {
      ...edu,
      institution: data.academic.university,
      degree: `${data.academic.degree} · ${data.academic.course}`
    } : edu),
    linkedTimeline: data.timeline.map(item => {
      if (item.id === 't3') {
        return { ...item, description: `Joined ${data.academic.university}${locationCity ? `, ${locationCity}` : ''}.` };
      }
      if (item.id === 't4') {
        return { ...item, event: `${data.academic.year} Year ${data.academic.degree}`, description: `Foundational studies in ${data.academic.course}.` };
      }
      if (item.id === 't5') {
        return { ...item, event: `${data.academic.year} — Semester ${data.academic.semester}`, description: `Currently pursuing advanced coursework in ${data.academic.course}.` };
      }
      return item;
    })
  };

  return (
    <PortfolioContext.Provider value={{
      data,
      vars,
      theme,
      setTheme
    }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
};
