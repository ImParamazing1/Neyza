import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import React, { useEffect, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import HomePage from './pages/HomePage';
import MobileHoverObserver from './components/MobileHoverObserver';

const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const BlogDetailPage = React.lazy(() => import('./pages/BlogDetailPage'));
const CaseStudyPage = React.lazy(() => import('./pages/CaseStudyPage'));
const PropifyCaseStudyPage = React.lazy(() => import('./pages/PropifyCaseStudyPage'));
const PrivacyPolicyPage = React.lazy(() => import('./pages/PrivacyPolicyPage'));

function ScrollToTop() {

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <MobileHoverObserver />
      <Router>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>}>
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
      </Router>
    </HelmetProvider>
  );
}
