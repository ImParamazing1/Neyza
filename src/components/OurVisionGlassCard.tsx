import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence , useInView } from 'motion/react';

export default function OurVisionGlassCard() {
  const [isMouseHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    setIsTouchDevice(mediaQuery.matches);
    const listener = (e) => setIsTouchDevice(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const isHovered = isMouseHovered || (isTouchDevice && isInView);

  // Gradient rotation coordinates for Stage 5
  const gradientAnimate = {
    x1: ["0%", "100%", "100%", "0%", "0%"],
    y1: ["0%", "0%", "100%", "100%", "0%"],
    x2: ["100%", "100%", "0%", "0%", "100%"],
    y2: ["100%", "0%", "0%", "100%", "100%"],
  };

  const gradientTransition = {
    duration: 15,
    repeat: Infinity,
    ease: "linear"
  };

  // Breathing effect for the entire icon
  const breathingVariants = {
    animate: {
      scale: [1, 1.02, 1],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Animated floating particles inside the card
  const glassParticles = [
    { id: 1, top: '20%', left: '15%', size: '3px', delay: 0, duration: 6 },
    { id: 2, top: '75%', left: '80%', size: '4px', delay: 1, duration: 8 },
    { id: 3, top: '45%', left: '70%', size: '2px', delay: 2, duration: 5 },
    { id: 4, top: '80%', left: '25%', size: '3.5px', delay: 0.5, duration: 7 },
  ];

  // Internal SVG particles travelling upwards inside the bulb (Stage 4)
  const bulbParticles = [
    { id: 10, startX: 14, startY: 22, delay: 0, duration: 3 },
    { id: 11, startX: 18, startY: 21, delay: 0.7, duration: 2.5 },
    { id: 12, startX: 16, startY: 23, delay: 1.4, duration: 3.2 },
    { id: 13, startX: 13, startY: 20, delay: 2.1, duration: 2.8 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-full rounded-[24px] border border-zinc-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#020204]/90 backdrop-blur-[20px] p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08),0_0_30px_rgba(139,92,246,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(139,92,246,0.03)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.12),0_0_40px_rgba(139,92,246,0.12)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(139,92,246,0.12)] data-[active=true]:shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(139,92,246,0.12)] transition-shadow duration-500 overflow-hidden cursor-pointer flex flex-col items-start text-left select-none group/vision"
    >
      {/* 1. Subtle large luxury grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none rounded-[24px]" />

      {/* 2. Subtle noise texture overlay */}
      <div 
         className="absolute inset-0 opacity-[0.015] mix-blend-overlay pointer-events-none rounded-[24px]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise-vision'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise-vision)'/%3E%3C/svg%3E")`
        }}
      />

      {/* 2. Soft glass glare highlight */}
      <div className="absolute -inset-px bg-gradient-to-br from-white/10 via-white/2 to-transparent rounded-[24px] pointer-events-none" />

      {/* 3. Ambient soft radial glow behind the icon */}
      <div className="absolute top-8 left-8 w-32 h-32 rounded-full pointer-events-none transition-all duration-700 blur-[35px]"
        style={{
          background: isHovered 
             ? 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, rgba(6,182,212,0) 70%)'
             : 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(6,182,212,0) 70%)'
        }}
      />
      {/* 4. Tiny floating glass particles inside card */}
      {glassParticles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/10 pointer-events-none"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      {/* 5. Animated subtle background gradient sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#8B5CF6]/[0.01] to-transparent opacity-0 group-hover/vision:opacity-100 group-data-[active=true]/vision:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* ================= ICON SECTION ================= */}
      <motion.div
        variants={breathingVariants}
        animate="animate"
        className="relative z-10"
      >
        <motion.div
          animate={{
            scale: isHovered ? 1.05 : 1.0,
            y: isHovered ? -4 : 0,
            boxShadow: isHovered 
              ? '0 10px 30px rgba(6,182,212,0.3), inset 0 0 20px rgba(255,255,255,0.1), inset 0 1px 1px rgba(255,255,255,0.2)'
              : '0 0 20px rgba(6,182,212,0.15), inset 0 0 15px rgba(255,255,255,0.05), inset 0 1px 1px rgba(255,255,255,0.15)',
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-16 h-16 rounded-[18px] flex items-center justify-center backdrop-blur-xl bg-zinc-900 dark:bg-white/[0.03] border border-zinc-800/20 dark:border-white/10 dark:border-t-white/25 overflow-hidden"
        >
          {/* Glass Layers & Illumination */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#06B6D4]/10 to-[#6366F1]/10 opacity-50" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-60" />

          {/* Premium Animated Icon */}
          <svg
            viewBox="0 0 64 64"
            className="w-10 h-10 relative z-10 overflow-visible drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="vision-grad-main" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#06B6D4">
                  <animate attributeName="stop-color" values="#06B6D4;#8B5CF6;#06B6D4" dur="7s" repeatCount="indefinite" />
                </stop>
                <stop offset="100%" stopColor="#6366F1">
                  <animate attributeName="stop-color" values="#6366F1;#06B6D4;#6366F1" dur="7s" repeatCount="indefinite" />
                </stop>
              </linearGradient>
              <linearGradient id="vision-grad-bulb" x1="32" y1="10" x2="32" y2="50" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
              </linearGradient>
              <filter id="vision-glow-heavy" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Glowing Bulb Background */}
            <motion.path
              d="M32 10 C21 10 14 18 14 28 C14 34 18 39 21 42 L21 46 C21 48 23 50 25 50 L39 50 C41 50 43 48 43 46 L43 42 C46 39 50 34 50 28 C50 18 43 10 32 10 Z"
              fill="url(#vision-grad-bulb)"
              filter="url(#vision-glow-heavy)"
              animate={{ opacity: isHovered ? [0.7, 1, 0.7] : [0.4, 0.6, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Bulb Outline Premium Layered */}
            <path
              d="M32 10 C21 10 14 18 14 28 C14 34 18 39 21 42 L21 46 C21 48 23 50 25 50 L39 50 C41 50 43 48 43 46 L43 42 C46 39 50 34 50 28 C50 18 43 10 32 10 Z"
              stroke="rgba(0,0,0,0.4)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" 
            />
            <path
              d="M32 10 C21 10 14 18 14 28 C14 34 18 39 21 42 L21 46 C21 48 23 50 25 50 L39 50 C41 50 43 48 43 46 L43 42 C46 39 50 34 50 28 C50 18 43 10 32 10 Z"
              stroke="url(#vision-grad-main)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" 
              filter="url(#vision-glow-heavy)"
            />
            <path
              d="M32 10 C21 10 14 18 14 28 C14 34 18 39 21 42 L21 46 C21 48 23 50 25 50 L39 50 C41 50 43 48 43 46 L43 42 C46 39 50 34 50 28 C50 18 43 10 32 10 Z"
              stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"
            />

            {/* Base rings */}
            <line x1="25" y1="55" x2="39" y2="55" stroke="url(#vision-grad-main)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="28" y1="60" x2="36" y2="60" stroke="url(#vision-grad-main)" strokeWidth="2.5" strokeLinecap="round" />

            {/* Inner Filament Glowing */}
            <motion.path
              d="M 26 36 L 26 28 C 26 23, 38 23, 38 28 L 38 36"
              stroke="url(#vision-grad-main)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#vision-glow-heavy)"
              animate={{ 
                opacity: isHovered ? [0.8, 1, 0.8] : [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Spark Particles (Tiny stars around) */}
            <motion.circle cx="16" cy="16" r="1.5" fill="#22D3EE" filter="url(#vision-glow-heavy)"
              animate={{ opacity: isHovered ? [0, 1, 0] : [0, 0.5, 0], scale: isHovered ? [0.5, 1.5, 0.5] : 1 }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
            />
            <motion.circle cx="48" cy="14" r="2" fill="#c479ff" filter="url(#vision-glow-heavy)"
              animate={{ opacity: isHovered ? [0, 1, 0] : [0, 0.5, 0], scale: isHovered ? [0.5, 1.5, 0.5] : 1 }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
            />
            <motion.circle cx="52" cy="30" r="1.5" fill="#6366F1" filter="url(#vision-glow-heavy)"
              animate={{ opacity: isHovered ? [0, 1, 0] : [0, 0.5, 0], scale: isHovered ? [0.5, 1.5, 0.5] : 1 }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            />
            
          </svg>
        </motion.div>
      </motion.div>

      {/* ================= TEXT SECTION ================= */}
      <h3 className="mt-6 text-[18px] sm:text-[20px] font-bold text-zinc-950 dark:text-white tracking-wider font-display uppercase">
        OUR VISION
      </h3>

      <p className="mt-4 text-[14px] leading-[22.75px] text-zinc-600 dark:text-white/75 font-normal transition-colors duration-300 group-hover/vision:text-zinc-950 dark:group-hover/vision:text-white group-data-[active=true]/vision:text-zinc-950 dark:group-data-[active=true]/vision:text-white">
        We don't just create beautiful brands. <br className="hidden sm:inline" />
        We engineer digital experiences that inspire trust, build authority, and accelerate business growth.
      </p>
    </motion.div>
  );
}
