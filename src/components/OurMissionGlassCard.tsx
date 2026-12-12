import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';

export default function OurMissionGlassCard() {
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

  // Gradient rotation coordinates for rotating gradient around target rings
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
    { id: 1, top: '25%', left: '80%', size: '3px', delay: 0.5, duration: 7 },
    { id: 2, top: '70%', left: '15%', size: '4px', delay: 1.2, duration: 9 },
    { id: 3, top: '35%', left: '20%', size: '2px', delay: 2.5, duration: 6 },
    { id: 4, top: '85%', left: '75%', size: '3.5px', delay: 0.1, duration: 8 },
  ];

  // Rotating orbiting particles (orbiting around target center: cx=16, cy=16) (Stage 6)
  const orbitParticles = [
    { id: 101, r: 11, duration: 8, delay: 0 },
    { id: 102, r: 8, duration: 6, delay: 1.5 },
    { id: 103, r: 13, duration: 10, delay: 0.7 }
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
      className="relative w-full h-full rounded-[24px] border border-zinc-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#020204]/90 backdrop-blur-[20px] p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08),0_0_30px_rgba(139,92,246,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(139,92,246,0.03)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.12),0_0_40px_rgba(139,92,246,0.12)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(139,92,246,0.12)] data-[active=true]:shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(139,92,246,0.12)] transition-shadow duration-500 overflow-hidden cursor-pointer flex flex-col items-start text-left select-none group/mission"
    >
      {/* 1. Subtle large luxury grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none rounded-[24px]" />

      {/* 2. Subtle noise texture overlay */}
      <div 
         className="absolute inset-0 opacity-[0.015] mix-blend-overlay pointer-events-none rounded-[24px]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise-mission'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise-mission)'/%3E%3C/svg%3E")`
        }}
      />

      {/* 2. Soft glass glare highlight */}
      <div className="absolute -inset-px bg-gradient-to-br from-white/10 via-white/2 to-transparent rounded-[24px] pointer-events-none" />

      {/* 3. Ambient soft radial glow behind the icon */}
      <div className="absolute top-8 left-8 w-32 h-32 rounded-full pointer-events-none transition-all duration-700 blur-[35px]"
        style={{
          background: isHovered 
             ? 'radial-gradient(circle, rgba(47,128,255,0.4) 0%, rgba(47,128,255,0) 70%)'
             : 'radial-gradient(circle, rgba(47,128,255,0.15) 0%, rgba(47,128,255,0) 70%)'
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
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#8B5CF6]/[0.01] to-transparent opacity-0 group-hover/mission:opacity-100 group-data-[active=true]/mission:opacity-100 transition-opacity duration-700 pointer-events-none" />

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
              ? '0 10px 30px rgba(47,128,255,0.3), inset 0 0 20px rgba(255,255,255,0.1), inset 0 1px 1px rgba(255,255,255,0.2)'
              : '0 0 20px rgba(47,128,255,0.15), inset 0 0 15px rgba(255,255,255,0.05), inset 0 1px 1px rgba(255,255,255,0.15)',
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-16 h-16 rounded-[18px] flex items-center justify-center backdrop-blur-xl bg-zinc-900 dark:bg-white/[0.03] border border-zinc-800/20 dark:border-white/10 dark:border-t-white/25 overflow-hidden"
        >
          {/* Glass Layers & Illumination */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2F80FF]/10 to-[#c479ff]/10 opacity-50" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-60" />

          {/* Premium Animated Icon */}
          <svg
            viewBox="0 0 64 64"
            className="w-10 h-10 relative z-10 overflow-visible drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="mission-grad-main" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22D3EE">
                  <animate attributeName="stop-color" values="#22D3EE;#6366F1;#22D3EE" dur="8s" repeatCount="indefinite" />
                </stop>
                <stop offset="100%" stopColor="#c479ff">
                  <animate attributeName="stop-color" values="#c479ff;#22D3EE;#c479ff" dur="8s" repeatCount="indefinite" />
                </stop>
              </linearGradient>
              <linearGradient id="mission-grad-accent" x1="0" y1="64" x2="64" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <filter id="mission-glow-heavy" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            
            {/* Base solid circle (translucent depth) */}
            <circle cx="32" cy="32" r="22" fill="url(#mission-grad-main)" opacity="0.15" />

            {/* Slowly rotating radar rings */}
            <motion.g
              animate={{ rotate: isHovered ? 90 : 360 }}
              transition={{ duration: isHovered ? 2 : 12, ease: isHovered ? "easeOut" : "linear", repeat: Infinity }}
              style={{ transformOrigin: "32px 32px" }}
            >
              <circle cx="32" cy="32" r="22" stroke="url(#mission-grad-main)" strokeWidth="2" strokeDasharray="6 6" opacity="0.6" strokeLinecap="round" />
              <circle cx="32" cy="32" r="14" stroke="url(#mission-grad-accent)" strokeWidth="1.5" strokeDasharray="30 10" opacity="0.8" strokeLinecap="round" />
            </motion.g>

            {/* Expanding target pulse */}
            <motion.circle
              cx="32"
              cy="32"
              r="7"
              fill="url(#mission-grad-main)"
              filter="url(#mission-glow-heavy)"
              animate={{ 
                scale: isHovered ? [1, 1.4, 1] : [1, 1.15, 1],
                opacity: isHovered ? [0.9, 1, 0.9] : [0.6, 0.9, 0.6]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Premium Arrow Layer */}
            <motion.g
              animate={{
                x: isHovered ? [0, 6, 0] : [0, 2, 0],
                y: isHovered ? [0, -6, 0] : [0, -2, 0],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Outer thick stroke for depth */}
              <path d="M38 26 L56 8 M56 8 L44 8 M56 8 L56 20" stroke="rgba(0,0,0,0.3)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              {/* Inner glowing stroke */}
              <path d="M38 26 L56 8 M56 8 L44 8 M56 8 L56 20" stroke="url(#mission-grad-main)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter="url(#mission-glow-heavy)" />
              {/* Core bright stroke */}
              <path d="M38 26 L56 8 M56 8 L44 8 M56 8 L56 20" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
            </motion.g>
          </svg>
        </motion.div>
      </motion.div>

      {/* ================= TEXT SECTION ================= */}
      <h3 className="mt-6 text-[18px] sm:text-[20px] font-bold text-zinc-950 dark:text-white tracking-wider font-display uppercase">
        OUR MISSION
      </h3>

      <p className="mt-4 text-[14px] leading-[22.75px] text-zinc-600 dark:text-white/75 font-normal transition-colors duration-300 group-hover/mission:text-zinc-950 dark:group-hover/mission:text-white group-data-[active=true]/mission:text-zinc-950 dark:group-data-[active=true]/mission:text-white">
        We transform ideas into strategic digital experiences that strengthen brands, attract the right audience, and deliver measurable business growth.
      </p>
    </motion.div>
  );
}
