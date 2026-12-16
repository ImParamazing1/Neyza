import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import React, { useEffect, useState, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'motion/react';
import HomePage from './pages/HomePage';
import MobileHoverObserver from './components/MobileHoverObserver';
import Preloader from './components/Preloader';
import Chatbot from './components/Chatbot';
import { ThemeProvider } from './context/ThemeContext';

const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const BlogDetailPage = React.lazy(() => import('./pages/BlogDetailPage'));
const CaseStudyPage = React.lazy(() => import('./pages/CaseStudyPage'));
const PropifyCaseStudyPage = React.lazy(() => import('./pages/PropifyCaseStudyPage'));
const MetaAdsCaseStudyPage = React.lazy(() => import('./pages/MetaAdsCaseStudyPage'));
const PrivacyPolicyPage = React.lazy(() => import('./pages/PrivacyPolicyPage'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [showPreloader, setShowPreloader] = useState(false);

  return (
    <ThemeProvider>
      <HelmetProvider>
        <MobileHoverObserver />
        <AnimatePresence>
          {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
        </AnimatePresence>
        <Router>
          <ScrollToTop />
          <Suspense
            fallback={
              <div className="min-h-screen bg-[#FAFAFC] dark:bg-black flex items-center justify-center text-zinc-900 dark:text-white text-sm">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services/:slug" element={<ServicePage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/work/propify" element={<PropifyCaseStudyPage />} />
              <Route path="/work/tax-services-meta-ads" element={<MetaAdsCaseStudyPage />} />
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
