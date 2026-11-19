import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import React, { useEffect, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import HomePage from './pages/HomePage';
import MobileHoverObserver from './components/MobileHoverObserver';
import Chatbot from './components/Chatbot';
import ContactModal from './components/ContactModal';
import { ThemeProvider } from './context/ThemeContext';
import { EnquiryProvider } from './context/EnquiryContext';

const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const BlogDetailPage = React.lazy(() => import('./pages/BlogDetailPage'));
const CaseStudyPage = React.lazy(() => import('./pages/CaseStudyPage'));
const PropifyCaseStudyPage = React.lazy(() => import('./pages/PropifyCaseStudyPage'));
const PrivacyPolicyPage = React.lazy(() => import('./pages/PrivacyPolicyPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let attempts = 0;
      const tryScroll = () => {
        const element = document.querySelector(hash);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
          return;
        }
        attempts += 1;
        if (attempts < 12) {
          window.setTimeout(tryScroll, 60);
        }
      };
      window.setTimeout(tryScroll, 40);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <HelmetProvider>
        <EnquiryProvider>
          <MobileHoverObserver />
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
                <Route path="/work/:slug" element={<CaseStudyPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
            <ContactModal />
            <Chatbot />
          </Router>
        </EnquiryProvider>
      </HelmetProvider>
    </ThemeProvider>
  );
}
