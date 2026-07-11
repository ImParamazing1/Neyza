import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'motion/react';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  
  // Premium, realistic images and detailed case studies
  const projects = [
    {
      id: "luxora",
      year: "2026",
      services: ["Brand Identity", "Packaging", "Art Direction"],
      category: "Brand Identity",
      name: "LUXORA",
      title: "Luxury Brand Identity",
      desc: "Created a complete premium visual identity, logo system, typography, packaging, and brand guidelines for a luxury lifestyle company.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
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
      year: "2025",
      services: ["Web Design", "Development", "3D Rendering"],
      category: "Website Design",
      name: "URBANSPACE",
      title: "Premium Real Estate",
      desc: "Designed and developed a premium high-converting real estate website with modern UI, smooth interactions, and responsive layouts.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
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
      id: "neovision",
      year: "2026",
      services: ["Creative Direction", "CGI", "Campaign"],
      category: "Creative Direction",
      name: "NEO VISION",
      title: "Visionary Campaign",
      desc: "Designed a premium product launch campaign, digital assets, and physical installations that captivated audiences globally.",
      image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1600&auto=format&fit=crop",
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
      year: "2025",
      services: ["Digital Experience", "WebGL", "UX/UI"],
      category: "Digital Experience",
      name: "CHRONIX",
      title: "Immersive Showroom",
      desc: "Created a high-end digital showroom for luxury timepieces with WebGL interactions and seamless user flows.",
      image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1600&auto=format&fit=crop",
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
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const x = useMotionValue(0);

  useEffect(() => {
    const updateConstraints = () => {
      if (carouselRef.current && trackRef.current) {
        setDragConstraints({
          right: 0,
          left: Math.min(0, carouselRef.current.offsetWidth - trackRef.current.offsetWidth)
        });
      }
    };
    
    updateConstraints();
    // Slight delay to ensure fonts/images are laid out
    const timeout = setTimeout(updateConstraints, 200);
    window.addEventListener('resize', updateConstraints);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', updateConstraints);
    };
  }, []);

  const scrollLeft = () => {
    const currentX = x.get();
    const newX = Math.min(currentX + 600, dragConstraints.right);
    animate(x, newX, { type: 'spring', bounce: 0.1, duration: 0.8 });
  };

  const scrollRight = () => {
    const currentX = x.get();
    const newX = Math.max(currentX - 600, dragConstraints.left);
    animate(x, newX, { type: 'spring', bounce: 0.1, duration: 0.8 });
  };

  return (
    <section id="projects-section" className="relative w-full bg-[#030303] text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-white/5">
      
      {/* 1. Subtle background grid & glowing orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#2563FF]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#A855F7]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full mx-auto relative z-10">
        
        {/* ================= TOP HEADER ================= */}
        <div className="flex flex-col px-4 sm:px-6 lg:px-12 xl:px-20 mb-16 lg:mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-flex mb-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md">
                  <span className="text-xs font-semibold tracking-wider text-[#2563FF]">✦</span>
                  <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-300 uppercase">
                    SELECTED WORKS
                  </span>
                </div>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-[50px] sm:text-[70px] lg:text-[85px] font-extrabold tracking-tight leading-[1.05] text-white"
              >
                Creating {" "}
                <span className="font-serif italic font-normal text-zinc-400">
                  Digital
                </span>
                <br />
                Masterpieces.
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <button 
                onClick={scrollLeft}
                className="group w-14 h-14 rounded-full border border-white/20 bg-transparent flex items-center justify-center text-white hover:bg-white data-[active=true]:bg-white hover:text-black data-[active=true]:text-black transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 group-data-[active=true]:-translate-x-1 transition-transform duration-300" />
              </button>
              <button 
                onClick={scrollRight}
                className="group w-14 h-14 rounded-full border border-white/20 bg-transparent flex items-center justify-center text-white hover:bg-white data-[active=true]:bg-white hover:text-black data-[active=true]:text-black transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 group-data-[active=true]:translate-x-1 transition-transform duration-300" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* ================= HORIZONTAL SCROLL GRID (AWWWARDS STYLE) ================= */}
        {/* Mobile Swipeable Gallery */}
        <div className="md:hidden w-full">
          <MobileHorizontalScroller mobileItemWidth="w-[85vw]" mobileGap="gap-4">
            {projects.map((proj, idx) => (
              <div
                key={proj.id}
                onClick={() => setSelectedIndex(idx)}
                className="group relative shrink-0 snap-center w-full aspect-[4/5] sm:aspect-[3/4] rounded-3xl sm:rounded-[40px] bg-[#0A0A0A] overflow-hidden cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#111]">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 opacity-90" />
                  <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
                </div>
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10">
                  <span className="font-mono text-xs font-medium tracking-widest text-white/70">NO. 0{idx + 1}</span>
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-lg">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 flex flex-col justify-end">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.services.map((service, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[9px] font-bold tracking-wider text-white uppercase">{service}</span>
                    ))}
                  </div>
                  <h3 className="font-display text-3xl font-extrabold text-white tracking-tighter leading-none mb-2">{proj.title}</h3>
                  <p className="text-zinc-300 text-xs leading-relaxed line-clamp-2">{proj.desc}</p>
                </div>
              </div>
            ))}
          </MobileHorizontalScroller>
        </div>

        {/* Desktop Framer Motion Gallery */}
        <div className="hidden md:block w-full relative">
          {/* Edge Gradients for smooth fade out */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none" />

          <div ref={carouselRef} className="w-full relative overflow-hidden">
          {/* Edge Gradients for smooth fade out */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none" />

          <motion.div 
            ref={trackRef}
            drag="x"
            dragConstraints={dragConstraints}
            dragElastic={0.15}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            style={{ x }}
            className="flex gap-6 sm:gap-12 px-6 sm:px-[10vw] pb-16 pt-4 cursor-grab active:cursor-grabbing w-max"
          >
            {projects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative shrink-0 snap-center w-[80vw] md:w-[500px] lg:w-[650px] aspect-[4/5] sm:aspect-[3/4] rounded-3xl sm:rounded-[40px] bg-[#0A0A0A] overflow-hidden cursor-pointer hover:shadow-[0_40px_100px_rgba data-[active=true]:shadow-[0_40px_100px_rgba(0,0,0,0.5)] transition-all duration-700"
              >
                {/* Image Background */}
                <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#111]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-data-[active=true]:scale-110"
                    loading="lazy"
                  />
                  {/* Premium Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 opacity-90 transition-opacity duration-700 group-hover:opacity-70 group-data-[active=true]:opacity-70" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent group-data-[active=true]:bg-transparent transition-colors duration-700 mix-blend-overlay" />
                </div>
                
                {/* Top Overlay: Number & Arrow */}
                <div className="absolute top-0 left-0 right-0 p-8 sm:p-10 flex justify-between items-start z-10">
                  <div className="relative h-6 overflow-hidden min-w-[80px]">
                    <span className="absolute inset-0 font-mono text-sm sm:text-base font-medium tracking-widest text-white/50 group-hover:-translate-y-full group-data-[active=true]:-translate-y-full transition-transform duration-500 ease-in-out">
                      NO. 0{idx + 1}
                    </span>
                    <span className="absolute inset-0 font-mono text-sm sm:text-base font-medium tracking-widest text-white translate-y-full group-hover:translate-y-0 group-data-[active=true]:translate-y-0 transition-transform duration-500 ease-in-out">
                      {proj.year}
                    </span>
                  </div>
                  
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white group-hover:bg-white group-data-[active=true]:bg-white group-hover:text-black group-data-[active=true]:text-black group-hover:scale-110 group-data-[active=true]:scale-110 group-hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] group-data-[active=true]:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    <ArrowUpRight className="w-6 h-6 transform group-hover:rotate-45 group-data-[active=true]:rotate-45 transition-transform duration-500" />
                  </div>
                </div>

                {/* Bottom Overlay: Title & Details */}
                <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10 z-10 flex flex-col justify-end">
                  
                  {/* Services Tags */}
                  <div className="flex flex-wrap gap-2 mb-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-data-[active=true]:translate-y-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-all duration-700 ease-out">
                    {proj.services.map((service, i) => (
                      <span key={i} className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-bold tracking-wider text-white uppercase">
                        {service}
                      </span>
                    ))}
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter leading-none mb-4 group-hover:text-transparent group-data-[active=true]:text-transparent group-hover:bg-clip-text group-data-[active=true]:bg-clip-text group-hover:bg-gradient-to-r group-data-[active=true]:bg-gradient-to-r group-hover:from-white group-data-[active=true]:from-white group-hover:to-zinc-400 group-data-[active=true]:to-zinc-400 transition-all duration-500">
                    {proj.title}
                  </h3>
                  
                  {/* Expandable Description */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-data-[active=true]:grid-rows-[1fr] transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100">
                    <div className="overflow-hidden">
                      <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-md pt-2">
                        {proj.desc}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Inner Glow Border */}
                <div className="absolute inset-0 rounded-3xl sm:rounded-[40px] border-[1.5px] border-white/0 group-hover:border-white/20 group-data-[active=true]:border-white/20 pointer-events-none transition-colors duration-700" />
              </motion.div>
            ))}
          </motion.div>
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
              className="absolute top-6 right-6 lg:top-10 lg:right-10 z-[110] w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 data-[active=true]:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            {projects.length > 1 && (
              <>
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-[110] w-14 h-14 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 data-[active=true]:bg-white/10 transition-colors backdrop-blur-md hidden sm:flex"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-[110] w-14 h-14 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 data-[active=true]:bg-white/10 transition-colors backdrop-blur-md hidden sm:flex"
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
                  className="w-full h-full object-cover group-hover:scale-105 group-data-[active=true]:scale-105 transition-transform duration-[2s] ease-out"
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
                        <li key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 transition-colors hover:bg-white/[0 data-[active=true]:bg-white/[0.05]">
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
