import React from 'react';
import { motion } from 'motion/react';

export default function HeroStats() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.45 }}
      className="flex items-center gap-3 sm:gap-4 mt-10 sm:mt-14 lg:mt-20"
    >
      {/* 150+ Card - Brand Blue */}
      <div className="relative group w-[160px] sm:w-[180px] h-[95px] sm:h-[110px] rounded-2xl p-4 flex flex-col justify-between overflow-hidden cursor-pointer"
           style={{ 
             background: 'linear-gradient(135deg, rgba(0,72,255,0.15) 0%, rgba(0,72,255,0.02) 100%)',
             border: '1px solid rgba(0,72,255,0.15)',
             boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)'
           }}>
        
        {/* Subtle top edge glow */}
        <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
        
        {/* Hover inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0048ff]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        <div className="flex justify-between items-start z-10 relative w-full">
          <span className="text-[36px] sm:text-[42px] leading-none font-medium tracking-tight text-white/95 font-display">
            150+
          </span>
          {/* Custom Asterisk Icon */}
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/70 mt-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11 2h2v7.1l6.1-3.5 1 1.7-6.1 3.5 6.1 3.5-1 1.7-6.1-3.5V19.6h-2v-7.1l-6.1 3.5-1-1.7 6.1-3.5-6.1-3.5 1-1.7 6.1 3.5V2z" />
          </svg>
        </div>
        
        <div className="z-10 relative">
          <span className="text-[10px] sm:text-[11px] font-sans tracking-wide font-medium text-white/60">
            Projects delivered <span className="opacity-40">•••</span>
          </span>
        </div>
      </div>

      {/* 98% Card - Brand Purple */}
      <div className="relative group w-[160px] sm:w-[180px] h-[95px] sm:h-[110px] rounded-2xl p-4 flex flex-col justify-between overflow-hidden cursor-pointer"
           style={{ 
             background: 'linear-gradient(135deg, rgba(196,121,255,0.2) 0%, rgba(196,121,255,0.05) 100%)',
             border: '1px solid rgba(196,121,255,0.2)',
             boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)'
           }}>
        
        {/* Subtle top edge glow */}
        <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
        
        {/* Hover inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#c479ff]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        <div className="flex justify-between items-start z-10 relative w-full">
          <span className="text-[36px] sm:text-[42px] leading-none font-medium tracking-tight text-white font-display">
            98%
          </span>
          {/* Custom Asterisk Icon */}
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/90 mt-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11 2h2v7.1l6.1-3.5 1 1.7-6.1 3.5 6.1 3.5-1 1.7-6.1-3.5V19.6h-2v-7.1l-6.1 3.5-1-1.7 6.1-3.5-6.1-3.5 1-1.7 6.1 3.5V2z" />
          </svg>
        </div>
        
        <div className="z-10 relative">
          <span className="text-[10px] sm:text-[11px] font-sans tracking-wide font-medium text-white/80">
            Client satisfaction <span className="opacity-40">•••</span>
          </span>
        </div>
      </div>
      
    </motion.div>
  );
}
