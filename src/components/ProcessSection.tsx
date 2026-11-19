import React, { useState, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Search, Compass, Palette, Zap, Gauge, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';

interface StepData {
  num: string;
  title: string;
  desc: string;
  glowColor: string;
  numBg: string;
  color: string;
  icon: React.ComponentType<any>;
}

function ProcessStepCard({ step, isActive }: { step: StepData; isActive: boolean }) {
  const Icon = step.icon;
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      style={{ '--hover-color': step.color } as React.CSSProperties}
      className={`group relative rounded-[22px] p-5 sm:p-6 bg-white/95 dark:bg-[#07070F]/90 backdrop-blur-xl border transition-all duration-500 cursor-pointer overflow-hidden w-full ${
        isActive 
          ? 'border-[#9e3dff]/50 dark:border-white/25 bg-white dark:bg-[#090915] shadow-[0_15px_40px_rgba(15,23,42,0.12),0_0_25px_rgba(196,121,255,0.18)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(196,121,255,0.15)]' 
          : 'border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 hover:bg-white dark:hover:bg-[#090915] hover:shadow-[0_15px_30px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_15px_30px_rgba(0,0,0,0.7)]'
      }`}
    >
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-40 rounded-[22px]" />
      
      {/* Top Edge Glow */}
      <div 
        className={`absolute top-0 left-6 right-6 h-[1.5px] transition-opacity duration-500 pointer-events-none ${
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        style={{
          background: `linear-gradient(90deg, transparent, ${step.color}, transparent)`
        }}
      />

      {/* Dynamic ambient spotlight */}
      <div 
        className={`absolute -bottom-16 -right-16 w-32 h-32 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
          isActive ? 'opacity-20 dark:opacity-35 scale-125' : 'opacity-5 dark:opacity-10 group-hover:opacity-25 dark:group-hover:opacity-40 group-hover:scale-125'
        }`}
        style={{ backgroundColor: step.color }}
      />

      {/* Header element */}
      <div className="flex items-center justify-between relative z-10 mb-4">
        <div className="flex items-center gap-3">
          {/* Icon Container with glowing ring and spinning orbit */}
          <div 
            className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/[0.08] flex items-center justify-center text-zinc-600 group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-white transition-all duration-300 relative overflow-hidden"
          >
            <div 
              className={`absolute inset-0 transition-opacity duration-300 ${
                isActive ? 'opacity-20' : 'opacity-0 group-hover:opacity-20'
              }`}
              style={{
                background: `radial-gradient(circle, ${step.color} 30%, transparent 70%)`
              }}
            />
            
            {/* Spinning ring orbit */}
            <motion.div
              className="absolute inset-1 rounded-[8px] border border-dashed border-zinc-300/60 dark:border-white/[0.04] group-hover:border-zinc-400 dark:group-hover:border-white/[0.15] pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />

            <Icon 
              className="w-4 h-4 relative z-10 transition-all duration-300 group-hover:scale-110 text-zinc-600 dark:text-zinc-400 group-hover:[color:var(--hover-color)] group-hover:[filter:drop-shadow(0_0_6px_var(--hover-color))]" 
            />
          </div>

          <div className="flex flex-col">
            <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-500">STAGE</span>
            <span className="text-[10px] font-bold tracking-wider text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white transition-colors duration-300">
              PHASE {step.num}
            </span>
          </div>
        </div>

        {/* Status badge */}
        <span className={`text-[9px] font-mono font-semibold rounded-full px-2 py-0.5 border transition-all duration-300 ${
          isActive 
            ? 'text-zinc-950 border-zinc-300 bg-zinc-100 dark:text-white dark:border-white/20 dark:bg-white/[0.06]' 
            : 'text-zinc-500 bg-zinc-100/70 dark:bg-white/[0.02] border-zinc-200 dark:border-white/[0.05] group-hover:border-zinc-300 dark:group-hover:border-white/10 group-hover:text-zinc-800 dark:group-hover:text-zinc-300'
        }`}>
          {isActive ? 'ACTIVE' : 'STEP ' + step.num}
        </span>
      </div>

      {/* Title & Description */}
      <div className="relative z-10">
        <h3 className="text-[18px] sm:text-[19px] font-black font-display tracking-tight text-zinc-950 dark:text-white group-hover:text-[var(--hover-color)] transition-colors duration-300">
          {step.title}
        </h3>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400 text-[13px] sm:text-[13.5px] leading-relaxed font-normal group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors duration-300 line-clamp-3">
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const steps: StepData[] = [
    {
      num: "01",
      title: "DISCOVER",
      desc: "Understand your business, audience, competitors, and goals to build a strong strategic foundation.",
      glowColor: "rgba(0,72,255, 0.4)",
      numBg: "from-[#0048ff] to-[#1D4ED8]",
      color: "#0048ff",
      icon: Search,
    },
    {
      num: "02",
      title: "STRATEGIZE",
      desc: "Create a customized growth roadmap including branding, marketing, content, and advertising strategy.",
      glowColor: "rgba(196,121,255, 0.4)",
      numBg: "from-[#c479ff] to-[#7E22CE]",
      color: "#c479ff",
      icon: Compass,
    },
    {
      num: "03",
      title: "DESIGN",
      desc: "Design premium visual identities, websites, creatives, and user experiences that build trust.",
      glowColor: "rgba(0,217,255, 0.4)",
      numBg: "from-[#00D9FF] to-[#00B4D8]",
      color: "#00D9FF",
      icon: Palette,
    },
    {
      num: "04",
      title: "EXECUTE",
      desc: "Launch campaigns, websites, branding, and digital assets with precision and consistency.",
      glowColor: "rgba(255,45,141, 0.4)",
      numBg: "from-[#FF2D8D] to-[#BE185D]",
      color: "#FF2D8D",
      icon: Zap,
    },
    {
      num: "05",
      title: "OPTIMIZE",
      desc: "Analyze performance, improve conversions, refine campaigns, and maximize ROI.",
      glowColor: "rgba(0,72,255, 0.4)",
      numBg: "from-[#0048ff] to-[#1D4ED8]",
      color: "#0048ff",
      icon: Gauge,
    },
    {
      num: "06",
      title: "SCALE",
      desc: "Expand your digital presence through continuous optimization, automation, and long-term growth.",
      glowColor: "rgba(196,121,255, 0.4)",
      numBg: "from-[#c479ff] to-[#7E22CE]",
      color: "#c479ff",
      icon: TrendingUp,
    },
  ];

  const [activeStep, setActiveStep] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Sync scroll position with active step
  const handleScroll = useCallback(() => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.offsetWidth > 640 ? 370 : 310;
    const newIndex = Math.min(
      steps.length - 1,
      Math.max(0, Math.round(scrollLeft / cardWidth))
    );
    if (newIndex !== activeStep) {
      setActiveStep(newIndex);
    }
  }, [activeStep, steps.length]);

  const scrollToStep = (index: number) => {
    setActiveStep(index);
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const stepElements = container.querySelectorAll('[data-step-index]');
    if (stepElements[index]) {
      stepElements[index].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  };

  const scrollLeft = () => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
  };

  return (
    <section id="process-section" className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-20 lg:py-28 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      
      {/* 1. Thin low-opacity square grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* 2. Soft ambient lighting glows */}
      <div className="absolute top-1/4 right-1/10 w-[600px] h-[600px] bg-[#c479ff]/4 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-[650px] h-[650px] bg-[#0048ff]/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= TOP SECTION (HEADER) ================= */}
        <div className="flex flex-col items-start mb-12 max-w-3xl">
          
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
                OUR PROCESS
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
            From Strategy to{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent select-none drop-shadow-[0_0_20px_rgba(158,61,255,0.25)]">
              Growth.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-3 text-zinc-600 dark:text-[#A8A8B3] text-[15px] sm:text-[16px] leading-relaxed max-w-[620px] font-normal"
          >
            Every successful brand follows a clear process. At NEYZA, we combine creativity, strategy, and execution to deliver measurable business growth.
          </motion.p>

        </div>

        {/* ================= INTERACTIVE STEP TABS ================= */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 hide-scrollbar scroll-smooth">
          {steps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.num}
                onClick={() => scrollToStep(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  isActive
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-black shadow-[0_6px_20px_rgba(15,23,42,0.18)] dark:shadow-[0_0_20px_rgba(255,255,255,0.4)] scale-105'
                    : 'bg-white dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.07] border border-zinc-200 dark:border-white/[0.08]'
                }`}
              >
                <span style={{ color: isActive ? '#c479ff' : step.color }}>✦</span>
                <span>{step.num}. {step.title}</span>
              </button>
            );
          })}
        </div>

        {/* ================= CLEAN CENTER-AXIS HORIZONTAL TIMELINE ================= */}
        {/* 01 Lower, 02 Upper, 03 Lower, 04 Upper, 05 Lower, 06 Upper */}
        <div className="relative w-full">
          
          {/* Floating Left and Right Navigation Buttons for Desktop */}
          <button
            onClick={scrollLeft}
            aria-label="Scroll process steps left"
            className="hidden md:flex group absolute -left-3 lg:-left-6 top-1/2 -translate-y-1/2 z-40 w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-zinc-200 dark:border-white/20 bg-white/90 dark:bg-black/80 backdrop-blur-xl items-center justify-center text-zinc-900 dark:text-white shadow-[0_8px_32px_rgba(15,23,42,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-black hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0048ff]"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform duration-300" />
          </button>

          <button
            onClick={scrollRight}
            aria-label="Scroll process steps right"
            className="hidden md:flex group absolute -right-3 lg:-right-6 top-1/2 -translate-y-1/2 z-40 w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-zinc-200 dark:border-white/20 bg-white/90 dark:bg-black/80 backdrop-blur-xl items-center justify-center text-zinc-900 dark:text-white shadow-[0_8px_32px_rgba(15,23,42,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-black hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0048ff]"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>

          {/* Edge Blur Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 z-20 pointer-events-none bg-gradient-to-r from-[#FAFAFC] dark:from-[#050505] to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 z-20 pointer-events-none bg-gradient-to-l from-[#FAFAFC] dark:from-[#050505] to-transparent" />

          {/* Scrollable Track Container */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="w-full overflow-x-auto pb-6 pt-6 hide-scrollbar snap-x snap-mandatory scroll-smooth relative"
            style={{ minHeight: '620px' }}
          >
            {/* Inner track that sizes to full content width so the line connects 01 to 06 continuously */}
            <div className="min-w-max w-max flex items-stretch gap-6 sm:gap-10 px-8 sm:px-16 relative">
              
              {/* CONTINUOUS SINGLE STRAIGHT GLOWING CENTER LINE SPANNING FULL LENGTH */}
              <div 
                className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#8B5CF6]/50 via-[#c479ff] to-[#0048ff] pointer-events-none z-10"
                style={{
                  filter: 'drop-shadow(0 0 6px rgba(196,121,255, 0.8)) drop-shadow(0 0 16px rgba(0,72,255, 0.4))'
                }}
              />

              {/* Glowing Energy Pulse gliding across center line */}
              <motion.div
                className="absolute left-0 w-64 h-[2px] -translate-y-1/2 top-1/2 bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none z-10"
                animate={{
                  left: ['0%', '100%'],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                style={{
                  filter: 'drop-shadow(0 0 8px #ffffff)'
                }}
              />

              {steps.map((step, idx) => {
                const isLower = idx % 2 === 0; // 01, 03, 05 are LOWER; 02, 04, 06 are UPPER
                const isActive = activeStep === idx;

                return (
                  <div
                    key={step.num}
                    data-step-index={idx}
                    className="relative shrink-0 snap-center w-[290px] sm:w-[330px] md:w-[360px] grid grid-rows-[280px_70px_280px] items-center"
                  >
                    
                    {/* ROW 1 (UPPER ZONE: 280px): If NOT isLower (02, 04, 06), Card is UPPER */}
                    <div className="w-full h-full flex flex-col justify-end items-center">
                      {!isLower ? (
                        <div className="w-full flex flex-col items-center">
                          <ProcessStepCard step={step} isActive={isActive} />
                          {/* Vertical connector stem from card bottom down to central node */}
                          <div 
                            className="w-[2px] h-6 bg-gradient-to-b from-zinc-300 to-[#c479ff] dark:from-white/20 dark:to-[#c479ff] pointer-events-none mt-2"
                            style={{ filter: 'drop-shadow(0 0 4px rgba(196,121,255,0.6))' }}
                          />
                        </div>
                      ) : (
                        <div className="w-full h-full" />
                      )}
                    </div>

                    {/* ROW 2 (MIDDLE ZONE: 70px): Central node locked directly on the line */}
                    <div className="w-full h-full flex items-center justify-center relative">
                      <div 
                        onClick={() => scrollToStep(idx)}
                        className="relative z-30 cursor-pointer select-none group"
                      >
                        <div className="relative w-12 h-12 rounded-full flex items-center justify-center bg-white dark:bg-[#050505] border border-zinc-300 dark:border-white/20 shadow-[0_6px_18px_rgba(15,23,42,0.15)] dark:shadow-[0_8px_20px_rgba(0,0,0,0.9)] group-hover:scale-110 transition-transform duration-300">
                          {/* Active / hover halo */}
                          <div 
                            className={`absolute inset-0 rounded-full blur-[8px] transition-opacity duration-300 ${
                              isActive ? 'opacity-80 scale-125' : 'opacity-35 group-hover:opacity-70'
                            }`}
                            style={{ backgroundColor: step.glowColor }} 
                          />
                          {/* Inner gradient core */}
                          <div className={`absolute inset-1 rounded-full bg-gradient-to-br ${step.numBg} opacity-90 group-hover:opacity-100 transition-opacity flex items-center justify-center`} />
                          <span className="relative z-10 text-sm font-black font-display text-white tracking-tight">
                            {step.num}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ROW 3 (LOWER ZONE: 280px): If isLower (01, 03, 05), Card is LOWER */}
                    <div className="w-full h-full flex flex-col justify-start items-center">
                      {isLower ? (
                        <div className="w-full flex flex-col items-center">
                          {/* Vertical connector stem from central node down to card top */}
                          <div 
                            className="w-[2px] h-6 bg-gradient-to-b from-[#c479ff] to-zinc-300 dark:from-[#c479ff] dark:to-white/20 pointer-events-none mb-2"
                            style={{ filter: 'drop-shadow(0 0 4px rgba(196,121,255,0.6))' }}
                          />
                          <ProcessStepCard step={step} isActive={isActive} />
                        </div>
                      ) : (
                        <div className="w-full h-full" />
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* Hide scrollbar utility */}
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
