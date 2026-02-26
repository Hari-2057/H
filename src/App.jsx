import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import LabTests from './pages/LabTests';
import MedicalAnalysis from './pages/MedicalAnalysis';
import Consultation from './pages/Consultation';
import Emergency from './pages/Emergency';
import Security from './pages/Security';
import Vaccination from './pages/Vaccination';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen relative bg-white">
        <ScrollToTop />
        <Navbar />
        <main style={{ paddingTop: '80px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/lab-tests" element={<LabTests />} />
            <Route path="/analysis" element={<MedicalAnalysis />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/security" element={<Security />} />
            <Route path="/vaccination" element={<Vaccination />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
