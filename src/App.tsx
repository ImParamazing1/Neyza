import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import React, { useState, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'motion/react';
import HomePage from './pages/HomePage';
import MobileHoverObserver from './components/MobileHoverObserver';
import Preloader from './components/Preloader';
import Chatbot from './components/Chatbot';
import RouteErrorBoundary, { lazyWithRetry } from './components/RouteErrorBoundary';
import { ThemeProvider } from './context/ThemeContext';
import { CampaignProvider } from './context/CampaignContext';
import { SmoothScrollProvider } from './providers/SmoothScrollProvider';
import {
  ANURAG_MISHRA_META_ADS_CASE_STUDY,
  RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY,
} from './data/metaAdsCaseStudy';

const WorkPage = lazyWithRetry(() => import('./pages/WorkPage'), 'WorkPage');
const ServicesPage = lazyWithRetry(() => import('./pages/ServicesPage'), 'ServicesPage');
const AboutPage = lazyWithRetry(() => import('./pages/AboutPage'), 'AboutPage');
const InsightsPage = lazyWithRetry(() => import('./pages/InsightsPage'), 'InsightsPage');
const ServicePage = lazyWithRetry(() => import('./pages/ServicePage'), 'ServicePage');
const BlogDetailPage = lazyWithRetry(() => import('./pages/BlogDetailPage'), 'BlogDetailPage');
const CaseStudyPage = lazyWithRetry(() => import('./pages/CaseStudyPage'), 'CaseStudyPage');
const PropifyCaseStudyPage = lazyWithRetry(() => import('./pages/PropifyCaseStudyPage'), 'PropifyCaseStudyPage');
const ProFitnessGymCaseStudyPage = lazyWithRetry(() => import('./pages/ProFitnessGymCaseStudyPage'), 'ProFitnessGymCaseStudyPage');
const ViCaseStudyPage = lazyWithRetry(() => import('./pages/ViCaseStudyPage'), 'ViCaseStudyPage');
const YummyBroCaseStudyPage = lazyWithRetry(() => import('./pages/YummyBroCaseStudyPage'), 'YummyBroCaseStudyPage');
const MetaAdsCaseStudyPage = lazyWithRetry(() => import('./pages/MetaAdsCaseStudyPage'), 'MetaAdsCaseStudyPage');
const MetaAdsCampaignPage = lazyWithRetry(() => import('./pages/MetaAdsCampaignPage'), 'MetaAdsCampaignPage');
const PrivacyPolicyPage = lazyWithRetry(() => import('./pages/PrivacyPolicyPage'), 'PrivacyPolicyPage');

function AppRoutes() {
  const location = useLocation();

  return (
    <RouteErrorBoundary resetKey={location.pathname}>
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-[#626262] text-sm font-mono uppercase tracking-[0.18em]">
            Loading…
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/projects" element={<Navigate to="/work" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/blog" element={<Navigate to="/insights" replace />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/work/propify" element={<PropifyCaseStudyPage />} />
          <Route path="/work/pro-fitness-gym" element={<ProFitnessGymCaseStudyPage />} />
          <Route path="/work/vi" element={<ViCaseStudyPage />} />
          <Route path="/work/yummy-bro" element={<YummyBroCaseStudyPage />} />
          <Route path="/work/tax-services-meta-ads" element={<MetaAdsCaseStudyPage />} />
          <Route
            path="/work/anurag-mishra-meta-ads"
            element={<MetaAdsCampaignPage campaign={ANURAG_MISHRA_META_ADS_CASE_STUDY} />}
          />
          <Route
            path="/work/research-developers-meta-ads"
            element={<MetaAdsCampaignPage campaign={RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY} />}
          />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  );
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
          <CampaignProvider>
            <SmoothScrollProvider>
              <div aria-hidden="true" className="neyza-banner-spacer" />
              <AppRoutes />
              <Chatbot />
            </SmoothScrollProvider>
          </CampaignProvider>
        </Router>
      </HelmetProvider>
    </ThemeProvider>
  );
}
