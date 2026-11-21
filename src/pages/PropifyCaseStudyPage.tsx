import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight, ExternalLink, X } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import Breadcrumbs from '../components/Breadcrumbs';

const PROPIFY_IMG = "https://images.unsplash.com/photo-1784912084015-3da140007fc4?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb";

// A utility component for cropping the long image
const CroppedImage = ({ 
  src, 
  alt, 
  position = "0%", 
  className = "",
  containerClassName = "",
  parallax = false,
  scrollYProgress
}: { 
  src: string; 
  alt: string; 
  position?: string; 
  className?: string;
  containerClassName?: string;
  parallax?: boolean;
  scrollYProgress?: any;
}) => {
  const y = parallax && scrollYProgress ? useTransform(scrollYProgress, [0, 1], ['-10%', '10%']) : "0%";
  
  return (
    <div className={`overflow-hidden relative ${containerClassName}`}>
      <motion.img 
        src={src} 
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
        style={{ objectPosition: `50% ${position}`, y: parallax ? y : "0%" }}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

// Counter component for results
const AnimatedCounter = ({ value, label }: { value: string, label: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center justify-center p-8 rounded-3xl bg-white dark:bg-white/[0.02] border border-zinc-200 dark:border-white/5 backdrop-blur-sm relative overflow-hidden group hover:border-[#0048ff]/30 hover:bg-[#0048ff]/5 shadow-sm dark:shadow-none transition-colors duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0048ff]/0 to-[#0048ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="text-5xl lg:text-7xl font-display font-extrabold text-zinc-950 dark:text-white mb-3 tracking-tighter drop-shadow-[0_0_15px_rgba(0,120,255,0.2)] dark:drop-shadow-[0_0_15px_rgba(0,120,255,0.3)]">
        {value}
      </span>
      <span className="text-sm font-semibold tracking-[0.2em] uppercase text-zinc-600 dark:text-zinc-400 group-hover:text-[#0048ff] transition-colors">
        {label}
      </span>
    </motion.div>
  );
};

export default function PropifyCaseStudyPage() {
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });
  
  const heroY = useTransform(smoothProgress, [0, 0.2], ['0%', '20%']);
  const heroOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#030303] min-h-screen text-zinc-950 dark:text-white overflow-hidden selection:bg-[#0048ff]/30 selection:text-zinc-950 dark:selection:text-white font-sans transition-colors duration-300">
      <Helmet>
        <title>Propify Case Study | NEYZA</title>
        <meta name="description" content="A comprehensive case study of Propify, a modern property management platform revolutionizing real estate operations with smart automation." />
        <meta property="og:title" content="Propify Case Study | NEYZA" />
        <meta property="og:description" content="A comprehensive case study of Propify, a modern property management platform revolutionizing real estate operations with smart automation." />
        <meta property="og:image" content={PROPIFY_IMG} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.neyza.com/work/propify" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Propify Case Study | NEYZA" />
        <meta name="twitter:description" content="A comprehensive case study of Propify, a modern property management platform revolutionizing real estate operations with smart automation." />
        <meta name="twitter:image" content={PROPIFY_IMG} />
        <link rel="canonical" href="https://www.neyza.com/work/propify" />
      </Helmet>
      
      <CursorGlow />
      <Header />

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#0048ff]/10 blur-[150px] rounded-full dark:mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[50%] bg-[#7b2cbf]/10 blur-[150px] rounded-full dark:mix-blend-screen" />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[60%] h-[20%] bg-[#00d9ff]/5 blur-[200px] rounded-full dark:mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <main className="relative z-10 pt-32">
        
        {/* ================= SECTION 1: HERO ================= */}
        <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center px-6 lg:px-20 pt-10">
          <div className="max-w-7xl w-full mx-auto flex flex-col items-center text-center">
            
            <div className="absolute top-28 left-6 lg:left-20 z-20">
              <Breadcrumbs 
                items={[
                  { label: "Home", href: "/" },
                  { label: "Work", href: "/#projects-section" },
                  { label: "Propify" }
                ]} 
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center max-w-4xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-white/[0.02] backdrop-blur-md mb-8 shadow-sm dark:shadow-none">
                <span className="w-2 h-2 rounded-full bg-[#0048ff] animate-pulse" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-700 dark:text-zinc-300">Case Study 2026</span>
              </div>
              
              <h1 className="text-6xl sm:text-8xl lg:text-[140px] font-display font-extrabold tracking-tighter leading-[0.85] text-transparent bg-clip-text bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-500 dark:from-white dark:via-white dark:to-white/40 mb-6 drop-shadow-sm">
                Propify
              </h1>
              <p className="text-xl sm:text-3xl text-zinc-700 dark:text-zinc-300 font-light tracking-tight mb-8">
                Real Estate SaaS Platform
              </p>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-500 max-w-2xl font-light leading-relaxed">
                Modern CRM platform helping real estate professionals generate more leads, manage clients and close deals faster.
              </p>
            </motion.div>

            {/* Browser Mockup */}
            <motion.div 
              style={{ y: heroY, opacity: heroOpacity }}
              className="w-full max-w-6xl mt-20 relative perspective-[2000px]"
            >
              <motion.div 
                initial={{ opacity: 0, rotateX: 20, y: 100 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-black shadow-[0_24px_80px_rgba(0,72,255,0.12)] dark:shadow-[0_0_80px_rgba(0,72,255,0.15)] ring-1 ring-zinc-200/70 dark:ring-white/5"
              >
                {/* Browser Chrome */}
                <div className="h-10 bg-[#111] border-b border-white/10 flex items-center px-4 gap-2 backdrop-blur-xl">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  <div className="mx-auto flex-1 max-w-sm h-6 bg-white/5 rounded-md border border-white/5 flex items-center justify-center">
                    <span className="text-[10px] text-zinc-500 font-mono">propify.com</span>
                  </div>
                </div>
                {/* Browser Content */}
                <div className="relative h-[60vh] min-h-[500px] w-full overflow-hidden bg-black">
                  <CroppedImage 
                    src={PROPIFY_IMG} 
                    alt="Propify Homepage" 
                    position="0%" 
                    className="w-full h-auto object-cover object-top"
                  />
                  {/* Glass Reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ================= SECTION 2: PROJECT OVERVIEW ================= */}
        <section className="relative w-full py-32 border-t border-zinc-200 dark:border-white/5 bg-white/70 dark:bg-black/40 backdrop-blur-3xl">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="lg:col-span-5 space-y-8"
            >
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white">Project Overview</h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                Propify came to us with a vision to disrupt the legacy real estate CRM space. They needed a brand and platform that exuded trust while delivering a lightning-fast, conversion-optimized user experience.
              </p>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-600">Client</h4>
                <p className="text-lg font-medium text-zinc-950 dark:text-white">Propify Inc.</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-600">Industry</h4>
                <p className="text-lg font-medium text-zinc-950 dark:text-white">SaaS / PropTech</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-600">Timeline</h4>
                <p className="text-lg font-medium text-zinc-950 dark:text-white">12 Weeks</p>
              </div>
              
              <div className="col-span-2 md:col-span-4 space-y-4 pt-4 border-t border-zinc-200 dark:border-white/5">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-600">Services</h4>
                <div className="flex flex-wrap gap-2">
                  {['UI Design', 'UX Design', 'Brand Identity', 'Website Design', 'Development'].map((service, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="col-span-2 md:col-span-4 space-y-4 pt-4 border-t border-zinc-200 dark:border-white/5">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-600">Technology</h4>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Tailwind', 'Framer Motion', 'Next.js'].map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full bg-[#0048ff]/10 border border-[#0048ff]/30 text-xs font-medium text-[#0048ff] dark:text-[#00d9ff]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
          </div>
        </section>

        {/* ================= SECTION 3: CHALLENGE ================= */}
        <section className="relative w-full py-32">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 space-y-32">
            
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl lg:text-6xl font-display font-bold mb-6 text-zinc-950 dark:text-white">The Challenge</h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 font-light">
                Designing a robust platform that remains intuitive. We isolated core user flows to reduce friction and maximize conversion rates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Challenge 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-zinc-200 dark:border-white/10 p-8 lg:p-12 bg-white dark:bg-white/5 backdrop-blur-sm shadow-lg dark:shadow-2xl"
              >
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-zinc-950 dark:text-white">Immediate Clarity in the Hero</h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg font-light">
                  Real estate agents bounce quickly if the value proposition isn't instantly clear. We designed a high-contrast hero section with immediate access to lead capture, paired with dashboard previews to build trust instantly.
                </p>
              </motion.div>

              {/* Challenge 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="rounded-3xl border border-zinc-200 dark:border-white/10 p-8 lg:p-12 bg-white dark:bg-white/5 backdrop-blur-sm shadow-lg dark:shadow-2xl"
              >
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-zinc-950 dark:text-white">Simplifying Complex Analytics</h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg font-light">
                  CRM data can be overwhelming. We utilized clean typography, ample whitespace, and distinct visual hierarchy to make pipeline metrics scannable and actionable at a glance.
                </p>
              </motion.div>
            </div>
            
          </div>
        </section>

        {/* ================= SECTION 4: OUR SOLUTION ================= */}
        <section className="relative w-full py-32 bg-zinc-50 dark:bg-zinc-950 border-y border-zinc-200 dark:border-white/5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
            <div className="mb-20">
              <h2 className="text-4xl lg:text-6xl font-display font-bold mb-6 text-zinc-950 dark:text-white">Our Solution</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Modern SaaS Homepage', desc: 'A striking introduction that immediately establishes authority.', delay: 0 },
                { title: 'Trust-building Design', desc: 'Social proof and dashboard previews integrated seamlessly.', delay: 0.1 },
                { title: 'Conversion-focused UX', desc: 'Optimized funnels ensuring the highest possible lead generation.', delay: 0.2 }
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: card.delay, duration: 0.7 }}
                  className="group relative rounded-[2rem] overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.02] hover:bg-zinc-50/80 dark:hover:bg-white/[0.04] shadow-sm dark:shadow-none transition-colors p-8"
                >
                  <h3 className="text-xl font-bold mb-3 text-zinc-950 dark:text-white">{card.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 font-light">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>



        {/* ================= SECTION 7: RESULTS ================= */}
        <section className="relative w-full py-32">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             <AnimatedCounter value="18+" label="Website Sections" />
             <AnimatedCounter value="100%" label="Conversion-First" />
             <AnimatedCounter value="Pixel" label="Perfect SaaS UI" />
             <AnimatedCounter value="0.1s" label="Render Speed" />
          </div>
        </section>

        {/* ================= SECTION 8: FULL WEBSITE PREVIEW ================= */}
        <section className="relative w-full pt-32 pb-64 px-6 lg:px-20">
           <div className="max-w-5xl mx-auto">
             <div className="text-center mb-16">
               <h2 className="text-4xl font-display font-bold mb-4 text-zinc-950 dark:text-white">View the Complete Design</h2>
               <p className="text-zinc-600 dark:text-zinc-400 font-light">Explore the full layout in detail.</p>
             </div>

             <div className="relative w-full h-[80vh] min-h-[600px] rounded-3xl border border-zinc-200 dark:border-white/10 bg-black overflow-hidden shadow-2xl group">
               {/* Browser Chrome */}
               <div className="absolute top-0 left-0 right-0 h-12 bg-white/5 border-b border-white/10 backdrop-blur-xl flex items-center px-4 gap-2 z-20">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
               </div>
               
               <div className="relative w-full h-full pt-12 overflow-hidden">
                 {/* 40-50% visible, fades below */}
                 <img 
                    src={PROPIFY_IMG}
                    alt="Full Website"
                    className="w-full object-cover object-top transition-transform duration-[10s] ease-linear group-hover:-translate-y-[10%]"
                    style={{ height: '300%' }} // make it very tall so it scrolls/crops
                    referrerPolicy="no-referrer"
                 />
                 
                 {/* Fade gradient */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
                 
                 <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30">
                    <button 
                      onClick={() => setShowPreview(true)}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold text-sm tracking-wide hover:bg-zinc-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                    >
                      View Full Experience
                      <ExternalLink className="w-4 h-4" />
                    </button>
                 </div>
               </div>
             </div>
           </div>
        </section>

        {/* ================= SECTION 9: TESTIMONIAL ================= */}
        <section className="relative w-full py-32 bg-zinc-50 dark:bg-white/[0.02] border-t border-zinc-200 dark:border-white/5">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative p-12 lg:p-20 rounded-[3rem] border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-black/40 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,72,255,0.08)] dark:shadow-[0_0_100px_rgba(0,72,255,0.05)]"
            >
              <div className="text-[#0048ff]/20 text-[120px] font-serif leading-none absolute top-4 left-8 select-none">"</div>
              <p className="relative z-10 text-2xl lg:text-4xl font-light italic leading-relaxed text-zinc-700 dark:text-zinc-300 mb-12">
                The attention to detail in the UI is astounding. They didn't just design a website; they engineered a growth machine that instantly elevated our brand equity in a crowded SaaS market.
              </p>
              <div className="inline-flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0048ff] to-[#00d9ff] flex items-center justify-center p-[2px]">
                   <div className="w-full h-full bg-white dark:bg-black rounded-full flex items-center justify-center">
                     <span className="font-bold text-zinc-950 dark:text-white text-lg">JS</span>
                   </div>
                </div>
                <div className="text-left">
                  <p className="text-lg font-bold text-zinc-950 dark:text-white">James Smith</p>
                  <p className="text-zinc-500 uppercase tracking-widest text-xs font-semibold">Founder, Propify</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= SECTION 10: NEXT PROJECT ================= */}
        <section className="relative w-full h-[60vh] min-h-[500px] overflow-hidden group">
          <Link to="/" className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-[#00081a] via-[#030303] to-[#0a001a]">
            
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay" />
            <div className="absolute inset-0 bg-[#0048ff]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 mix-blend-overlay" />
            
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-500 mb-6 group-hover:text-[#00d9ff] transition-colors duration-500">Next Project</span>
            <h2 className="text-5xl lg:text-7xl font-display font-extrabold text-white mb-8 group-hover:scale-105 transition-transform duration-700 ease-out drop-shadow-2xl">
              Chronix Showroom
            </h2>
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 shadow-[0_0_30px_rgba(0,72,255,0)] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              <ArrowUpRight className="w-8 h-8 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </Link>
        </section>

      </main>
      
      <FooterSection />

      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-zinc-950/75 dark:bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          >
            <div className="relative w-full max-w-[1400px] h-full max-h-[95vh] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
              {/* Browser Bar */}
              <div className="w-full h-14 bg-zinc-100 dark:bg-white/5 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between px-6 flex-shrink-0 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="text-zinc-600 dark:text-zinc-500 font-medium text-sm flex items-center gap-2 bg-white dark:bg-black/40 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-white/5">
                  propify.com
                </div>
                <button 
                  onClick={() => setShowPreview(false)}
                  className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto">
                <img 
                  src={PROPIFY_IMG} 
                  alt="Propify Full Preview"
                  className="w-full h-auto block"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
