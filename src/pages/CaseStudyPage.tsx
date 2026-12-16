import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Quote } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { projects } from '../data/projects';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import PresentationViewer from '../components/PresentationViewer';
import Breadcrumbs from '../components/Breadcrumbs';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();

  const currentIndex = projects.findIndex((p) => p.id === slug);
  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  useEffect(() => {
    if (!project) {
      navigate('/');
    }
  }, [project, navigate]);

  if (!project) return null;

  const heroSrc = project.coverImage || project.image;

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#070709] min-h-screen text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden selection:bg-[#3047FF]/20 dark:selection:bg-[#8247FF]/30 transition-colors duration-300">
      <Helmet>
        <title>{project.title} | Work | neyza.</title>
        <meta name="description" content={project.overview} />
      </Helmet>

      <CursorGlow />
      <Header />

      {/* Hero Section */}
      <section className="relative w-full min-h-[65vh] lg:min-h-[80vh] flex flex-col justify-end overflow-hidden pt-28">
        <motion.div style={{ y: yBg }} className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 bg-[#0D0D12]">
            <img src={heroSrc} alt={project.title} className="w-full h-full object-cover opacity-55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFC] via-[#FAFAFC]/70 to-black/45 dark:from-[#070709] dark:via-[#070709]/65 dark:to-black/45" />
          </div>
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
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
              <span
                className="px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-white/[0.06] text-xs font-semibold tracking-widest uppercase"
                style={{ color: project.accentColor }}
              >
                {project.category}
              </span>
              {project.labelBadge && (
                <span className="px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/15 bg-white/75 dark:bg-white/[0.04] text-[11px] font-mono uppercase tracking-wider text-zinc-700 dark:text-[#B2B2C0]">
                  {project.labelBadge}
                </span>
              )}
              <span className="text-zinc-600 dark:text-[#B2B2C0] font-mono text-sm">{project.year}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-display font-extrabold tracking-tight leading-[1] text-[#0B0B11] dark:text-[#F7F7FA] max-w-4xl">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Project Overview & Metadata */}
      <section className="relative w-full py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-10">
            <div>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-[#B2B2C0] mb-2">
                {project.isConcept ? 'Studio Exploration' : 'Client'}
              </h2>
              <p className="text-2xl font-bold text-[#0B0B11] dark:text-[#F7F7FA]">{project.name}</p>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-[#B2B2C0] mb-3">
                Capabilities
              </h2>
              <ul className="space-y-2">
                {project.services.map((service) => (
                  <li key={service} className="text-base text-zinc-700 dark:text-[#B2B2C0] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: project.accentColor }} />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-[#B2B2C0] mb-3">
                Stack &amp; Craft
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-[#14141D] border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-[#B2B2C0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 order-1 lg:order-2 space-y-12">
            <div>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-[#0B0B11] dark:text-[#F7F7FA] mb-5">
                Overview
              </h2>
              <p className="text-lg sm:text-xl text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">{project.overview}</p>
            </div>

            <div className="bg-white dark:bg-[#0D0D12] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0B0B11] dark:text-[#F7F7FA] mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full flex items-center justify-center bg-zinc-100 dark:bg-[#14141D] text-xs font-mono font-bold border border-zinc-200 dark:border-white/15">
                  01
                </span>
                The Challenge
              </h3>
              <p className="text-base sm:text-lg text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">{project.challenge}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="relative w-full py-20 lg:py-28 bg-zinc-50 dark:bg-[#0D0D12] border-y border-zinc-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-[#0B0B11] dark:text-[#F7F7FA] mb-5">
              Strategic Direction
            </h2>
            <p className="text-base sm:text-lg text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">{project.solution}</p>
          </div>
          {project.gallery.length > 0 && (
            <div
              className={`relative rounded-3xl overflow-hidden shadow-xl bg-[#070709] border border-zinc-200 dark:border-white/10 ${
                project.slides?.length ? 'aspect-video' : 'aspect-[16/10]'
              }`}
            >
              <img
                src={project.gallery[0]}
                alt={project.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full ${
                  project.slides?.length ? 'object-contain' : 'object-cover'
                }`}
              />
            </div>
          )}
        </div>
      </section>

      {/* Highlights Section */}
      <section className="relative w-full py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {project.results.map((item) => (
              <div
                key={item.label}
                className="bg-white dark:bg-[#14141D] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 text-center shadow-sm"
              >
                <div className="text-3xl lg:text-4xl font-display font-extrabold mb-3" style={{ color: project.accentColor }}>
                  {item.value}
                </div>
                <div className="text-xs font-semibold text-zinc-600 dark:text-[#B2B2C0] uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {project.clientFeedback && (
            <div className="max-w-3xl mx-auto bg-white dark:bg-[#14141D] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 sm:p-12 text-center shadow-sm">
              <Quote className="w-8 h-8 mx-auto mb-6 opacity-40" style={{ color: project.accentColor }} />
              <p className="text-xl sm:text-2xl font-display font-medium text-[#0B0B11] dark:text-[#F7F7FA] leading-relaxed">
                &ldquo;{project.clientFeedback}&rdquo;
              </p>
              <div className="mt-6 text-xs font-bold tracking-widest uppercase text-zinc-500">
                — {project.name}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Presentation Viewer */}
      {project.gallery.length > 0 && (
        <section className="relative w-full pb-20 lg:pb-28 px-4 sm:px-6 lg:px-12">
          <div className="max-w-[1440px] mx-auto">
            {project.slides && project.slides.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 px-1">
                <div>
                  <span
                    className="block font-mono text-[11px] uppercase tracking-[0.2em] font-semibold mb-2"
                    style={{ color: project.accentColor }}
                  >
                    Pitch Deck Preview
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA]">
                    Complete {project.slides.length}-slide sequence
                  </h2>
                </div>
                <p className="text-sm text-[#4E4E5E] dark:text-[#B2B2C0]">
                  Presented in narrative order from Cover through Slide 10.
                </p>
              </div>
            )}
            <PresentationViewer
              images={project.gallery}
              slides={project.slides}
              projectTitle={project.title}
              accentColor={project.accentColor}
            />
          </div>
        </section>
      )}

      {/* Next Project */}
      {nextProject && (
        <Link to={`/work/${nextProject.id}`} className="relative block w-full h-[42vh] min-h-[300px] overflow-hidden group">
          <div className="absolute inset-0 bg-[#070709]">
            <img
              src={nextProject.coverImage || nextProject.image}
              alt={nextProject.title}
              className="w-full h-full object-cover opacity-35 group-hover:opacity-50 transition-opacity duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/65" />
          </div>
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B2B2C0] mb-3">Next Work</span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">
              {nextProject.title}
            </h2>
            <div className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>
        </Link>
      )}

      <FooterSection />
    </div>
  );
}
