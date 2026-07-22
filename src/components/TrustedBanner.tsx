import React from 'react';
import { motion } from 'motion/react';
import { LogoMarquee } from './LogoMarquee';

export default function TrustedBanner() {
  const brands = [
    { 
      name: "Supa Blox", 
      icon: <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="4" />, 
      textClass: "font-bold font-sans tracking-tight" 
    },
    { 
      name: "Hype Blox", 
      icon: <path d="M6 3h12v4l-5 5 5 5v4H6v-4l5-5-5-5V3z" fill="currentColor" />, 
      textClass: "font-bold font-sans tracking-tight" 
    },
    { 
      name: "Frame Blox", 
      icon: <><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" /></>, 
      textClass: "font-bold font-sans tracking-tight" 
    },
    { 
      name: "Ultra Blox", 
      icon: <><circle cx="10" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="16" cy="12" r="6" fill="currentColor" /></>, 
      textClass: "font-bold font-sans tracking-tight" 
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="mt-16 lg:mt-24 w-full"
    >
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 pt-8 border-t border-white/5">
        <div className="shrink-0 flex items-center h-full">
          <p className="text-zinc-400 text-[13px] sm:text-sm font-semibold tracking-wide leading-tight">
            Trusted by Brands We've<br/>Helped Shape
          </p>
        </div>
        
        <div className="flex-1 overflow-hidden w-full">
          <LogoMarquee items={brands} speed="slow" />
        </div>
      </div>
    </motion.div>
  );
}
