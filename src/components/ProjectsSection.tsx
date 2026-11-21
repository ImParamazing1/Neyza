import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectsSection() {
  const navigate = useNavigate();


  // Horizontal scroll container reference
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const x = useMotionValue(0);

  useEffect(() => {
    const updateConstraints = () => {
      if (carouselRef.current && trackRef.current) {
        const carouselWidth = carouselRef.current.offsetWidth;
        const trackWidth = trackRef.current.scrollWidth;
        setDragConstraints({
          right: 0,
          left: Math.min(0, carouselWidth - trackWidth)
        });
      }
    };
    
    updateConstraints();
    
    const resizeObserver = new ResizeObserver(() => {
      updateConstraints();
    });

    if (trackRef.current) resizeObserver.observe(trackRef.current);
    if (carouselRef.current) resizeObserver.observe(carouselRef.current);
    window.addEventListener('resize', updateConstraints);
    
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateConstraints);
    };
  }, [projects]);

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
    <section id="projects-section" className="relative w-full bg-zinc-50 dark:bg-[#030303] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      
      {/* 1. Subtle background grid & glowing orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#0048ff]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#c479ff]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full mx-auto relative z-10">
        
        {/* ================= TOP HEADER ================= */}
        <div className="flex flex-col px-4 sm:px-6 lg:px-12 xl:px-20 mb-12 max-w-3xl">
          {/* Glass pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                SELECTED WORKS
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-[40px] sm:text-[54px] lg:text-[62px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white text-left"
          >
            Creating{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent select-none drop-shadow-[0_0_20px_rgba(158,61,255,0.25)]">
              Digital
            </span>{" "}
            Masterpieces.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-3 text-zinc-600 dark:text-[#A8A8B3] text-[15px] sm:text-[16px] leading-relaxed max-w-[620px] font-normal"
          >
            Explore our curated portfolio of high-impact brand identities, bespoke digital experiences, and growth engines built for visionary founders.
          </motion.p>
        </div>

        {/* ================= HORIZONTAL SCROLL GRID (AWWWARDS STYLE) ================= */}
        {/* Mobile Swipeable Gallery */}
        <div className="md:hidden w-full">
          <MobileHorizontalScroller mobileItemWidth="w-[85vw]" mobileGap="gap-4">
            {projects.map((proj, idx) => (
              <div
                key={proj.id}
                onClick={() => navigate(`/work/${proj.id}`)}
                role="button"
                tabIndex={0}
                aria-label={`View project: ${proj.title}`}
                className="group relative shrink-0 snap-center w-full aspect-[4/5] sm:aspect-[3/4] rounded-3xl sm:rounded-[40px] bg-[#0A0A0A] overflow-hidden cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#111]">
                  <img src={(proj as any).coverImage || proj.image} alt={proj.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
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
          {/* Edge Blurs for smooth fade out */}
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-64 z-10 pointer-events-none backdrop-blur-[20px] bg-gradient-to-r from-zinc-50/90 dark:from-[#030303]/90 to-transparent" style={{ maskImage: 'linear-gradient(to right, black 10%, transparent 90%)', WebkitMaskImage: 'linear-gradient(to right, black 10%, transparent 90%)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-64 z-10 pointer-events-none backdrop-blur-[20px] bg-gradient-to-l from-zinc-50/90 dark:from-[#030303]/90 to-transparent" style={{ maskImage: 'linear-gradient(to left, black 10%, transparent 90%)', WebkitMaskImage: 'linear-gradient(to left, black 10%, transparent 90%)' }} />

          {/* Floating Side Scroll Buttons */}
          <button 
            onClick={scrollLeft} 
            aria-label="Scroll projects left"
            className="group absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full border border-zinc-200 dark:border-white/20 bg-white/85 dark:bg-black/50 backdrop-blur-xl flex items-center justify-center text-zinc-900 dark:text-white shadow-[0_8px_32px_rgba(15,23,42,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] hover:bg-zinc-950 hover:text-white hover:border-zinc-950 dark:hover:bg-white dark:hover:text-black dark:hover:border-white hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0048ff]"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform duration-300" />
          </button>
          
          <button 
            onClick={scrollRight} 
            aria-label="Scroll projects right"
            className="group absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full border border-zinc-200 dark:border-white/20 bg-white/85 dark:bg-black/50 backdrop-blur-xl flex items-center justify-center text-zinc-900 dark:text-white shadow-[0_8px_32px_rgba(15,23,42,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] hover:bg-zinc-950 hover:text-white hover:border-zinc-950 dark:hover:bg-white dark:hover:text-black dark:hover:border-white hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0048ff]"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>

          <div ref={carouselRef} className="w-full relative overflow-hidden">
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
                onClick={() => navigate(`/work/${proj.id}`)}
                role="button"
                tabIndex={0}
                aria-label={`View project: ${proj.title}`}
                className="group relative shrink-0 snap-center w-[80vw] md:w-[500px] lg:w-[650px] aspect-[4/5] sm:aspect-[3/4] rounded-3xl sm:rounded-[40px] bg-[#0A0A0A] overflow-hidden cursor-pointer hover:shadow-[0_40px_100px_rgba(0,0,0,0.5)] data-[active=true]:shadow-[0_40px_100px_rgba(0,0,0,0.5)] transition-all duration-700"
              >
                {/* Image Background */}
                <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#111]">
                  <img
                    src={(proj as any).coverImage || proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-data-[active=true]:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Premium Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 opacity-90 transition-opacity duration-700 group-hover:opacity-70 group-data-[active=true]:opacity-70" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent group-data-[active=true]:bg-transparent transition-colors duration-700 mix-blend-overlay" />
                  {/* Hover Bottom Shadow for Text Legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#030303] via-[#030303]/80 to-transparent opacity-0 group-hover:opacity-95 group-data-[active=true]:opacity-95 transition-opacity duration-700" />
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
                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter leading-none mb-4 group-hover:text-transparent group-data-[active=true]:text-transparent group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-[length:250%_250%] group-data-[active=true]:bg-clip-text group-data-[active=true]:animate-aurora-text group-data-[active=true]:bg-[length:250%_250%] group-hover:bg-gradient-to-r group-data-[active=true]:bg-gradient-to-r group-hover:from-white group-data-[active=true]:from-white group-hover:to-zinc-400 group-data-[active=true]:to-zinc-400 transition-all duration-500">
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
