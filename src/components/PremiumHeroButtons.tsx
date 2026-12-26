import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface HeroCTAProps {
  onStartProject?: () => void;
  onExploreWork?: () => void;
}

export default function PremiumHeroButtons({ onStartProject, onExploreWork }: HeroCTAProps) {
  const { scrollToTarget } = useSmoothScroll();

  const handleStart = () => {
    if (onStartProject) {
      onStartProject();
    } else {
      scrollToTarget('#cta-section');
    }
  };

  const handleExplore = () => {
    if (onExploreWork) {
      onExploreWork();
    } else {
      scrollToTarget('#selected-work');
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
      <button
        type="button"
        onClick={handleStart}
        className="group inline-flex items-center justify-center gap-2 h-13 px-7 rounded-full bg-[#101010] hover:bg-[#244BFF] text-[#FFFFFF] text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
      >
        <span>Start a project</span>
        <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>

      <button
        type="button"
        onClick={handleExplore}
        className="group inline-flex items-center gap-2 py-2 border-b-[1.5px] border-[#101010] hover:border-[#244BFF] text-[#101010] hover:text-[#244BFF] text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm"
      >
        <span>Explore our work</span>
        <ArrowDown className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
      </button>
    </div>
  );
}
