import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import DigitalLibrary from './pages/DigitalLibrary';
import LatestUpdates from './pages/LatestUpdates';
import ComplianceCalendar from './pages/ComplianceCalendar';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<DigitalLibrary />} />
        <Route path="/updates" element={<LatestUpdates />} />
        <Route path="/calendar" element={<ComplianceCalendar />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
