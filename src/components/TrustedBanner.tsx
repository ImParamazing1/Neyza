import React from 'react';
import { motion } from 'motion/react';
import { LogoMarquee } from './LogoMarquee';

export default function TrustedBanner() {
  const brands = [
    { 
      name: "Blymo", 
      icon: <path d="M12 2L2 7l10 5 10-5-10-5zm0 10l-10-5v10l10 5 10-5V7l-10 5z" fill="currentColor" />, 
      textClass: "font-bold font-sans tracking-tight" 
    },
    { 
      name: "Propify", 
      icon: <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />, 
      textClass: "font-bold font-sans tracking-tight" 
    },
    { 
      name: "Biogut", 
      icon: <path d="M11 20A7 7 0 0 1 4 13C4 7 11 2 11 2S18 7 18 13A7 7 0 0 1 11 20Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />, 
      textClass: "font-bold font-sans tracking-tight" 
    },
    { 
      name: "Chronix", 
      icon: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M12 7v5l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></>, 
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
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 pt-8 border-t border-zinc-200/80 dark:border-white/5">
        <div className="shrink-0 flex items-center h-full">
          <p className="text-zinc-600 dark:text-zinc-400 text-[13px] sm:text-sm font-semibold tracking-wide leading-tight">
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
