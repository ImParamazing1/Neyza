import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import React, { useState, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'motion/react';
import HomePage from './pages/HomePage';
import MobileHoverObserver from './components/MobileHoverObserver';
import Preloader from './components/Preloader';
import Chatbot from './components/Chatbot';
import { ThemeProvider } from './context/ThemeContext';
import { SmoothScrollProvider } from './providers/SmoothScrollProvider';
import {
  ANURAG_MISHRA_META_ADS_CASE_STUDY,
  RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY,
} from './data/metaAdsCaseStudy';

const WorkPage = React.lazy(() => import('./pages/WorkPage'));
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'));
const AboutPage = React.lazy(() => import('./pages/AboutPage'));
const InsightsPage = React.lazy(() => import('./pages/InsightsPage'));
const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const BlogDetailPage = React.lazy(() => import('./pages/BlogDetailPage'));
const CaseStudyPage = React.lazy(() => import('./pages/CaseStudyPage'));
const PropifyCaseStudyPage = React.lazy(() => import('./pages/PropifyCaseStudyPage'));
const HappifyCaseStudyPage = React.lazy(() => import('./pages/HappifyCaseStudyPage'));
const ProFitnessGymCaseStudyPage = React.lazy(() => import('./pages/ProFitnessGymCaseStudyPage'));
const ViCaseStudyPage = React.lazy(() => import('./pages/ViCaseStudyPage'));
const MetaAdsCaseStudyPage = React.lazy(() => import('./pages/MetaAdsCaseStudyPage'));
const MetaAdsCampaignPage = React.lazy(() => import('./pages/MetaAdsCampaignPage'));
const PrivacyPolicyPage = React.lazy(() => import('./pages/PrivacyPolicyPage'));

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
          <SmoothScrollProvider>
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
                <Route path="/work/happify" element={<HappifyCaseStudyPage />} />
                <Route path="/work/pro-fitness-gym" element={<ProFitnessGymCaseStudyPage />} />
                <Route path="/work/vi" element={<ViCaseStudyPage />} />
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
            <Chatbot />
          </SmoothScrollProvider>
        </Router>
      </HelmetProvider>
    </ThemeProvider>
  );
}
