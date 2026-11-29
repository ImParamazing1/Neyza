import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';

interface PremiumButtonProps {
  onClick: () => void;
  label?: string;
}

export function PrimaryPremiumButton({ onClick, label = "Let's Grow Together" }: PremiumButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 120, mass: 0.6 });
  const springY = useSpring(y, { damping: 15, stiffness: 120, mass: 0.6 });
  const [sweepActive, setSweepActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSweepActive(true);
      const timeout = setTimeout(() => setSweepActive(false), 1200);
      return () => clearTimeout(timeout);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.25);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="group relative h-[54px] px-7 rounded-full flex items-center justify-between gap-4 overflow-hidden select-none cursor-pointer transition-all duration-300"
      whileHover={{
        y: -3,
        scale: 1.02,
        boxShadow: '0 0 0 1px rgba(196,121,255,0.45), inset 0 2px 4px rgba(255,255,255,0.35), 0 15px 40px rgba(158,61,255,0.5)'
      }}
      style={{
        background: 'linear-gradient(135deg, #0048ff 0%, #8b2eff 55%, #b55cff 100%)',
        boxShadow: '0 0 0 1px rgba(158,61,255,0.25), inset 0 1px 2px rgba(255,255,255,0.28), 0 10px 28px rgba(0,72,255,0.35)',
        x: springX,
        y: springY,
      }}
    >
      <AnimatePresence>
        {sweepActive && (
          <motion.div
            initial={{ left: '-120%' }}
            animate={{ left: '200%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 pointer-events-none z-0"
          />
        )}
      </AnimatePresence>

      <span className="relative z-10 text-white font-sans text-[15px] sm:text-[16px] font-semibold tracking-wide whitespace-nowrap">
        {label}
      </span>

      <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/15 border border-white/25 transition-transform duration-300 group-hover:scale-105">
        <ArrowRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </motion.button>
  );
}

export function SecondaryPremiumButton({ onClick, label = 'Explore Our Work' }: PremiumButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 120, mass: 0.6 });
  const springY = useSpring(y, { damping: 15, stiffness: 120, mass: 0.6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.25);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      className="group relative h-[54px] px-7 rounded-full flex items-center justify-between gap-4 overflow-hidden select-none cursor-pointer transition-all duration-300 border border-white/25 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md hover:border-white/40"
      whileHover={{ y: -3 }}
    >
      <span className="relative z-10 text-white font-sans text-[15px] sm:text-[16px] font-semibold tracking-tight whitespace-nowrap">
        {label}
      </span>

      <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/10 border border-white/15 transition-transform duration-300 group-hover:scale-105">
        <ArrowDownRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
      </div>
    </motion.button>
  );
}
