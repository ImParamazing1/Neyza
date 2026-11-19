import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { projects } from '../data/projects';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import PresentationViewer from '../components/PresentationViewer';
import Breadcrumbs from '../components/Breadcrumbs';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { openEnquiry } = useEnquiry();
  const { scrollYProgress } = useScroll();

  const currentIndex = projects.findIndex((p) => p.id === slug);
  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  useEffect(() => {
    if (!project) {
      navigate('/');
    }
  }, [project, navigate]);

  if (!project) return null;

  const heroSrc = project.coverImage || project.image;

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#030303] min-h-screen text-zinc-950 dark:text-white overflow-hidden selection:bg-[#0048ff]/20 dark:selection:bg-white/30 transition-colors duration-300">
      <Helmet>
        <title>{project.title} | NEYZA</title>
        <meta name="description" content={project.overview} />
        <meta property="og:title" content={`${project.title} | NEYZA`} />
        <meta property="og:description" content={project.overview} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://neyza.xyz/work/${slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${project.title} | NEYZA`} />
        <meta name="twitter:description" content={project.overview} />
        <link rel="canonical" href={`https://neyza.xyz/work/${slug}`} />
      </Helmet>

      <CursorGlow />
      <Header />

      <main id="main-content" className="pt-24 lg:pt-28">
        {/* Hero */}
        <section className="relative w-full min-h-[55vh] lg:min-h-[68vh] flex flex-col justify-end overflow-hidden pt-20 lg:pt-28">
          <motion.div style={{ y: yBg }} className="absolute inset-0 w-full h-full">
            <div className="absolute inset-0 bg-zinc-900">
              {heroSrc ? (
                <img
                  src={heroSrc}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-55 dark:opacity-50"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#070B18] via-[#0B0B14] to-[#120A1E]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFC] via-[#FAFAFC]/75 to-black/40 dark:from-[#030303] dark:via-[#030303]/70 dark:to-black/45" />
            </div>
          </motion.div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-12 lg:pb-16">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Work', href: '/#projects-section' },
                { label: project.title },
              ]}
              className="mb-8"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1.5 rounded-full border border-zinc-300 dark:border-white/15 bg-white/90 dark:bg-white/[0.06] text-xs font-bold tracking-wider uppercase text-zinc-900 dark:text-white">
                  {project.projectType}
                </span>
                <span
                  className="px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-white/[0.03] text-xs font-semibold tracking-widest uppercase"
                  style={{ color: project.accentColor }}
                >
                  {project.category}
                </span>
                <span className="text-zinc-600 dark:text-zinc-400 font-mono text-sm">
                  {project.year}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[1.03] text-zinc-950 dark:text-white max-w-4xl">
                {project.title}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Project Overview & Metadata */}
        <section className="relative w-full py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Sidebar Details */}
            <div className="lg:col-span-4 order-2 lg:order-1 space-y-10">
              <div>
                <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-2">
                  Project / Brand
                </h2>
                <p className="text-2xl font-bold text-zinc-950 dark:text-white">{project.name}</p>
              </div>

              <div>
                <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-3">
                  Services
                </h2>
                <ul className="space-y-2">
                  {project.services.map((service) => (
                    <li key={service} className="text-base text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: project.accentColor }} />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-3">
                  Tools &amp; Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Overview & Challenge */}
            <div className="lg:col-span-8 order-1 lg:order-2 space-y-12">
              <div>
                <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white mb-5">
                  Overview
                </h2>
                <p className="text-lg sm:text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div className="bg-white dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-sm">
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center bg-zinc-100 dark:bg-white/10 text-xs font-mono font-bold text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/20">
                    01
                  </span>
                  The Challenge
                </h3>
                <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="relative w-full py-16 lg:py-24 bg-zinc-50 dark:bg-[#0A0A0A] border-y border-zinc-200 dark:border-white/5 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white mb-5">
                How We Structured It
              </h2>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {project.solution}
              </p>
            </div>

            {project.gallery.length > 0 ? (
              <div className="relative rounded-3xl overflow-hidden aspect-[16/10] shadow-xl bg-black border border-zinc-200 dark:border-white/10">
                <img
                  src={project.gallery[0]}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="rounded-3xl p-8 bg-white dark:bg-[#0F0F16] border border-zinc-200 dark:border-white/10 flex flex-col gap-3">
                <Layers className="w-7 h-7 text-[#0048ff]" />
                <div className="text-lg font-bold text-zinc-950 dark:text-white">
                  Scope Summary
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.desc}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Deliverables */}
        <section className="relative w-full py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-3">
                Scope &amp; Deliverables
              </h2>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                Verified deliverables produced as part of this {project.projectType.toLowerCase()}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.deliverables.map((item) => (
                <div
                  key={item.label}
                  className="bg-white dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 text-center shadow-sm"
                >
                  <div
                    className="text-3xl lg:text-4xl font-display font-extrabold mb-3"
                    style={{ color: project.accentColor }}
                  >
                    {item.value}
                  </div>
                  <div className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Optional Presentation Viewer when gallery assets exist */}
        {project.gallery.length > 0 && (
          <section className="relative w-full pb-20 lg:pb-24 px-4 sm:px-6 lg:px-12">
            <div className="max-w-[1600px] mx-auto">
              <PresentationViewer
                images={project.gallery}
                projectTitle={project.title}
                accentColor={project.accentColor}
                technologies={project.technologies}
              />
            </div>
          </section>
        )}

        {/* Case Study Enquiry CTA */}
        <section className="relative w-full py-16 lg:py-20 bg-zinc-50 dark:bg-white/[0.02] border-t border-zinc-200 dark:border-white/5">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white">
              Need something similar for your business?
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
              Share your goals and we will suggest the right scope and timeline.
            </p>
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { location: `case_study_${project.id}` });
                openEnquiry({ source: `case_study_${project.id}` });
              }}
              className="mt-7 inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(0,72,255,0.28)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Next Project */}
        {nextProject && (
          <Link
            to={`/work/${nextProject.id}`}
            aria-label={`View next project: ${nextProject.title}`}
            className="relative block w-full h-[42vh] min-h-[320px] overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[#0A0A12]">
              {(nextProject.coverImage || nextProject.image) && (
                <img
                  src={nextProject.coverImage || nextProject.image}
                  alt={nextProject.title}
                  className="w-full h-full object-cover opacity-35 group-hover:opacity-50 transition-opacity duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-black/65" />
            </div>
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-300 mb-3">
                Next Project · {nextProject.projectType}
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">
                {nextProject.title}
              </h2>
              <div className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>
          </Link>
        )}
      </main>

      <FooterSection />
    </div>
  );
}
