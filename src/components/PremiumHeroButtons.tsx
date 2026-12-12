import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface HeroCTAProps {
  onStartProject?: () => void;
  onExploreWork?: () => void;
}

export default function PremiumHeroButtons({ onStartProject, onExploreWork }: HeroCTAProps) {
  const handleStart = () => {
    if (onStartProject) {
      onStartProject();
    } else {
      document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWork = () => {
    if (onExploreWork) {
      onExploreWork();
    } else {
      document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4 pt-1">
      <button
        type="button"
        onClick={handleStart}
        className="group relative inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-full bg-[#3047FF] hover:bg-[#1914CC] text-[#F7F7FA] font-display text-[14.5px] sm:text-[15px] font-semibold tracking-tight shadow-[0_14px_38px_rgba(48,71,255,0.38)] hover:shadow-[0_18px_46px_rgba(48,71,255,0.52)] transition-all duration-300 cursor-pointer"
      >
        <span>Start Your Project</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>

      <button
        type="button"
        onClick={handleWork}
        className="inline-flex items-center justify-center gap-2 h-[52px] px-7 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/35 text-[#F7F7FA] font-display text-[14.5px] sm:text-[15px] font-medium tracking-tight backdrop-blur-md transition-all duration-300 cursor-pointer"
      >
        <span>Explore Our Work</span>
      </button>
    </div>
  );
}
