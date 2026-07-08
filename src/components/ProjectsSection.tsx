import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export default function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  
  // Premium, realistic images
  const projects = [
    {
      id: "luxora",
      category: "Brand Identity • 2026",
      name: "LUXORA",
      title: "Luxury Brand Identity",
      desc: "Created a complete premium visual identity, logo system, typography, packaging, and brand guidelines for a luxury lifestyle company.",
      image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1400&auto=format&fit=crop",
      overview: "Luxora approached us to completely reimagine their brand identity for a modern, digital-first luxury market. The goal was to create a visual language that spoke to heritage while feeling unequivocally contemporary.",
      challenge: "The luxury lifestyle market is heavily saturated. Luxora needed to stand out without resorting to flashy, trend-chasing design. They required a timeless system that worked flawlessly across digital platforms and physical packaging.",
      solution: "We developed a minimalist yet highly structural visual identity. By relying on bespoke typography, ample negative space, and a restrained color palette, we created a brand system that feels both exclusive and accessible. The packaging was redesigned using sustainable, premium materials.",
      results: [
        "40% increase in direct-to-consumer sales",
        "Featured in top design publications",
        "Successfully launched in 3 new international markets",
      ],
      technologies: ["Figma", "Illustrator", "Cinema 4D", "After Effects"],
      clientFeedback: "The new identity perfectly captures the essence of what Luxora represents. It's sophisticated, bold, and has truly elevated our brand perception globally.",
      accentColor: "#2563FF",
      badgeBg: "rgba(37, 99, 255, 0.1)",
      badgeText: "text-[#2563FF]",
    },
    {
      id: "urbanspace",
      category: "Website Design • 2026",
      name: "URBANSPACE",
      title: "Premium Real Estate",
      desc: "Designed and developed a premium high-converting real estate website with modern UI, smooth interactions, and responsive layouts.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop",
      overview: "UrbanSpace needed a digital platform that matched the premium quality of their real estate developments. We built a high-performance, immersive website.",
      challenge: "Showcasing properties effectively online while maintaining fast load times and an intuitive user experience across all devices.",
      solution: "Implemented a headless architecture with seamless page transitions, interactive property maps, and high-resolution image optimization.",
      results: [
        "65% increase in property inquiries",
        "Sub-2 second load times globally",
        "Awwwards Site of the Day nomination",
      ],
      technologies: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Sanity CMS"],
      clientFeedback: "Our new website is a game-changer. It's not just a brochure; it's a powerful sales tool that our clients love using.",
      accentColor: "#A855F7",
      badgeBg: "rgba(168, 85, 247, 0.1)",
      badgeText: "text-[#A855F7]",
    },
    {
      id: "fitfuel",
      category: "Creative Direction • 2026",
      name: "NEO VISION",
      title: "Creative Direction",
      desc: "Designed a premium product launch campaign, digital assets, and physical installations that captivated audiences globally.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1400&auto=format&fit=crop",
      overview: "Neo Vision required a fresh, dynamic creative presence to launch their new line of high-tech eyewear.",
      challenge: "Cutting through the noise in the highly competitive tech-fashion space and building genuine community engagement.",
      solution: "Developed a bold, high-contrast visual style for social content, combining educational posts with high-energy video content.",
      results: [
        "120k new organic followers in 3 months",
        "300% increase in post engagement",
        "Record-breaking product launch sales",
      ],
      technologies: ["Cinema 4D", "After Effects", "Photoshop", "Unreal Engine"],
      clientFeedback: "The creative direction was spot on. Our visual channels now truly reflect the energy and quality of our products.",
      accentColor: "#00D9FF",
      badgeBg: "rgba(0, 217, 255, 0.1)",
      badgeText: "text-[#00D9FF]",
    },
    {
      id: "chronix",
      category: "Digital Experience • 2026",
      name: "CHRONIX",
      title: "Digital Immersive Web",
      desc: "Created a high-end digital showroom for luxury timepieces with WebGL interactions and seamless user flows.",
      image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1400&auto=format&fit=crop",
      overview: "Chronix Watches needed to scale their customer acquisition profitably through a digital showroom without discounting their premium brand.",
      challenge: "High CPA and low conversion rates on previous campaigns. Needed an immersive WebGL experience to target high-intent luxury buyers effectively.",
      solution: "Implemented a full-funnel strategy with compelling WebGL creatives, 3D models, and highly optimized landing pages.",
      results: [
        "4.5x Return on Ad Spend (ROAS)",
        "55% reduction in Cost Per Acquisition",
        "Scaled monthly spend by 300% profitably",
      ],
      technologies: ["Three.js", "React Three Fiber", "GSAP", "Figma"],
      clientFeedback: "We've finally found a partner who understands both the creative and immersive sides of digital experiences.",
      accentColor: "#FF2D8D",
      badgeBg: "rgba(255, 45, 141, 0.1)",
      badgeText: "text-[#FF2D8D]",
    },
  ];

  const handleClose = () => setSelectedIndex(null);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % projects.length));
  }, [projects.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + projects.length) % projects.length));
  }, [projects.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedIndex]);

  // Horizontal scroll container reference
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -600, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 600, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects-section" className="relative w-full bg-[#050505] text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-white/5">
      
      {/* 1. Thin low-opacity square grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* 2. Soft ambient lighting overlays */}
      <div className="absolute top-1/4 left-1/10 w-[600px] h-[600px] bg-[#2563FF]/4 rounded-full blur-[150px] pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />
      <div className="absolute bottom-1/3 right-1/10 w-[600px] h-[600px] bg-[#A855F7]/4 rounded-full blur-[150px] pointer-events-none animate-pulse" style={{ animationDuration: '16s' }} />

      <div className="max-w-[100vw] mx-auto relative z-10">
        
        {/* ================= TOP BADGE & HEADER ================= */}
        <div className="flex flex-col items-center text-center px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              <span className="text-xs font-semibold tracking-wider text-[#A855F7]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-300 uppercase">
                FEATURED PROJECTS
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-8 font-display text-[44px] sm:text-[60px] lg:text-[68px] font-extrabold tracking-tight leading-[1.1] text-white"
          >
            Our Work{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#2563FF] via-[#6D28FF] to-[#A855F7] bg-clip-text text-transparent select-none drop-shadow-[0_0_20px_rgba(109,40,255,0.255)]">
              Speaks
            </span>
            <br />
            Before We Do.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 flex items-center justify-between w-full max-w-7xl mx-auto"
          >
            <p className="text-[#A8A8B3] text-[15px] sm:text-[17px] leading-relaxed max-w-lg text-left font-normal hidden md:block">
              Every project reflects our commitment to strategy, creativity, and measurable business growth. Scroll to explore.
            </p>
            
            <div className="flex items-center gap-3 ml-auto">
              <button 
                onClick={scrollLeft}
                className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={scrollRight}
                className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* ================= HORIZONTAL SCROLL GRID ================= */}
        <div className="mt-12 w-full relative">
          {/* Edge Gradients for smooth fade out */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 sm:gap-10 px-4 sm:px-[10vw] pb-16 pt-4 hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {projects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative shrink-0 snap-center w-[85vw] sm:w-[500px] lg:w-[600px] aspect-[4/5] sm:aspect-[4/5] rounded-[32px] bg-[#0B0B14] border border-white/10 overflow-hidden cursor-pointer hover:border-white/30 hover:shadow-[0_30px_80px_rgba(0,0,0,0.8)] transition-all duration-700"
              >
                {/* Image Background */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Premium Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                </div>
                
                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-between">
                  {/* Top: Category & View Button */}
                  <div className="flex items-start justify-between w-full translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    <div className="inline-flex px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase border border-white/10 backdrop-blur-md bg-black/40 text-white shadow-lg">
                      {proj.category}
                    </div>

                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-xl scale-90 group-hover:scale-100 transition-transform duration-500">
                      <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* Bottom: Title & Details */}
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                    <h3 className="font-display font-extrabold tracking-tight text-white text-3xl sm:text-4xl lg:text-5xl mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all duration-500">
                      {proj.title}
                    </h3>
                    
                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 group-hover:mt-4 transition-all duration-500 ease-out overflow-hidden">
                      <p className="text-zinc-300 text-sm sm:text-base leading-relaxed line-clamp-3">
                        {proj.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-5">
                        {proj.technologies.slice(0, 3).map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-white/10 border border-white/5 rounded-full text-xs font-medium text-zinc-300 backdrop-blur-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Inner Glow Border */}
                <div className="absolute inset-0 rounded-[32px] border border-white/0 group-hover:border-white/10 pointer-events-none transition-colors duration-500" />
              </motion.div>
            ))}
          </div>

        </div>

      </div>

      {/* ================= FULL SCREEN MODAL ================= */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030303]/95 backdrop-blur-2xl p-4 sm:p-6 lg:p-8"
          >
            {/* Close Button */}
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 lg:top-10 lg:right-10 z-[110] w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            {projects.length > 1 && (
              <>
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-[110] w-14 h-14 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors backdrop-blur-md hidden sm:flex"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-[110] w-14 h-14 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors backdrop-blur-md hidden sm:flex"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </>
            )}

            {/* Modal Content */}
            <motion.div 
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-6xl max-h-full overflow-y-auto overflow-x-hidden bg-[#0A0A0A] border border-white/10 rounded-3xl hide-scrollbar shadow-2xl flex flex-col"
            >
              {/* Image Hero */}
              <div className="relative w-full h-[40vh] min-h-[300px] lg:h-[60vh] shrink-0 overflow-hidden group">
                <motion.img 
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  src={projects[selectedIndex].image} 
                  alt={projects[selectedIndex].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-black/20 pointer-events-none" />
                <div className="absolute bottom-10 left-10 right-10">
                  <span className="text-sm font-bold tracking-[0.2em] uppercase mb-3 block" style={{ color: projects[selectedIndex].accentColor }}>
                    {projects[selectedIndex].category}
                  </span>
                  <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white tracking-tight drop-shadow-xl">
                    {projects[selectedIndex].title}
                  </h2>
                </div>
              </div>

              {/* Case Study Details */}
              <div className="p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                
                {/* Main Content */}
                <div className="lg:col-span-8 space-y-12">
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h3 className="text-2xl font-bold text-white mb-4">Project Overview</h3>
                    <p className="text-lg text-zinc-400 leading-relaxed">
                      {projects[selectedIndex].overview}
                    </p>
                  </motion.div>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                      <h4 className="text-xl font-semibold text-white mb-4">The Challenge</h4>
                      <p className="text-zinc-400 leading-relaxed">
                        {projects[selectedIndex].challenge}
                      </p>
                    </motion.div>
                    
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-8 rounded-3xl relative overflow-hidden">
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent pointer-events-none" style={{ '--tw-gradient-from': projects[selectedIndex].accentColor } as any} />
                      <h4 className="text-xl font-semibold text-white mb-4 relative z-10">Our Solution</h4>
                      <p className="text-zinc-400 leading-relaxed relative z-10">
                        {projects[selectedIndex].solution}
                      </p>
                    </motion.div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-10">
                  {/* Results */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <h3 className="text-xl font-bold text-white mb-5">Key Results</h3>
                    <ul className="space-y-4">
                      {projects[selectedIndex].results.map((result, i) => (
                        <li key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 transition-colors hover:bg-white/[0.05]">
                          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0" style={{ backgroundColor: projects[selectedIndex].badgeBg }}>
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: projects[selectedIndex].accentColor }} />
                          </div>
                          <span className="text-zinc-300 font-medium">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Technologies */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                    <h3 className="text-xl font-bold text-white mb-5">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {projects[selectedIndex].technologies.map((tech, i) => (
                        <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-zinc-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Client Feedback */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="p-8 bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-3xl relative overflow-hidden">
                    <div className="text-7xl font-serif text-white/5 absolute -top-4 -left-2 select-none">"</div>
                    <p className="relative z-10 text-zinc-300 italic mb-6 mt-4 text-lg leading-relaxed">
                      {projects[selectedIndex].clientFeedback}
                    </p>
                    <div className="relative z-10 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                        <span className="text-white font-bold text-lg">{projects[selectedIndex].name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-white font-bold">{projects[selectedIndex].name}</p>
                        <p className="text-zinc-500 text-sm">Client Partner</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Hide scrollbar global style */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}
