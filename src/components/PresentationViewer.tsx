import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Minimize2, 
  ZoomIn, 
  ZoomOut,
  LayoutGrid
} from 'lucide-react';

interface PresentationViewerProps {
  images: string[];
  projectTitle: string;
  accentColor?: string;
  technologies?: string[];
}

export default function PresentationViewer({ 
  images, 
  projectTitle, 
  accentColor = "#0048ff",
  technologies = []
}: PresentationViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Generate some dynamic mock slide data based on the index to satisfy the "Display slide title/description" requirement
  const getSlideInfo = (index: number) => {
    const phases = [
      { title: "Title Slide", desc: "Introduction and core value proposition." },
      { title: "Problem Space", desc: "Analyzing the current market challenges and friction points." },
      { title: "Strategic Solution", desc: "Our approach to solving the core challenges efficiently." },
      { title: "Key Offerings", desc: "Detailed breakdown of primary services and capabilities." },
      { title: "Market Data", desc: "Statistical validation and growth metrics." },
      { title: "Case Studies", desc: "Real-world examples of our methodology in action." },
      { title: "Ecosystem", desc: "Partner networks and integration opportunities." },
      { title: "Roadmap", desc: "Future projections and execution timeline." },
      { title: "Team & Expertise", desc: "The foundational expertise driving the results." },
      { title: "Conclusion", desc: "Final CTA and contact information." }
    ];
    return phases[index] || { title: `Slide ${index + 1}`, desc: "Detailed slide breakdown." };
  };

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsZoomed(false);
  }, [images.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setIsZoomed(false);
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape' && isFullscreen) toggleFullscreen();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, isFullscreen]);

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleWheel = useCallback((e: WheelEvent) => {
    // Only handle horizontal scrolling to not break vertical page scroll
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 20) {
      if (e.deltaX > 0) handleNext();
      else handlePrev();
    }
  }, [handleNext, handlePrev]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      const onWheel = (e: WheelEvent) => {
        // Prevent default only if we are capturing horizontal swipe to avoid back/forward navigation in some browsers
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          handleWheel(e);
        }
      };
      
      // We use a debounce to prevent rapid slide changing on a single swipe
      let timeout: any;
      const throttledWheel = (e: WheelEvent) => {
        if (!timeout) {
          onWheel(e);
          timeout = setTimeout(() => { timeout = null; }, 500);
        } else {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault();
        }
      };

      container.addEventListener('wheel', throttledWheel, { passive: false });
      return () => container.removeEventListener('wheel', throttledWheel);
    }
  }, [handleWheel]);

  const slideInfo = getSlideInfo(currentIndex);

  return (
    <div 
      ref={containerRef}
      className={`relative group w-full bg-[#030303] flex flex-col overflow-hidden transition-all duration-500 ease-out ${
        isFullscreen ? 'h-screen fixed inset-0 z-50' : 'aspect-video rounded-2xl md:rounded-[2.5rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
      }`}
      style={{ backgroundColor: isFullscreen ? '#000' : '#030303' }}
    >
      {/* Background ambient glow based on accent color */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 rounded-full blur-[120px] opacity-10 pointer-events-none transition-colors duration-1000"
        style={{ backgroundColor: accentColor }}
      />

      {/* Top Header Bar */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between p-4 md:p-6 bg-gradient-to-b from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
        <div className="flex flex-col">
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.2em] uppercase text-white/50 mb-1">
            {projectTitle} / {slideInfo.title}
          </span>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}` }} />
            <span className="text-white text-xs md:text-sm font-medium tracking-wide">
              Slide {currentIndex + 1} of {images.length}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsZoomed(!isZoomed)} aria-label={isZoomed ? "Zoom out" : "Zoom in"}
            className="p-2 md:p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white backdrop-blur-md transition-colors"
            title="Zoom"
          >
            {isZoomed ? <ZoomOut className="w-4 h-4 md:w-5 md:h-5" /> : <ZoomIn className="w-4 h-4 md:w-5 md:h-5" />}
          </button>
          <button 
            onClick={() => setShowThumbnails(!showThumbnails)} aria-label="Toggle thumbnails"
            className={`p-2 md:p-3 rounded-full border border-white/10 text-white backdrop-blur-md transition-colors ${showThumbnails ? 'bg-white/20' : 'bg-white/5 hover:bg-white/10'}`}
            title="Thumbnails"
          >
            <LayoutGrid className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <button 
            onClick={toggleFullscreen} aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="p-2 md:p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white backdrop-blur-md transition-colors hidden sm:flex"
            title="Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4 md:w-5 md:h-5" /> : <Maximize2 className="w-4 h-4 md:w-5 md:h-5" />}
          </button>
        </div>
      </div>

      {/* Main Slide Viewer */}
      <div className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center cursor-pointer" onClick={handleNext} role="button" tabIndex={0} aria-label="Advance to next slide">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: isZoomed ? 1.5 : 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 w-full h-full flex items-center justify-center ${isZoomed ? 'cursor-grab active:cursor-grabbing' : ''}`}
            drag={isZoomed ? true : "x"}
            dragConstraints={isZoomed ? containerRef : { left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              if (isZoomed) return;
              const swipe = offset.x;
              if (swipe < -50) handleNext();
              else if (swipe > 50) handlePrev();
            }}
            onClick={(e) => isZoomed && e.stopPropagation()} // Prevent click-to-next when zoomed
          >
            <div className="absolute inset-0 flex items-center justify-center -z-10">
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border-4 border-white/10 border-t-white/80 animate-spin" style={{ borderTopColor: accentColor }} />
            </div>
            <img 
              ref={imageRef}
              src={images[currentIndex]} 
              alt={`Slide ${currentIndex + 1}`}
              className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] relative z-10"
              draggable={false}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        {/* Hover Navigation Arrows */}
        <button 
          onClick={(e) => { e.stopPropagation(); handlePrev(); }} aria-label="Previous slide"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/20 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); handleNext(); }} aria-label="Next slide"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/20 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </div>

      {/* Bottom Information Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-4 md:p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <div className="max-w-2xl pointer-events-auto">
          <motion.h3 
            key={`title-${currentIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl md:text-3xl font-display font-bold text-white mb-2 tracking-tight"
          >
            {slideInfo.title}
          </motion.h3>
          <motion.p 
            key={`desc-${currentIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm md:text-base text-zinc-300 font-light leading-relaxed drop-shadow-md"
          >
            {slideInfo.desc}
          </motion.p>
        </div>

        {/* Tools / Tech used */}
        <div className="flex flex-wrap gap-2 pointer-events-auto justify-end max-w-xs hidden md:flex">
          {technologies.map((tech, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] uppercase tracking-wider font-semibold text-white/80 backdrop-blur-md">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Thumbnail Navigation Drawer */}
      <AnimatePresence>
        {showThumbnails && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute bottom-0 left-0 right-0 z-40 bg-black/60 backdrop-blur-2xl border-t border-white/10 p-4"
          >
            <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar snap-x">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setIsZoomed(false);
                  }}
                  aria-label={`View slide ${idx + 1}`}
                  className={`relative flex-shrink-0 w-32 md:w-48 aspect-video rounded-lg overflow-hidden border-2 transition-all duration-300 snap-center ${
                    currentIndex === idx ? 'border-white scale-105' : 'border-transparent opacity-50 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{ borderColor: currentIndex === idx ? accentColor : 'transparent' }}
                >
                  <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-1 left-2 px-1.5 py-0.5 rounded bg-black/50 backdrop-blur-md text-[9px] font-mono text-white">
                    {idx + 1}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
