import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { defaultData } from '../data/portfolioData';
import { db } from '../firebase/config';
import { ref, onValue, set, get } from 'firebase/database';

const PortfolioContext = createContext(null);

const AUTH_KEY = 'aisha_portfolio_auth';
const DB_PATH = 'portfolio_data';

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(defaultData);
  const [isReady, setIsReady] = useState(false);
  const dataRef = useRef(defaultData);

  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      return localStorage.getItem(AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  // Firebase real-time listener
  useEffect(() => {
    const fbRef = ref(db, DB_PATH);

    console.log('[Firebase] Attaching listener to:', DB_PATH);

    const unsubscribe = onValue(fbRef, (snapshot) => {
      const firebaseData = snapshot.val();
      console.log('[Firebase] Received data:', firebaseData ? 'YES' : 'NO', firebaseData);

      if (firebaseData && typeof firebaseData === 'object' && firebaseData.personal) {
        const merged = { ...defaultData, ...firebaseData };
        setData(merged);
        dataRef.current = merged;
        console.log('[Firebase] Data loaded from Firebase');
      } else {
        console.log('[Firebase] No data found, seeding defaults...');
        set(fbRef, defaultData)
          .then(() => {
            setData(defaultData);
            dataRef.current = defaultData;
            console.log('[Firebase] Defaults seeded successfully');
          })
          .catch(err => {
            console.error('[Firebase] Failed to seed defaults:', err);
            setData(defaultData);
            dataRef.current = defaultData;
          });
      }
      setIsReady(true);
    }, (error) => {
      console.error('[Firebase] Listener error:', error.code, error.message);
      setIsReady(true);
    });

    return () => unsubscribe();
  }, []);

  const updateData = useCallback((section, newData) => {
    const current = dataRef.current;
    const updated = { ...current, [section]: newData };
    dataRef.current = updated;
    setData(updated);

    const fbRef = ref(db, DB_PATH);
    set(fbRef, updated)
      .then(() => console.log('[Firebase] Write success:', section))
      .catch(err => console.error('[Firebase] Write error:', err));
  }, []);

  const updateField = useCallback((section, field, value) => {
    const current = dataRef.current;
    const updated = {
      ...current,
      [section]: { ...current[section], [field]: value }
    };
    dataRef.current = updated;
    setData(updated);

    const fbRef = ref(db, DB_PATH);
    set(fbRef, updated)
      .then(() => console.log('[Firebase] Field write success:', section, field))
      .catch(err => console.error('[Firebase] Field write error:', err));
  }, []);

  const login = () => {
    setIsAdmin(true);
    localStorage.setItem(AUTH_KEY, 'true');
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem(AUTH_KEY);
  };

  const resetToDefault = () => {
    setData(defaultData);
    dataRef.current = defaultData;
    const fbRef = ref(db, DB_PATH);
    set(fbRef, defaultData)
      .then(() => console.log('[Firebase] Reset success'))
      .catch(err => console.error('[Firebase] Reset error:', err));
  };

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
      isAdmin,
      theme,
      setTheme,
      isReady,
      updateData,
      updateField,
      login,
      logout,
      resetToDefault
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
