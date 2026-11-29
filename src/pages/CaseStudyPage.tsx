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
    <div className="bg-[#FAFAFC] dark:bg-[#030303] min-h-screen text-zinc-950 dark:text-white overflow-hidden selection:bg-[#0048ff]/20 dark:selection:bg-white/30 transition-colors duration-300">
      <Helmet>
        <title>{project.title} | Case Study | neyza.</title>
        <meta name="description" content={project.overview} />
      </Helmet>

      <CursorGlow />
      <Header />

      {/* Hero Section */}
      <section className="relative w-full min-h-[65vh] lg:min-h-[80vh] flex flex-col justify-end overflow-hidden pt-28">
        <motion.div style={{ y: yBg }} className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 bg-zinc-900">
            <img src={heroSrc} alt={project.title} className="w-full h-full object-cover opacity-55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFC] via-[#FAFAFC]/70 to-black/40 dark:from-[#030303] dark:via-[#030303]/60 dark:to-black/40" />
          </div>
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Projects', href: '/#projects-section' },
              { label: project.title },
            ]}
            className="mb-8"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <span
                className="px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-white/[0.05] text-xs font-semibold tracking-widest uppercase"
                style={{ color: project.accentColor }}
              >
                {project.category}
              </span>
              <span className="text-zinc-600 dark:text-zinc-400 font-mono text-sm">{project.year}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-display font-extrabold tracking-tight leading-[1] text-zinc-950 dark:text-white max-w-4xl">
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
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-2">Client</h2>
              <p className="text-2xl font-bold text-zinc-950 dark:text-white">{project.name}</p>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-3">Services</h2>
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
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-3">Technologies</h2>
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

          <div className="lg:col-span-8 order-1 lg:order-2 space-y-12">
            <div>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white mb-5">Overview</h2>
              <p className="text-lg sm:text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed">{project.overview}</p>
            </div>

            <div className="bg-white dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full flex items-center justify-center bg-zinc-100 dark:bg-white/10 text-xs font-mono font-bold text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/20">
                  01
                </span>
                The Challenge
              </h3>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">{project.challenge}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="relative w-full py-20 lg:py-28 bg-zinc-50 dark:bg-[#0A0A0A] border-y border-zinc-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white mb-5">The Solution</h2>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">{project.solution}</p>
          </div>
          {project.gallery.length > 0 && (
            <div className="relative rounded-3xl overflow-hidden aspect-[16/10] shadow-xl bg-black border border-zinc-200 dark:border-white/10">
              <img src={project.gallery[0]} alt={project.title} className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* Results Section */}
      <section className="relative w-full py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-3">Key Results</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {project.results.map((item) => (
              <div
                key={item.label}
                className="bg-white dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 text-center shadow-sm"
              >
                <div className="text-4xl lg:text-5xl font-display font-extrabold mb-3" style={{ color: project.accentColor }}>
                  {item.value}
                </div>
                <div className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {project.clientFeedback && (
            <div className="max-w-3xl mx-auto bg-white dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 sm:p-12 text-center shadow-sm">
              <Quote className="w-8 h-8 mx-auto mb-6 opacity-40" style={{ color: project.accentColor }} />
              <p className="text-xl sm:text-2xl font-display font-medium text-zinc-900 dark:text-white leading-relaxed">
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

      {/* Next Project */}
      {nextProject && (
        <Link to={`/work/${nextProject.id}`} className="relative block w-full h-[45vh] min-h-[320px] overflow-hidden group">
          <div className="absolute inset-0 bg-[#0A0A12]">
            <img
              src={nextProject.coverImage || nextProject.image}
              alt={nextProject.title}
              className="w-full h-full object-cover opacity-35 group-hover:opacity-50 transition-opacity duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/65" />
          </div>
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-300 mb-3">Next Project</span>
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
