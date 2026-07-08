import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { Target, Zap, TrendingUp, Sparkles } from 'lucide-react';

const CountUp = ({ value, duration = 2000 }: { value: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const suffix = value.replace(/[0-9]/g, '');
  
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * numericValue));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [numericValue, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export default function TrustedBanner() {
  const highlights = [
    { value: "250+", label: "Projects Delivered", icon: <Target className="w-5 h-5 text-[#2563FF]" />, bg: "bg-[#2563FF]/10" },
    { value: "98%", label: "Client Success", icon: <TrendingUp className="w-5 h-5 text-[#A855F7]" />, bg: "bg-[#A855F7]/10" },
    { value: "50M+", label: "Revenue Generated", icon: <Zap className="w-5 h-5 text-[#FF2D8D]" />, bg: "bg-[#FF2D8D]/10" },
  ];

  const brands = [
    { name: "Manila.", icon: null, highlight: "hover:text-[#F59E0B] hover:shadow-[0_0_25px_rgba(245,158,11,0.2)] hover:border-[#F59E0B]/30 hover:bg-[#F59E0B]/5", textClass: "font-black" },
    { name: "Nairobi", icon: <path d="M4 20V4h5.5l5 7V4h5.5v16h-5.5l-5-7v7H4z"/>, highlight: "hover:text-[#10B981] hover:shadow-[0_0_25px_rgba(16,185,129,0.2)] hover:border-[#10B981]/30 hover:bg-[#10B981]/5", textClass: "font-bold" },
    { name: "monaco", icon: <><rect x="2" y="6" width="20" height="12" rx="3" fill="currentColor" /><circle cx="7" cy="12" r="1.5" fill="#050505" className="transition-colors duration-300" /><circle cx="12" cy="12" r="1.5" fill="#050505" className="transition-colors duration-300" /><circle cx="17" cy="12" r="1.5" fill="#050505" className="transition-colors duration-300" /></>, highlight: "hover:text-[#3B82F6] hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] hover:border-[#3B82F6]/30 hover:bg-[#3B82F6]/5 group-hover:[&>circle]:fill-[#3B82F6]", textClass: "font-bold" },
    { name: "Bristol", icon: <path d="M4 3v18h2.5V3H4zm6 0v8h5.5a4 4 0 000-8H10zm0 10v8h6.5a4 4 0 000-8H10z" />, highlight: "hover:text-[#8B5CF6] hover:shadow-[0_0_25px_rgba(139,92,246,0.2)] hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5", textClass: "font-bold" },
    { name: "mumbai", icon: <><path d="M3 19V8h2.5v1.5c1-1.2 2.5-1.8 4-1.8 1.8 0 3.2.7 4 2 1-1.3 2.5-2 4.2-2 3.2 0 4.8 2.2 4.8 5.5V19h-3v-6.5c0-1.8-.8-2.8-2.2-2.8-1.5 0-2.5 1-2.5 2.8V19h-3v-6.5c0-1.8-.8-2.8-2.2-2.8-1.5 0-2.5 1-2.5 2.8V19H3z"/><circle cx="7" cy="4" r="2.5"/></>, highlight: "hover:text-[#EC4899] hover:shadow-[0_0_25px_rgba(236,72,153,0.2)] hover:border-[#EC4899]/30 hover:bg-[#EC4899]/5", textClass: "font-bold" },
    { name: "vision", icon: <><path fillRule="evenodd" clipRule="evenodd" d="M12 2a10 10 0 100 20 10 10 0 000-20zM4.5 12a7.5 7.5 0 1115 0 7.5 7.5 0 01-15 0z" fill="currentColor" /><circle cx="9" cy="12" r="3.5" fill="currentColor" /></>, highlight: "hover:text-[#06B6D4] hover:shadow-[0_0_25px_rgba(6,182,212,0.2)] hover:border-[#06B6D4]/30 hover:bg-[#06B6D4]/5", textClass: "font-bold" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="mt-16 lg:mt-24 w-full"
    >
      <div className="relative rounded-[2.5rem] bg-[#050505] border border-white/[0.08] p-1.5 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] group">
        {/* Animated gradient border effect sweeping across */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#A855F7]/30 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-[1.5s] ease-in-out pointer-events-none" />
        
        <div className="relative rounded-[2.25rem] bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.03] p-8 lg:p-12 flex flex-col xl:flex-row items-center justify-between gap-12 overflow-hidden backdrop-blur-2xl">
          
          {/* Ambient Background Glows */}
          <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#A855F7]/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-96 h-96 bg-[#2563FF]/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Left side: Trusted Brands */}
          <div className="flex flex-col gap-8 w-full xl:w-7/12 relative z-10">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10">
                 <div className="absolute inset-0 rounded-full animate-ping bg-[#A855F7]/20 opacity-75 duration-1000" />
                 <Sparkles className="w-4 h-4 text-[#A855F7]" />
              </div>
              <h3 className="text-[13px] font-bold text-white tracking-[0.2em] uppercase bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">
                Trusted by Visionaries
              </h3>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Premium Logo Pills */}
              {brands.map((brand) => (
                <motion.div
                  key={brand.name}
                  whileHover={{ y: -3, scale: 1.03 }}
                  className={`group/brand flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-zinc-500 cursor-pointer transition-all duration-300 ${brand.highlight}`}
                >
                  {brand.icon && (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      {brand.icon}
                    </svg>
                  )}
                  <span className={`font-sans text-[15px] tracking-tight ${brand.textClass}`}>{brand.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden xl:block w-px h-32 bg-gradient-to-b from-white/0 via-white/10 to-white/0" />
          <div className="block xl:hidden w-full h-px bg-gradient-to-r from-white/0 via-white/10 to-white/0" />

          {/* Right side: Key highlights */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-10 xl:gap-14 w-full xl:w-auto relative z-10 justify-center xl:justify-end">
            {highlights.map((item) => (
              <div key={item.label} className="flex flex-col sm:flex-row items-center sm:items-start gap-4 relative group cursor-default text-center sm:text-left">
                 {/* Icon container */}
                 <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 relative overflow-hidden transition-colors duration-500 ${item.bg}`}>
                    <div className="absolute inset-0 opacity-50 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
                    <div className="relative z-10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ease-out">
                      {item.icon}
                    </div>
                 </div>

                 {/* Text Content */}
                 <div className="flex flex-col pt-1">
                    <span className="font-display font-black text-3xl text-white tracking-tight leading-none drop-shadow-md">
                      <CountUp value={item.value} />
                    </span>
                    <span className="text-[11px] text-zinc-400 font-bold tracking-wider mt-2 uppercase">
                      {item.label}
                    </span>
                 </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </motion.div>
  );
}
