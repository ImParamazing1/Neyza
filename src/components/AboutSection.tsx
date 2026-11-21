import { motion } from 'motion/react';
import { Target, Eye, Zap, Shield, ArrowRight, Globe, BarChart2, ArrowUp } from 'lucide-react';
import neyzaTeamImage from '../assets/images/neyza_team_office_1782669863170.jpg';
import FuturisticTargetIcon from './FuturisticTargetIcon';
import OurVisionGlassCard from './OurVisionGlassCard';
import OurMissionGlassCard from './OurMissionGlassCard';
import OurApproachGlassCard from './OurApproachGlassCard';
import OurValuesGlassCard from './OurValuesGlassCard';
import { MagicCard } from './MagicBento';

export default function AboutSection() {
  const features = [
    {
      title: "Our Mission",
      desc: "To create brands that inspire trust and growth.",
      icon: Target,
      glow: "shadow-[0_0_15px_rgba(0,72,255,0.4)] border-[#0048ff]/30 text-[#0048ff]",
    },
    {
      title: "Our Vision",
      desc: "To become India's most trusted creative growth agency.",
      icon: Eye,
      glow: "shadow-[0_0_15px_rgba(158,61,255,0.4)] border-[#9e3dff]/30 text-[#9e3dff]",
    },
    {
      title: "Our Approach",
      desc: "Strategy first. Design second. Performance always.",
      icon: Zap,
      glow: "shadow-[0_0_15px_rgba(196,121,255,0.4)] border-[#c479ff]/30 text-[#c479ff]",
    },
    {
      title: "Our Values",
      desc: "Creativity, Innovation, Transparency, Partnership.",
      icon: Shield,
      glow: "shadow-[0_0_15px_rgba(0,217,255,0.4)] border-[#00D9FF]/30 text-[#00D9FF]",
    },
  ];

  return (
    <section id="about-section" className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      
      {/* 1. Thin square grid overlay with very low opacity */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* 2. Soft purple and electric blue ambient lighting & lens blooms */}
      <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] bg-[#9e3dff]/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/10 w-[600px] h-[600px] bg-[#0048ff]/6 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00D9FF]/3 rounded-full blur-[180px] pointer-events-none" />

      {/* 3. Subtle floating stars/particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 left-1/4 w-1 h-1 bg-zinc-400/40 dark:bg-white/40 rounded-full animate-pulse" />
        <div className="absolute top-1/3 left-1/12 w-1.5 h-1.5 bg-[#00D9FF]/50 rounded-full blur-[1px] animate-pulse" />
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-zinc-400/30 dark:bg-white/30 rounded-full" />
        <div className="absolute bottom-20 left-1/3 w-1.5 h-1.5 bg-[#c479ff]/40 rounded-full blur-[1px] animate-pulse" />
        <div className="absolute top-1/4 right-1/12 w-2 h-2 bg-zinc-400/20 dark:bg-white/20 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Split Layout: Left Content, Right Image & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          
          {/* ================= LEFT SIDE CONTENT ================= */}
          <div className="lg:col-span-6 flex flex-col text-left">
            
            {/* Top glassmorphism pill badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
                <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff]">✦</span>
                <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                  ABOUT NEYZA
                </span>
              </div>
            </motion.div>

            {/* Large modern headline */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 font-display text-[40px] sm:text-[54px] lg:text-[62px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white text-left"
            >
              We're More Than <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent select-none drop-shadow-[0_0_20px_rgba(158,61,255,0.2)]">
                An Agency.
              </span>
            </motion.h2>

            {/* Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-3 text-zinc-600 dark:text-[#A8A8B3] text-[15px] sm:text-[16px] leading-relaxed max-w-[500px] font-normal"
            >
              NEYZA is a Creative Growth Agency helping ambitious brands grow through strategy, branding, websites, social media, performance marketing, and premium digital experiences.
            </motion.p>

            {/* Premium information card with button inside/next to it */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-white/5 bg-white/85 dark:bg-[#0B0B14]/60 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-none backdrop-blur-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden group/infocard"
            >
              {/* Highlight line overlay on top border */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9e3dff]/40 to-transparent" />

              <div className="flex items-center gap-4">
                {/* Left: Circular glowing icon containing the NEYZA logo */}
                <div className="relative w-14 h-14 rounded-full flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#0048ff]/30 to-[#c479ff]/30 blur-md group-hover/infocard:scale-110 group-data-[active=true]/infocard:scale-110 transition-transform duration-300" />
                  <div className="relative w-12 h-12 rounded-full bg-zinc-950 dark:bg-black border border-zinc-200 dark:border-white/10 flex items-center justify-center overflow-hidden">
                    <img 
                      src="https://lh3.googleusercontent.com/d/1sqYV5xz-wdWNkiiCjMrRAnTV8ldl5ocT" 
                      alt="Neyza Icon" 
                      className="w-8 h-8 object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Info text */}
                <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-[240px]">
                  NEYZA isn't just our name.<br />
                  <span className="text-zinc-950 dark:text-white font-bold">It's our promise to build brands that people remember.</span>
                </p>
              </div>

              {/* Premium rounded CTA button next to it */}
              <a href="#cta-section" className="group relative w-full sm:w-auto justify-center px-6 py-3.5 rounded-full bg-white dark:bg-[#050505] border border-[#9e3dff]/35 text-zinc-950 dark:text-white text-[14px] font-bold flex items-center gap-2 overflow-hidden hover:border-[#c479ff] data-[active=true]:border-[#c479ff] shadow-[0_0_15px_rgba(158,61,255,0.15)] hover:shadow-[0_0_25px_rgba(196,121,255,0.35)] data-[active=true]:shadow-[0_0_25px_rgba(196,121,255,0.35)] transition-all duration-300 shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-[#0048ff]/10 to-[#c479ff]/10 opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-300" />
                <span className="whitespace-nowrap">Let's Build Together</span>
                <ArrowRight className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff] shrink-0 group-hover:translate-x-1 group-data-[active=true]:translate-x-1.5 transition-transform duration-200" />
              </a>
            </motion.div>

          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center relative w-full lg:pl-6">
            
            {/* Background elements behind image */}
            {/* 1. Large semi-transparent abstract circular ring */}
            <div className="absolute -top-12 -right-12 w-[450px] h-[450px] sm:w-[550px] sm:h-[550px] rounded-full border border-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#00D9FF] opacity-15 dark:opacity-8 animate-spin-slow pointer-events-none" 
              style={{
                borderWidth: '1.5px',
                backgroundImage: 'linear-gradient(var(--surface-ring-bg), var(--surface-ring-bg)), linear-gradient(135deg, #0048ff 0%, #9e3dff 50%, #00D9FF 100%)',
                backgroundOrigin: 'border-box',
                backgroundClip: 'content-box, border-box',
                animationDuration: '25s'
              }}
            />
            
            {/* 2. Soft lens bloom */}
            <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-[#00D9FF]/10 rounded-full blur-[80px] pointer-events-none" />

            {/* Large rounded rectangle image container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full max-w-[560px] aspect-[4/3] rounded-[32px] overflow-hidden border border-zinc-200 dark:border-white/10 shadow-[0_25px_60px_rgba(15,23,42,0.16),0_0_30px_rgba(158,61,255,0.06)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_30px_rgba(158,61,255,0.05)] group/imgcontainer"
            >
              {/* Overlay visual gloss */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 z-10" />
              
              <img
                src="https://lh3.googleusercontent.com/d/1ML9jr0p8kRwFHXqXMzYddzdGUJR1KUDi"
                alt="NEYZA Creative Team in Luxury Office"
                className="w-full h-full object-cover transition-transform duration-700 group-hover/imgcontainer:scale-105 group-data-[active=true]/imgcontainer:scale-105"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Floating glass statistics card */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="hidden absolute -bottom-10 left-0 sm:-left-6 md:-left-8 w-[221px] rounded-2xl border border-zinc-200 dark:border-white/12 bg-white/90 dark:bg-white/[0.02] backdrop-blur-2xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(15,23,42,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] z-20 group/statscard"
            >
              {/* Highlight shine */}
              <div className="absolute -inset-px bg-gradient-to-br from-white/30 dark:from-white/8 to-transparent rounded-2xl pointer-events-none" />
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#9e3dff]/15 rounded-full blur-2xl pointer-events-none" />

              <div className="flex flex-col gap-3.5 relative z-10">
                {/* Metric 1 */}
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
                  <div className="flex flex-col">
                    <span className="text-2xl font-display font-extrabold text-zinc-950 dark:text-white tracking-tight leading-none">98%</span>
                    <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5 uppercase tracking-wider">Client Satisfaction</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-zinc-200 dark:bg-white/5 w-full" />

                {/* Metric 2 */}
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#9e3dff] shadow-[0_0_8px_#9e3dff]" />
                  <div className="flex flex-col">
                    <span className="text-2xl font-display font-extrabold text-zinc-950 dark:text-white tracking-tight leading-none">50+</span>
                    <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5 uppercase tracking-wider">Brands Scaled</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-zinc-200 dark:bg-white/5 w-full" />

                {/* Metric 3 */}
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#FF2D8D] shadow-[0_0_8px_#FF2D8D]" />
                  <div className="flex flex-col">
                    <span className="text-2xl font-display font-extrabold text-zinc-950 dark:text-white tracking-tight leading-none">100+</span>
                    <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5 uppercase tracking-wider">Projects Delivered</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

        {/* ================= PREMIUM STATS ROW ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 lg:mt-28 w-full relative z-20 max-w-[1400px] mx-auto"
        >
          {/* subtle ambient glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0048ff]/5 via-[#9e3dff]/5 to-[#c479ff]/5 blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto md:auto-rows-[280px] gap-4 sm:gap-6 relative">
            
            {/* Box 1 (Top Left) - 150+ Projects (Marketplace Synergy) */}
            <div className="md:col-span-2 md:row-span-1 relative group h-full min-h-[320px] md:min-h-0">
              <MagicCard color="#0048ff" className="p-8 sm:p-10 border border-zinc-200/90 dark:border-white/10 bg-white/90 dark:bg-white/[0.02] shadow-[0_12px_35px_rgba(15,23,42,0.06)] dark:shadow-2xl overflow-hidden flex flex-col justify-between">
                <div className="flex flex-col relative z-20 w-full sm:w-[60%]">
                  <span className="text-[11px] sm:text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em] mb-3">Creative Delivery</span>
                  <h3 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-zinc-950 dark:text-white mb-4">
                    150<span className="text-[#0048ff]">+</span> Projects
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
                    Effortlessly manage and launch digital products with detailed profiles, driving unprecedented growth globally.
                  </p>
                </div>
                
                {/* Globe Illustration */}
                <div className="absolute right-[-10%] bottom-[-10%] sm:right-[-5%] sm:bottom-[-20%] opacity-80 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-10 scale-[0.6] sm:scale-[0.8] lg:scale-100 transform origin-bottom-right">
                  <div className="relative w-[350px] h-[350px]">
                    <div className="absolute inset-0 rounded-full border border-zinc-300/60 dark:border-white/10 bg-gradient-to-br from-[#0048ff]/20 to-transparent backdrop-blur-sm"></div>
                    <Globe className="w-full h-full text-[#0048ff]/40 absolute inset-0" strokeWidth={0.5} />
                    <div className="absolute top-[30%] left-[20%] w-3 h-3 bg-[#0048ff] dark:bg-white rounded-full shadow-[0_0_15px_#0048ff] dark:shadow-[0_0_15px_#fff]" />
                    <div className="absolute top-[60%] right-[30%] w-4 h-4 bg-[#00D9FF] rounded-full shadow-[0_0_20px_#00D9FF]" />
                    {/* Pill */}
                    <div className="absolute top-[40%] left-[-10%] px-3 py-1.5 rounded-full border border-zinc-200 dark:border-white/20 bg-white/90 dark:bg-white/5 backdrop-blur-md flex items-center gap-2 shadow-xl">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0048ff]" />
                      <span className="text-[10px] font-semibold text-zinc-950 dark:text-white">Global Reach</span>
                    </div>
                  </div>
                </div>
              </MagicCard>
            </div>

            {/* Box 2 (Top Right) - 50+ Global Brands (Advance Analytics) */}
            <div className="md:col-span-1 md:row-span-1 relative group h-full min-h-[280px] md:min-h-0">
              <MagicCard color="#c479ff" className="p-8 border border-zinc-200/90 dark:border-white/10 bg-white/90 dark:bg-white/[0.02] shadow-[0_12px_35px_rgba(15,23,42,0.06)] dark:shadow-2xl overflow-hidden flex flex-col justify-between">
                <div className="relative z-20 flex justify-end mb-4">
                  {/* Bar Chart Illustration */}
                  <div className="flex items-end gap-2 h-16 bg-zinc-100/90 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3 rounded-2xl backdrop-blur-md shadow-xl">
                    <div className="w-4 h-8 rounded-full bg-zinc-300/70 dark:bg-white/10 border border-zinc-300 dark:border-white/20" />
                    <div className="w-4 h-12 rounded-full bg-gradient-to-t from-[#c479ff]/40 to-[#c479ff] shadow-[0_0_15px_rgba(196,121,255,0.4)]" />
                    <div className="w-4 h-6 rounded-full bg-zinc-300/70 dark:bg-white/10 border border-zinc-300 dark:border-white/20" />
                  </div>
                </div>
                <div className="flex flex-col relative z-20 mt-auto">
                  <h3 className="text-3xl font-display font-bold text-zinc-950 dark:text-white mb-2">50<span className="text-[#9e3dff] dark:text-[#c479ff]">+</span> Brands</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                    Gain insights into brand performance and growth metrics globally.
                  </p>
                </div>
              </MagicCard>
            </div>

            {/* Box 3 (Bottom Left) - 7+ Years (Integrated Management Tools) */}
            <div className="md:col-span-1 md:row-span-1 relative group h-full min-h-[280px] md:min-h-0">
              <MagicCard color="#FF2D8D" className="p-8 border border-zinc-200/90 dark:border-white/10 bg-white/90 dark:bg-white/[0.02] shadow-[0_12px_35px_rgba(15,23,42,0.06)] dark:shadow-2xl overflow-hidden flex flex-col justify-between">
                <div className="relative z-20 mb-4">
                  {/* Arrow Up Illustration */}
                  <div className="w-16 h-16 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-100/90 dark:bg-white/5 backdrop-blur-md shadow-xl flex items-center justify-center">
                    <ArrowUp className="w-8 h-8 text-[#FF2D8D] drop-shadow-[0_0_10px_rgba(255,45,141,0.5)]" strokeWidth={3} />
                  </div>
                </div>
                <div className="flex flex-col relative z-20 mt-auto">
                  <h3 className="text-3xl font-display font-bold text-zinc-950 dark:text-white mb-2">7<span className="text-[#FF2D8D]">+</span> Years</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                    Manage all aspects of digital growth and transformation in one place.
                  </p>
                </div>
              </MagicCard>
            </div>

            {/* Box 4 (Bottom Right) - 98% Success (Quick Property Listings) */}
            <div className="md:col-span-2 md:row-span-1 relative group h-full min-h-[320px] md:min-h-0">
              <MagicCard color="#00D9FF" className="p-8 sm:p-10 border border-zinc-200/90 dark:border-white/10 bg-white/90 dark:bg-white/[0.02] shadow-[0_12px_35px_rgba(15,23,42,0.06)] dark:shadow-2xl overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between relative">
                <div className="flex flex-col relative z-20 w-full sm:w-[50%]">
                  <span className="text-[11px] sm:text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em] mb-3">High Performance</span>
                  <h3 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight text-zinc-950 dark:text-white mb-3">
                    98<span className="text-[#0284c7] dark:text-[#00D9FF]">%</span> Success
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
                    Effortlessly scale campaigns and creative strategies that consistently deliver exceptional ROI.
                  </p>
                </div>
                
                {/* Lightning Bolt Illustration */}
                <div className="absolute right-0 bottom-[-10%] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none z-10 scale-[0.6] sm:scale-[0.8] lg:scale-100 transform origin-bottom-right sm:origin-center">
                  <div className="relative w-48 h-48 flex items-center justify-center">
                    {/* Glowing background blob */}
                    <div className="absolute inset-0 bg-[#00D9FF]/10 rounded-full blur-3xl"></div>
                    {/* Glassmorphic Lightning bolt */}
                    <div className="relative z-10 rotate-[15deg] p-6 rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-100/90 dark:bg-white/5 backdrop-blur-md shadow-2xl">
                      <Zap className="w-20 h-20 text-[#0284c7] dark:text-[#00D9FF] drop-shadow-[0_0_20px_rgba(0,217,255,0.6)] fill-[#00D9FF]/20" strokeWidth={1} />
                    </div>
                    {/* Pill */}
                    <div className="absolute bottom-4 right-[-10%] px-3 py-1.5 rounded-full border border-zinc-200 dark:border-white/20 bg-white/90 dark:bg-white/5 backdrop-blur-md flex items-center gap-2 shadow-xl">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0284c7] dark:bg-white" />
                      <span className="text-[10px] font-semibold text-zinc-950 dark:text-white">High Speed</span>
                    </div>
                  </div>
                </div>
              </MagicCard>
            </div>

          </div>
        </motion.div>

        {/* ================= FOUR FEATURE CARDS WITH SEPARATING DIVIDERS ================= */}
        <div className="hidden mt-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 relative items-stretch">
          
          {/* Subtle horizontal baseline line anchor */}
          <div className="absolute top-0 left-0 right-0 h-px bg-zinc-200 dark:bg-white/5 pointer-events-none hidden lg:block" />

          {features.map((feat, idx) => {
            if (idx === 0) {
              return (
                <div key="Our Mission" className="relative flex flex-col justify-stretch h-full pt-2 lg:pt-4">
                  <OurMissionGlassCard />
                </div>
              );
            }
            if (idx === 1) {
              return (
                <div key="Our Vision" className="relative flex flex-col justify-stretch h-full pt-2 lg:pt-4">
                  {/* Vertical Divider line on Left side of each card (excluding first one on lg screens) */}
                  <div className="absolute left-0 top-8 bottom-0 w-px bg-zinc-200 dark:bg-white/5 pointer-events-none hidden lg:block" />
                  <OurVisionGlassCard />
                </div>
              );
            }
            if (idx === 2) {
              return (
                <div key="Our Approach" className="relative flex flex-col justify-stretch h-full pt-2 lg:pt-4">
                  {/* Vertical Divider line on Left side of each card (excluding first one on lg screens) */}
                  <div className="absolute left-0 top-8 bottom-0 w-px bg-zinc-200 dark:bg-white/5 pointer-events-none hidden lg:block" />
                  <OurApproachGlassCard />
                </div>
              );
            }
            if (idx === 3) {
              return (
                <div key="Our Values" className="relative flex flex-col justify-stretch h-full pt-2 lg:pt-4">
                  {/* Vertical Divider line on Left side of each card (excluding first one on lg screens) */}
                  <div className="absolute left-0 top-8 bottom-0 w-px bg-zinc-200 dark:bg-white/5 pointer-events-none hidden lg:block" />
                  <OurValuesGlassCard />
                </div>
              );
            }
            const IconComponent = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                className="flex flex-col items-start px-4 lg:px-8 pt-8 relative group"
              >
                {/* Vertical Divider line on Left side of each card (excluding first one on lg screens) */}
                {idx > 0 && (
                  <div className="absolute left-0 top-8 bottom-0 w-px bg-zinc-200 dark:bg-white/5 pointer-events-none hidden lg:block" />
                )}

                {/* Icon: glowing neon outline container */}
                {idx === 0 ? (
                  <FuturisticTargetIcon />
                ) : (
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-300 ${feat.glow} group-hover:scale-110 group-data-[active=true]:scale-110`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                )}

                {/* Title */}
                <h3 className="mt-6 text-lg font-bold text-zinc-950 dark:text-white tracking-tight font-display">
                  {feat.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm text-zinc-600 dark:text-[#A8A8B3] leading-relaxed max-w-[240px] font-normal group-hover:text-zinc-900 dark:group-hover:text-zinc-200 group-data-[active=true]:text-zinc-900 dark:group-data-[active=true]:text-zinc-200 transition-colors duration-200">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>



      </div>
    </section>
  );
}
