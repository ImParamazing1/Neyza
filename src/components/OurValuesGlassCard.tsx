import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';

export default function OurValuesGlassCard() {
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

  // Glass card floating background particles
  const glassParticles = [
    { id: 301, top: '22%', left: '20%', size: '3px', delay: 0.3, duration: 7 },
    { id: 302, top: '78%', left: '75%', size: '4px', delay: 1.4, duration: 8 },
    { id: 303, top: '35%', left: '80%', size: '2.5px', delay: 2.0, duration: 6 },
    { id: 304, top: '82%', left: '15%', size: '3.5px', delay: 0.7, duration: 9 },
  ];

  // Orbiting particles (Stage 5)
  const orbitParticles = [
    { id: 310, r: 12, duration: 7, delay: 0 },
    { id: 311, r: 9, duration: 5.5, delay: 1.8 }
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
      className="relative w-full h-full rounded-[24px] border border-zinc-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#020204]/90 backdrop-blur-[20px] p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08),0_0_30px_rgba(139,92,246,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(139,92,246,0.03)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.12),0_0_40px_rgba(139,92,246,0.12)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(139,92,246,0.12)] data-[active=true]:shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(139,92,246,0.12)] transition-shadow duration-500 overflow-hidden cursor-pointer flex flex-col items-start text-left select-none group/values"
    >
      {/* 1. Subtle large luxury grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none rounded-[24px]" />

      {/* 2. Noise texture layer */}
      <div 
         className="absolute inset-0 opacity-[0.015] mix-blend-overlay pointer-events-none rounded-[24px]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise-values'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise-values)'/%3E%3C/svg%3E")`
        }}
      />

      {/* 3. Glass border glare */}
      <div className="absolute -inset-px bg-gradient-to-br from-white/10 via-white/2 to-transparent rounded-[24px] pointer-events-none" />

      {/* 4. Ambient soft radial glow behind the icon */}
      <div 
        className="absolute top-8 left-8 w-28 h-28 rounded-full pointer-events-none transition-all duration-700 blur-[30px]"
        style={{
          background: isHovered 
            ? 'radial-gradient(circle, rgba(47,128,255,0.18) 0%, rgba(139,92,246,0.18) 100%)' 
            : 'radial-gradient(circle, rgba(47,128,255,0.08) 0%, rgba(139,92,246,0.08) 100%)'
        }}
      />

      {/* 5. Floating background particles */}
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
              ? '0 10px 30px rgba(236,72,153,0.3), inset 0 0 20px rgba(255,255,255,0.1), inset 0 1px 1px rgba(255,255,255,0.2)'
              : '0 0 20px rgba(236,72,153,0.15), inset 0 0 15px rgba(255,255,255,0.05), inset 0 1px 1px rgba(255,255,255,0.15)',
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-16 h-16 rounded-[18px] flex items-center justify-center backdrop-blur-xl bg-zinc-900 dark:bg-white/[0.03] border border-zinc-800/20 dark:border-white/10 dark:border-t-white/25 overflow-hidden"
        >
          {/* Glass Layers & Illumination */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#EC4899]/10 to-[#F43F5E]/10 opacity-50" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-60" />

          {/* Premium Animated Icon */}
          <svg
            viewBox="0 0 64 64"
            className="w-10 h-10 relative z-10 overflow-visible drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="values-grad-main" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EC4899">
                  <animate attributeName="stop-color" values="#EC4899;#F43F5E;#EC4899" dur="5s" repeatCount="indefinite" />
                </stop>
                <stop offset="100%" stopColor="#F43F5E">
                  <animate attributeName="stop-color" values="#F43F5E;#EC4899;#F43F5E" dur="5s" repeatCount="indefinite" />
                </stop>
              </linearGradient>
              <filter id="values-glow-heavy" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Protective pulse expands */}
            <motion.path
              d="M32 8 L14 16 L14 34 C14 46 22 54 32 58 C42 54 50 46 50 34 L50 16 L32 8 Z"
              fill="url(#values-grad-main)"
              opacity="0.15"
              animate={{ 
                scale: isHovered ? [1, 1.2, 1] : [1, 1.05, 1],
                opacity: isHovered ? [0.15, 0.3, 0.15] : [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "32px 32px" }}
            />

            {/* Shield Outline Layered */}
            <path
              d="M32 8 L14 16 L14 34 C14 46 22 54 32 58 C42 54 50 46 50 34 L50 16 L32 8 Z"
              stroke="rgba(0,0,0,0.3)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" 
            />
            <path
              d="M32 8 L14 16 L14 34 C14 46 22 54 32 58 C42 54 50 46 50 34 L50 16 L32 8 Z"
              stroke="url(#values-grad-main)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" 
              filter="url(#values-glow-heavy)"
            />
            
            {/* Shield fills with light */}
            <motion.path
              d="M32 8 L14 16 L14 34 C14 46 22 54 32 58 C42 54 50 46 50 34 L50 16 L32 8 Z"
              fill="url(#values-grad-main)"
              filter="url(#values-glow-heavy)"
              animate={{ 
                opacity: isHovered ? [0.4, 0.7, 0.4] : [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <path
              d="M32 8 L14 16 L14 34 C14 46 22 54 32 58 C42 54 50 46 50 34 L50 16 L32 8 Z"
              stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"
            />

            {/* Checkmark draws itself */}
            <motion.path
              d="M24 34 L30 40 L42 26"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#values-glow-heavy)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            />
            
          </svg>
        </motion.div>
      </motion.div>

      {/* ================= TEXT SECTION ================= */}
      <h3 className="mt-6 text-[18px] sm:text-[20px] font-bold text-zinc-950 dark:text-white tracking-wider font-display uppercase">
        OUR VALUES
      </h3>

      <p className="mt-4 text-[14px] leading-[22.75px] text-zinc-600 dark:text-white/75 font-normal transition-colors duration-300 group-hover/values:text-zinc-950 dark:group-hover/values:text-white group-data-[active=true]/values:text-zinc-950 dark:group-data-[active=true]/values:text-white">
        We champion continuous excellence, complete transparency, and mutual trust. We focus on true value, strategic partnership, and maintaining unmatched output.
      </p>
    </motion.div>
  );
}
