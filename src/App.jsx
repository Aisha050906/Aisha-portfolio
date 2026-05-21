import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import Portfolio from './pages/Portfolio';
import AdminPanel from './pages/AdminPanel';
import AdminLogin from './pages/AdminLogin';
import FloatingAdminAccess from './components/FloatingAdminAccess';
import './styles/global.css';

export default function App() {
  return (
    <PortfolioProvider>
      <Router>
        <div className="noise-bg" />
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
        <FloatingAdminAccess />
      </Router>
    </PortfolioProvider>
  );
}
