import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import React, { useEffect, Suspense, useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'motion/react';
import HomePage from './pages/HomePage';
import MobileHoverObserver from './components/MobileHoverObserver';
import Chatbot from './components/Chatbot';
import Preloader from './components/Preloader';
import { ThemeProvider } from './context/ThemeContext';

const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const BlogDetailPage = React.lazy(() => import('./pages/BlogDetailPage'));
const CaseStudyPage = React.lazy(() => import('./pages/CaseStudyPage'));
const PropifyCaseStudyPage = React.lazy(() => import('./pages/PropifyCaseStudyPage'));
const PrivacyPolicyPage = React.lazy(() => import('./pages/PrivacyPolicyPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [isPreloading, setIsPreloading] = useState(true);

  return (
    <ThemeProvider>
      <HelmetProvider>
        <MobileHoverObserver />
        <Router>
          <ScrollToTop />
          <AnimatePresence mode="wait">
            {isPreloading && <Preloader key="preloader" onComplete={() => setIsPreloading(false)} />}
          </AnimatePresence>
          
          <Suspense fallback={<div className="min-h-screen bg-[#FAFAFC] dark:bg-black flex items-center justify-center text-zinc-900 dark:text-white">Loading...</div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services/:slug" element={<ServicePage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/work/propify" element={<PropifyCaseStudyPage />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <Chatbot />
        </Router>
      </HelmetProvider>
    </ThemeProvider>
  );
}
