import React from 'react';
import { motion } from 'motion/react';
import { SpinningText } from '@/components/ui/spinning-text';
import { Sparkles } from 'lucide-react';

export default function HeroSpinningText() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.8 }}
      className="hidden lg:flex absolute bottom-32 right-12 z-20 items-center justify-center pointer-events-none"
    >
      <div className="relative flex items-center justify-center w-32 h-32 rounded-full">
        {/* Glow behind */}
        <div className="absolute inset-0 rounded-full bg-[#c479ff]/10 blur-xl"></div>
        
        {/* Spinning Text */}
        <SpinningText
          radius={4.5}
          duration={12}
          className="text-[12px] font-bold tracking-[0.2em] uppercase text-zinc-800/80 dark:text-white/70"
        >
          AWARD WINNING DESIGN STUDIO • 
        </SpinningText>
        
        {/* Center Icon */}
        <div className="absolute flex items-center justify-center w-10 h-10 rounded-full bg-white/80 dark:bg-white/5 border border-zinc-200 dark:border-white/10 backdrop-blur-sm shadow-[0_0_15px_rgba(196,121,255,0.2)] dark:shadow-[0_0_15px_rgba(196,121,255,0.3)]">
          <Sparkles className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff]" />
        </div>
      </div>
    </motion.div>
  );
}
