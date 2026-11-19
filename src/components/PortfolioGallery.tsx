import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { ServiceData } from '../data/services';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';

interface ExtendedPortfolioItem {
  title: string;
  image: string;
  category: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  results?: string[];
  technologies?: string[];
  clientFeedback?: string;
}

export default function PortfolioGallery({ service }: { service: ServiceData }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const portfolio = service.portfolio as ExtendedPortfolioItem[];

  const handleClose = () => setSelectedIndex(null);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % portfolio.length));
  }, [portfolio.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + portfolio.length) % portfolio.length));
  }, [portfolio.length]);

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
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedIndex]);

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

  if (!portfolio.length) return null;

  return (
    <section id="portfolio-section" className="py-24 bg-[#FAFAFC] dark:bg-[#030303] border-t border-zinc-200/80 dark:border-white/5 relative z-20 overflow-hidden transition-colors duration-300">
      
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              <span className="text-xs font-semibold tracking-wider text-[#0048ff]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                FEATURED WORK
              </span>
            </div>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-zinc-950 dark:text-white mb-6 tracking-tight"
          >
            {service.title} <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent">Excellence</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-10 flex items-center justify-between w-full max-w-7xl mx-auto"
          >
            <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl text-left hidden md:block">
              A curated selection of our finest projects, crafted with precision and purpose.
            </p>
            
            <div className="flex items-center gap-3 ml-auto">
              <button 
                onClick={scrollLeft} aria-label="Scroll left"
                className="w-12 h-12 rounded-full border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-white/5 backdrop-blur-md flex items-center justify-center text-zinc-800 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 data-[active=true]:bg-zinc-100 dark:data-[active=true]:bg-white/10 hover:border-zinc-300 dark:hover:border-white/20 data-[active=true]:border-zinc-300 dark:data-[active=true]:border-white/20 transition-all duration-300 shadow-sm dark:shadow-none cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={scrollRight} aria-label="Scroll right"
                className="w-12 h-12 rounded-full border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-white/5 backdrop-blur-md flex items-center justify-center text-zinc-800 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 data-[active=true]:bg-zinc-100 dark:data-[active=true]:bg-white/10 hover:border-zinc-300 dark:hover:border-white/20 data-[active=true]:border-zinc-300 dark:data-[active=true]:border-white/20 transition-all duration-300 shadow-sm dark:shadow-none cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Horizontal Scroll Grid */}
        {/* Mobile Swipeable Gallery */}
        <div className="md:hidden mt-10 w-full">
          <MobileHorizontalScroller mobileItemWidth="w-[85vw]" mobileGap="gap-4">
            {portfolio.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className="group relative shrink-0 snap-center w-full aspect-[4/5] sm:aspect-[3/4] rounded-3xl sm:rounded-[32px] overflow-hidden bg-[#0A0A0A] shadow-[0_15px_30px_rgba(0,0,0,0.4)] cursor-pointer"
              >
                <div className="absolute inset-0 w-full h-full">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                </div>
                <div className="absolute top-0 left-0 right-0 p-6 flex items-start justify-between z-10">
                  <div className="inline-flex px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-white/10 backdrop-blur-md bg-black/40 text-white shadow-lg" style={{ color: service.color }}>
                    {item.category}
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-white">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 flex flex-col justify-end">
                  <h3 className="font-display font-extrabold tracking-tight text-white text-3xl mb-2">
                    {item.title}
                  </h3>
                  <p className="text-zinc-300 text-xs leading-relaxed line-clamp-2">
                    {item.overview || "A comprehensive engagement focused on delivering premium results through strategic execution and meticulous attention to detail."}
                  </p>
                </div>
              </div>
            ))}
          </MobileHorizontalScroller>
        </div>

        {/* Desktop Framer Motion Gallery */}
        <div className="hidden md:block mt-12 w-full relative">
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#FAFAFC] dark:from-[#030303] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#FAFAFC] dark:from-[#030303] to-transparent z-10 pointer-events-none" />

          <div ref={carouselRef} className="w-full relative overflow-hidden">
          {/* Edge Gradients for smooth fade out */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-r from-[#FAFAFC] dark:from-[#030303] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-l from-[#FAFAFC] dark:from-[#030303] to-transparent z-10 pointer-events-none" />

          <motion.div 
            ref={trackRef}
            drag="x"
            dragConstraints={dragConstraints}
            dragElastic={0.15}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            style={{ x }}
            className="flex gap-6 sm:gap-12 px-6 sm:px-[10vw] pb-16 pt-4 cursor-grab active:cursor-grabbing w-max"
          >
            {portfolio.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative shrink-0 snap-center w-[80vw] md:w-[500px] lg:w-[600px] aspect-[4/5] rounded-[32px] bg-[#0A0A0A] border border-zinc-200 dark:border-white/10 overflow-hidden cursor-pointer hover:border-zinc-400 dark:hover:border-white/30 data-[active=true]:border-zinc-400 dark:data-[active=true]:border-white/30 hover:shadow-[0_30px_80px_rgba(15,23,42,0.28)] dark:hover:shadow-[0_30px_80px_rgba(0,0,0,0.8)] data-[active=true]:shadow-[0_30px_80px_rgba(0,0,0,0.8)] transition-all duration-700"
              >
                {/* Image Background */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 group-data-[active=true]:scale-110"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {/* Premium Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 group-data-[active=true]:opacity-90 transition-opacity duration-500" />
                </div>
                
                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-between">
                  {/* Top: Category & View Button */}
                  <div className="flex items-start justify-between w-full translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-data-[active=true]:translate-y-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-all duration-500 delay-100">
                    <div className="inline-flex px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase border border-white/10 backdrop-blur-md bg-black/40 text-white shadow-lg" style={{ color: service.color }}>
                      {item.category}
                    </div>

                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-xl scale-90 group-hover:scale-100 group-data-[active=true]:scale-100 transition-transform duration-500">
                      <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 group-data-[active=true]:rotate-45 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* Bottom: Title & Details */}
                  <div className="translate-y-4 group-hover:translate-y-0 group-data-[active=true]:translate-y-0 transition-transform duration-700 ease-out">
                    <h3 className="font-display font-extrabold tracking-tight text-white text-3xl sm:text-4xl lg:text-5xl mb-4 group-hover:text-transparent group-data-[active=true]:text-transparent group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-[length:250%_250%] group-data-[active=true]:bg-clip-text group-data-[active=true]:animate-aurora-text group-data-[active=true]:bg-[length:250%_250%] group-hover:bg-gradient-to-r group-data-[active=true]:bg-gradient-to-r group-hover:from-white group-data-[active=true]:from-white group-hover:to-zinc-400 group-data-[active=true]:to-zinc-400 transition-all duration-500">
                      {item.title}
                    </h3>
                    
                    <div className="h-0 opacity-0 group-hover:h-auto group-data-[active=true]:h-auto group-hover:opacity-100 group-data-[active=true]:opacity-100 group-hover:mt-4 group-data-[active=true]:mt-4 transition-all duration-500 ease-out overflow-hidden">
                      <p className="text-zinc-300 text-sm sm:text-base leading-relaxed line-clamp-3">
                        {item.overview || "A comprehensive engagement focused on delivering premium results through strategic execution and meticulous attention to detail."}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Inner Glow Border */}
                <div className="absolute inset-0 rounded-[32px] border border-white/0 group-hover:border-white/10 group-data-[active=true]:border-white/10 pointer-events-none transition-colors duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      </div>

      {/* Full Screen Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/60 dark:bg-[#030303]/95 backdrop-blur-2xl p-4 sm:p-6 lg:p-8"
          >
            {/* Close Button */}
            <button 
              onClick={handleClose} aria-label="Close modal"
              className="absolute top-6 right-6 lg:top-10 lg:right-10 z-[110] w-12 h-12 rounded-full bg-white/90 dark:bg-white/10 border border-zinc-200 dark:border-white/20 flex items-center justify-center text-zinc-900 dark:text-white hover:bg-white dark:hover:bg-white/20 data-[active=true]:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            {portfolio.length > 1 && (
              <>
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }} aria-label="Previous image"
                  className="absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-[110] w-14 h-14 rounded-full bg-white/85 dark:bg-black/50 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-900 dark:text-white hover:bg-white dark:hover:bg-white/10 data-[active=true]:bg-white/10 transition-colors backdrop-blur-md hidden sm:flex cursor-pointer"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }} aria-label="Next image"
                  className="absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-[110] w-14 h-14 rounded-full bg-white/85 dark:bg-black/50 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-900 dark:text-white hover:bg-white dark:hover:bg-white/10 data-[active=true]:bg-white/10 transition-colors backdrop-blur-md hidden sm:flex cursor-pointer"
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
              className="w-full max-w-6xl max-h-full overflow-y-auto overflow-x-hidden bg-white dark:bg-[#0A0A0A] border border-zinc-200 dark:border-white/10 rounded-3xl hide-scrollbar shadow-2xl flex flex-col"
            >
              {/* Image Hero */}
              <div className="relative w-full h-[40vh] min-h-[300px] lg:h-[60vh] shrink-0 overflow-hidden group">
                <motion.img 
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  src={portfolio[selectedIndex].image} 
                  alt={portfolio[selectedIndex].title}
                  className="w-full h-full object-cover group-hover:scale-105 group-data-[active=true]:scale-105 transition-transform duration-[2s] ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
                <div className="absolute bottom-10 left-10 right-10">
                  <span className="text-sm font-bold tracking-[0.2em] uppercase mb-2 block" style={{ color: service.color }}>
                    {portfolio[selectedIndex].category}
                  </span>
                  <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white tracking-tight drop-shadow-xl">
                    {portfolio[selectedIndex].title}
                  </h2>
                </div>
              </div>

              {/* Case Study Details */}
              <div className="p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                
                {/* Main Content */}
                <div className="lg:col-span-8 space-y-12">
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h3 className="text-2xl font-bold text-zinc-950 dark:text-white mb-4">Project Overview</h3>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {portfolio[selectedIndex].overview || "A comprehensive engagement focused on delivering premium results through strategic execution and meticulous attention to detail. This project exemplifies our commitment to quality and innovation."}
                    </p>
                  </motion.div>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-8 rounded-3xl">
                      <h4 className="text-xl font-semibold text-zinc-950 dark:text-white mb-4">The Challenge</h4>
                      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {portfolio[selectedIndex].challenge || "Overcoming market saturation and establishing a unique, premium brand presence that resonates with the target demographic while driving measurable business growth."}
                      </p>
                    </motion.div>
                    
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-zinc-50 to-zinc-100/80 dark:from-white/5 dark:to-white/[0.02] border border-zinc-200 dark:border-white/10 p-8 rounded-3xl relative overflow-hidden">
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent pointer-events-none" style={{ '--tw-gradient-from': service.color } as any} />
                      <h4 className="text-xl font-semibold text-zinc-950 dark:text-white mb-4 relative z-10">Our Solution</h4>
                      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed relative z-10">
                        {portfolio[selectedIndex].solution || "We developed a comprehensive strategy combining high-end design, targeted marketing, and seamless technical execution to create an unmatched user experience."}
                      </p>
                    </motion.div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-10">
                  {/* Results */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-5">Key Results</h3>
                    <ul className="space-y-4">
                      {(portfolio[selectedIndex].results || ["250% Increase in Engagement", "45% Higher Conversion Rate", "Award-winning Design"]).map((result, i) => (
                        <li key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/5 transition-colors hover:bg-zinc-100 dark:hover:bg-white/[0.05] data-[active=true]:bg-zinc-100 dark:data-[active=true]:bg-white/[0.05]">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${service.color}20` }}>
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: service.color }} />
                          </div>
                          <span className="text-zinc-700 dark:text-zinc-300 font-medium">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Technologies */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-5">Technologies / Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {(portfolio[selectedIndex].technologies || ["Strategy", "Design", "Implementation"]).map((tech, i) => (
                        <span key={i} className="px-4 py-2 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-full text-sm font-medium text-zinc-700 dark:text-zinc-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Client Feedback */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="p-8 bg-gradient-to-br from-zinc-50 to-transparent dark:from-white/5 dark:to-transparent border border-zinc-200 dark:border-white/10 rounded-3xl relative overflow-hidden">
                    <div className="text-7xl font-serif text-zinc-900/5 dark:text-white/5 absolute -top-4 -left-2 select-none">"</div>
                    <p className="relative z-10 text-zinc-700 dark:text-zinc-300 italic mb-6 mt-4 text-lg leading-relaxed">
                      {portfolio[selectedIndex].clientFeedback || "The team delivered beyond our expectations. The new direction has completely transformed how our customers perceive our brand."}
                    </p>
                    <div className="relative z-10 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-white/10 flex items-center justify-center border border-zinc-300 dark:border-white/20">
                        <span className="text-zinc-900 dark:text-white font-bold text-lg">{(portfolio[selectedIndex].title || "C").charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-zinc-950 dark:text-white font-bold">{portfolio[selectedIndex].title}</p>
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
    </section>
  );
}
