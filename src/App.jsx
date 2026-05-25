import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import Portfolio from './pages/Portfolio';
import './styles/global.css';

export default function App() {
  return (
    <PortfolioProvider>
      <Router>
        <div className="noise-bg" />
        <Routes>
          <Route path="/" element={<Portfolio />} />
        </Routes>
      </Router>
    </PortfolioProvider>
  );
}
