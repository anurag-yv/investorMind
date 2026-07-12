import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ResearchProvider } from './context/ResearchContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import ReportPage from './pages/ReportPage';

export default function App() {
  return (
    <BrowserRouter>
      <ResearchProvider>
        <div className="min-h-screen bg-surface-dark">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </div>
      </ResearchProvider>
    </BrowserRouter>
  );
}
