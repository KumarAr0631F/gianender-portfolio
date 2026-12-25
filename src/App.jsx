import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Cursor from './components/motion/Cursor.jsx';
import ScrollExtras from './components/motion/ScrollExtras.jsx';
import Profile from './pages/Profile.jsx';
import Directory from './pages/Directory.jsx';
import Research from './pages/Research.jsx';
import Achievements from './pages/Achievements.jsx';
import Contact from './pages/Contact.jsx';
import ComingSoon from './pages/ComingSoon.jsx';

export default function App() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">Skip to content</a>
      <Cursor />
      <ScrollExtras />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main id="main" key={location.pathname} className="min-h-[70vh] md:pl-64"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <Routes location={location}>
            <Route path="/" element={<Profile />} />
            <Route path="/faculty/:slug" element={<Profile />} />
            <Route path="/research" element={<Research />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<ComingSoon title="Page not found" />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <div className="md:pl-64"><Footer /></div>
    </>
  );
}
