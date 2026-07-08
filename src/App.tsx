import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import React, { useEffect, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import HomePage from './pages/HomePage';

const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const BlogDetailPage = React.lazy(() => import('./pages/BlogDetailPage'));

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
      <Router>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
          </Routes>
        </Suspense>
      </Router>
    </HelmetProvider>
  );
}
