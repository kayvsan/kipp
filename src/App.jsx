import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import NewsHub from './pages/NewsHub';
import NewsDetail from './pages/NewsDetail';
import PublicationsHub from './pages/PublicationsHub';
import MonitoringHub from './pages/MonitoringHub';
import ContactPage from './pages/ContactPage';

// Helper to scroll page to top on routing transition
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-outfit flex flex-col justify-between">
      {/* Scroll helper */}
      <ScrollToTop />

      {/* Shared Navbar */}
      <Navbar />

      {/* Main Content Router */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<About />} />
          <Route path="/informasi" element={<NewsHub />} />
          <Route path="/informasi/:id" element={<NewsDetail />} />
          <Route path="/publikasi" element={<PublicationsHub />} />
          <Route path="/pemantauan" element={<MonitoringHub />} />
          <Route path="/kontak" element={<ContactPage />} />
        </Routes>
      </main>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
}

export default App;
