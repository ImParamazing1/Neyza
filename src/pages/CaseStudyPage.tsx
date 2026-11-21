import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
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
  
  const currentIndex = projects.findIndex(p => p.id === slug);
  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  useEffect(() => {
    if (!project) {
      navigate('/');
    }
  }, [project, navigate]);

  if (!project) return null;

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#030303] min-h-screen text-zinc-950 dark:text-white overflow-hidden selection:bg-[#0048ff]/20 dark:selection:bg-white/30 selection:text-zinc-950 dark:selection:text-white transition-colors duration-300">
      <Helmet>
        <title>{project.title} | NEYZA</title>
        <meta name="description" content={project.overview} />
        <meta property="og:title" content={`${project.title} | NEYZA`} />
        <meta property="og:description" content={project.overview} />
        <meta property="og:image" content={project.image} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.neyza.com/work/${slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${project.title} | NEYZA`} />
        <meta name="twitter:description" content={project.overview} />
        <meta name="twitter:image" content={project.image} />
        <link rel="canonical" href={`https://www.neyza.com/work/${slug}`} />
      </Helmet>
      <CursorGlow />
      <Header />

      <main className="pt-24 lg:pt-32">
        {/* ================= HERO SECTION ================= */}
        <section className="relative w-full min-h-[65vh] lg:min-h-[80vh] flex flex-col justify-end overflow-hidden pt-32 lg:pt-40">
          <motion.div 
            style={{ y: yBg }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute inset-0 bg-zinc-200 dark:bg-[#111]">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover opacity-75 dark:opacity-80 dark:mix-blend-overlay"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFC] via-[#FAFAFC]/70 to-[#FAFAFC]/30 dark:from-[#030303] dark:via-[#030303]/60 dark:to-transparent" />
            </div>
          </motion.div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-16 lg:pb-24">
            <Breadcrumbs 
              items={[
                { label: "Home", href: "/" },
                { label: "Work", href: "/#projects-section" },
                { label: project.title }
              ]} 
              className="mb-12"
            />

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-wrap items-center gap-4">
                <span className="px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-white/[0.03] backdrop-blur-md text-xs font-semibold tracking-widest uppercase shadow-sm dark:shadow-none" style={{ color: project.accentColor }}>
                  {project.category}
                </span>
                <span className="text-zinc-600 dark:text-zinc-500 font-mono text-sm">{project.year}</span>
              </div>
              <h1 className="text-5xl sm:text-7xl lg:text-[7rem] font-display font-extrabold tracking-tighter leading-[0.9] text-zinc-950 dark:text-white">
                {project.title}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* ================= PROJECT DETAILS & OVERVIEW ================= */}
        <section className="relative w-full py-20 lg:py-32">
          {/* Background Elements */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] pointer-events-none" style={{ backgroundColor: project.badgeBg }} />
          
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* Sidebar Details */}
            <div className="lg:col-span-4 order-2 lg:order-1 space-y-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">Client</h4>
                <p className="text-2xl font-bold text-zinc-950 dark:text-white">{project.name}</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">Services</h4>
                <ul className="space-y-2">
                  {project.services.map((service, i) => (
                    <li key={i} className="text-lg text-zinc-700 dark:text-zinc-300">{service}</li>
                  ))}
                </ul>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Overview & Challenge */}
            <div className="lg:col-span-8 order-1 lg:order-2 space-y-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-8">Project Overview</h3>
                <p className="text-xl lg:text-2xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">
                  {project.overview}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden group shadow-sm dark:shadow-none"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/[0.03] dark:from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <h4 className="text-2xl font-bold text-zinc-950 dark:text-white mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-100 dark:bg-white/10 text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/20">01</span>
                  The Challenge
                </h4>
                <p className="text-lg lg:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.challenge}
                </p>
              </motion.div>
            </div>

          </div>
        </section>

        {/* ================= SOLUTION & PROCESS ================= */}
        <section className="relative w-full py-20 lg:py-32 bg-zinc-50 dark:bg-[#0A0A0A] border-y border-zinc-200 dark:border-white/5 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 space-y-24">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-8">Our Solution</h3>
                <p className="text-lg lg:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.solution}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] lg:aspect-video group shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-black"
              >
                {/* Browser Chrome */}
                <div className="absolute top-0 left-0 right-0 h-10 bg-white/5 border-b border-white/10 backdrop-blur-xl flex items-center px-4 gap-2 z-20">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                
                <div className="relative w-full h-full pt-10 overflow-hidden">
                  <img 
                    src={project.gallery[0]} 
                    alt="Solution Preview" 
                    className="w-full object-cover object-top transition-transform duration-[10s] ease-linear group-hover:-translate-y-[20%]" 
                    style={{ minHeight: '120%' }}
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-0 bg-black/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-1000 z-10 pointer-events-none" />
                </div>
              </motion.div>
            </div>

            {/* Horizontal Timeline Process */}
            <div className="pt-12 border-t border-zinc-200 dark:border-white/5">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h3 className="text-2xl lg:text-4xl font-display font-bold text-zinc-950 dark:text-white">The Process</h3>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {['Research & Strategy', 'Design & Prototyping', 'Development & QA'].map((step, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative group pt-8 border-t border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/40 transition-colors"
                  >
                    <div className="absolute top-0 left-0 -translate-y-1/2 w-4 h-4 rounded-full bg-zinc-50 dark:bg-[#0A0A0A] border-2 border-zinc-300 dark:border-white/20 group-hover:border-zinc-950 dark:group-hover:border-white group-hover:scale-125 transition-all duration-300" />
                    <div className="text-xs font-mono font-bold tracking-widest text-zinc-500 mb-4 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">PHASE 0{i + 1}</div>
                    <h4 className="text-xl font-bold text-zinc-950 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-[length:250%_250%] group-hover:bg-gradient-to-r group-hover:from-zinc-950 dark:group-hover:from-white group-hover:to-[#0048ff] dark:group-hover:to-zinc-500 transition-all">{step}</h4>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                      Rigorous execution and collaborative refinement to ensure the highest quality output for the client.
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
            
          </div>
        </section>

        {/* ================= RESULTS & STATS ================= */}
        <section className="relative w-full py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16 lg:mb-24"
            >
              <h3 className="text-3xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-6">The Results</h3>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">Measurable impact delivered through strategic design and implementation.</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
              {project.results.map((result: any, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 lg:p-12 text-center group hover:bg-zinc-50 dark:hover:bg-white/[0.04] transition-colors shadow-sm dark:shadow-none"
                >
                  <div className="text-5xl lg:text-7xl font-display font-extrabold mb-4 group-hover:scale-110 transition-transform duration-500" style={{ color: project.accentColor }}>
                    {result.value}
                  </div>
                  <div className="text-lg font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">{result.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PRESENTATION VIEWER ================= */}
        <section className="relative w-full pb-24 lg:pb-32 px-4 sm:px-6 lg:px-12">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="w-full"
            >
              <PresentationViewer 
                images={project.gallery}
                projectTitle={project.title}
                accentColor={project.accentColor}
                technologies={project.technologies}
              />
            </motion.div>
          </div>
        </section>

        {/* ================= TESTIMONIAL ================= */}
        <section className="relative w-full py-24 lg:py-32 bg-zinc-50 dark:bg-white/[0.02] border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="text-[120px] lg:text-[180px] font-serif leading-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-zinc-900/5 dark:text-white/5 select-none">"</div>
              <p className="relative z-10 text-2xl lg:text-4xl font-light italic leading-relaxed text-zinc-700 dark:text-zinc-300 mb-12">
                {project.clientFeedback}
              </p>
              <div className="inline-flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-zinc-200 dark:bg-white/10 flex items-center justify-center border border-zinc-300 dark:border-white/20 text-xl font-bold text-zinc-950 dark:text-white">
                  {project.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="text-xl font-bold text-zinc-950 dark:text-white">{project.name}</p>
                  <p className="text-zinc-500 uppercase tracking-widest text-sm font-semibold">Client Partner</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= NEXT PROJECT ================= */}
        {nextProject && (
          <section 
            className="relative w-full h-[50vh] min-h-[400px] overflow-hidden group cursor-pointer" 
            onClick={() => navigate(`/work/${nextProject.id}`)}
            role="button"
            tabIndex={0}
            aria-label={`View next project: ${nextProject.title}`}
          >
            <div className="absolute inset-0 bg-[#111]">
              <img 
                src={nextProject.image} 
                alt={nextProject.title} 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700 mix-blend-overlay group-hover:scale-105 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
              <span className="text-sm font-bold tracking-[0.3em] uppercase text-zinc-400 mb-6 group-hover:text-white transition-colors duration-500">Next Project</span>
              <h2 className="text-5xl lg:text-7xl font-display font-extrabold text-white mb-8 group-hover:text-transparent group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-[length:250%_250%] group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-500 transition-all duration-500">
                {nextProject.title}
              </h2>
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                <ArrowUpRight className="w-8 h-8 group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
          </section>
        )}
      </main>
      
      <FooterSection />
    </div>
  );
}
