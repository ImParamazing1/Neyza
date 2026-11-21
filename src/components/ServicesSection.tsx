import React from 'react';
import { motion } from 'motion/react';
import { PenTool, Camera, Target, Monitor, Video, Store, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';
import LineSidebar from './LineSidebar';

export default function ServicesSection() {
  const navigate = useNavigate();

  const services = [
    {
      num: "01",
      slug: "brand-identity",
      title: "Brand Identity",
      desc: "Build memorable brands with premium logo design, visual identity, brand strategy, and complete brand systems.",
      icon: PenTool,
      isFeatured: false,
      color: "#0048ff", // Primary Blue
      glowColor: "rgba(0,72,255, 0.2)",
      borderColor: "hover:border-[#0048ff] data-[active=true]:border-[#0048ff]/30",
      tag: "STRATEGY & DESIGN",
      features: ["Custom Logo Design", "Brand Guidelines", "Visual Identity", "Typography & Color Palette", "Brand Strategy"],
    },
    {
      num: "02",
      slug: "social-media-management",
      title: "Social Media Management",
      desc: "Premium content strategy, content creation, account management, and consistent brand growth across every platform.",
      icon: Camera,
      isFeatured: true,
      color: "#9e3dff", // Purple
      glowColor: "rgba(158,61,255, 0.3)",
      borderColor: "border-transparent",
      tag: "ORGANIC GROWTH",
      features: ["Content Strategy", "Creative Post Design", "Community Management", "Reels & Video Content", "Analytics & Reporting"],
    },
    {
      num: "03",
      slug: "performance-marketing",
      title: "Performance Marketing",
      desc: "ROI-driven Meta Ads and Google Ads campaigns that generate qualified leads, sales, and measurable business growth.",
      icon: Target,
      isFeatured: false,
      color: "#c479ff", // Purple
      glowColor: "rgba(196,121,255, 0.2)",
      borderColor: "hover:border-[#c479ff] data-[active=true]:border-[#c479ff]/30",
      tag: "PAID MARKETING",
      features: ["Meta (Facebook/IG) Ads", "Google Search Ads", "Retargeting Campaigns", "A/B Testing", "Conversion Tracking"],
    },
    {
      num: "04",
      slug: "website-development",
      title: "Website Design & Development",
      desc: "Modern websites designed to convert visitors into customers with premium UI, fast performance, and responsive experiences.",
      icon: Monitor,
      isFeatured: false,
      color: "#00D9FF", // Cyan
      glowColor: "rgba(0,217,255, 0.2)",
      borderColor: "hover:border-[#00D9FF] data-[active=true]:border-[#00D9FF]/30",
      tag: "FULLSTACK WEB",
      features: ["Responsive Web Design", "UI/UX Prototyping", "E-commerce Solutions", "Performance Optimization", "SEO-Ready Architecture"],
    },
    {
      num: "05",
      slug: "video-graphics",
      title: "Creative Content",
      desc: "High-quality graphics, reels, videos, ad creatives, motion graphics, and storytelling that elevates your brand.",
      icon: Video,
      isFeatured: false,
      color: "#FF2D8D", // Pink
      glowColor: "rgba(255,45,141, 0.2)",
      borderColor: "hover:border-[#FF2D8D] data-[active=true]:border-[#FF2D8D]/30",
      tag: "VIDEO & GRAPHICS",
      features: ["Short-form Video Editing", "Motion Graphics", "Custom Ad Creatives", "Infographics", "Social Media Banners"],
    },
    {
      num: "06",
      slug: "google-business-profile",
      title: "Google Business Profile",
      desc: "Optimize your Google presence with complete GBP setup, local SEO, review management, and profile optimization.",
      icon: Store,
      isFeatured: false,
      color: "#3B82F6", // Light Blue
      glowColor: "rgba(59,130,246, 0.2)",
      borderColor: "hover:border-[#3B82F6] data-[active=true]:border-[#3B82F6]/30",
      tag: "LOCAL SEARCH SEO",
      features: ["Profile Setup & Verification", "Local SEO Optimization", "Review Management", "Post Updates", "Performance Insights"],
    },
  ];

  return (
    <section id="services-section" className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      
      {/* 1. Thin low-opacity square grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* 2. Soft blue and purple ambient lighting */}
      <div className="absolute top-1/3 right-1/10 w-[550px] h-[550px] bg-[#0048ff]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-[600px] h-[600px] bg-[#c479ff]/6 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00D9FF]/3 rounded-full blur-[180px] pointer-events-none" />

      {/* 3. Subtle floating particles & stars */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 right-1/4 w-1 h-1 bg-zinc-400/40 dark:bg-white/40 rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/12 w-1.5 h-1.5 bg-[#00D9FF]/30 rounded-full blur-[1px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/12 w-1 h-1 bg-zinc-400/30 dark:bg-white/30 rounded-full" />
        <div className="absolute bottom-12 left-1/4 w-1.5 h-1.5 bg-[#c479ff]/30 rounded-full blur-[1px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= TOP BADGE & HEADINGS ================= */}
        <div className="flex flex-col items-center text-center">
          
          {/* Glowing pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff] animate-pulse">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                OUR SERVICES
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-8 font-display text-[44px] sm:text-[60px] lg:text-[68px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white"
          >
            Create Brands.<br />
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent select-none drop-shadow-[0_0_20px_rgba(158,61,255,0.25)]">
              Drive Growth.
            </span>
          </motion.h2>

          {/* Centered Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-zinc-600 dark:text-[#A7A7B5] text-[15px] sm:text-[17px] leading-relaxed max-w-[700px] font-normal"
          >
            Everything your brand needs to build trust, attract customers, and scale consistently—all under one creative partner.
          </motion.p>
        </div>

        {/* ================= SERVICES GRID ================= */}
        <MobileHorizontalScroller className="mt-12 md:mt-20 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:gap-8">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                onClick={() => {
                  navigate(`/services/${svc.slug}`);
                  window.scrollTo(0, 0);
                }}
                className="group relative h-[380px] w-full [perspective:1500px] cursor-pointer"
                style={{ '--hover-color': svc.color } as React.CSSProperties}
              >
                
                <div 
                  className={`w-full h-full relative rounded-[28px] flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 backdrop-blur-2xl ${
                    svc.isFeatured
                      ? 'bg-white/95 dark:bg-[#0C0C12]/45 shadow-[0_16px_40px_rgba(15,23,42,0.06)] dark:shadow-none'
                      : 'bg-white/85 dark:bg-[#08080C]/35 shadow-[0_12px_30px_rgba(15,23,42,0.04)] dark:shadow-none'
                  }`}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
                  }}
                >
                  {/* Outer Hover Shadow */}
                  <div 
                    className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10"
                    style={{ boxShadow: `0 30px 100px -30px ${svc.color}50` }}
                  />

                  {/* 1px Inner Gradient Border via Mask-Image Trick */}
                  <div 
                    className="absolute inset-0 rounded-[28px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-[1px]"
                    style={{
                      background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${svc.color}ff, transparent 40%)`,
                      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      maskComposite: 'exclude'
                    }}
                  />
                  
                  {/* Subtle Static Border */}
                  <div className="absolute inset-0 rounded-[28px] pointer-events-none border border-zinc-200/90 dark:border-white/[0.06] transition-colors duration-500 group-hover:border-transparent" />

                  {/* Inner Content Wrapper */}
                  <div className="absolute inset-0 rounded-[28px] overflow-hidden pointer-events-none">
                    {/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
                    
                    {/* Subtle noise overlay */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
                    
                    {/* Premium Ambient Background Glow (Always present but intensifies slightly on hover) */}
                    <div 
                      className="absolute -bottom-20 -right-20 w-80 h-80 opacity-15 dark:opacity-30 group-hover:opacity-25 dark:group-hover:opacity-[0.45] transition-opacity duration-700 blur-[100px] rounded-full"
                      style={{ backgroundColor: svc.color }}
                    />
                    
                    {/* Inner Hover Radial Glow */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 dark:mix-blend-screen"
                      style={{ 
                        background: `radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), ${svc.color}20, transparent 45%)`
                      }}
                    />
                  </div>

                  {/* Top Header Row */}
                  <div className="flex justify-between items-start relative z-10 mb-auto">
                    <div className="flex items-center gap-4">
                      {/* Icon Container */}
                      <div className="w-12 h-12 rounded-[14px] flex items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:scale-105 bg-zinc-100 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/[0.04]">
                        <Icon className="w-5 h-5 relative z-10 text-zinc-600 group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-white transition-colors duration-500" />
                      </div>
                      
                      <div className="flex flex-col">
                        <span className={`text-[9px] font-mono font-extrabold tracking-[0.2em] uppercase ${svc.isFeatured ? 'text-[#9e3dff] dark:text-white/60' : 'text-zinc-500 dark:text-zinc-600'}`}>
                          {svc.isFeatured ? 'POPULAR' : 'SERVICE'}
                        </span>
                        <span className="text-[11px] font-bold tracking-[0.05em] text-zinc-700 dark:text-zinc-300 uppercase mt-0.5">
                          {svc.tag}
                        </span>
                      </div>
                    </div>
                    
                    {/* Animated Arrow Button */}
                    <div className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/5 bg-zinc-100/80 dark:bg-white/[0.01] flex items-center justify-center text-zinc-600 dark:text-zinc-500 transition-all duration-500 group-hover:bg-zinc-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black group-hover:rotate-45 group-hover:shadow-[0_0_20px_rgba(15,23,42,0.15)] dark:group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                    </div>
                  </div>
                  
                  {/* Content (Title & Desc) */}
                  <div className="relative z-10 mt-auto transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:blur-md group-hover:-translate-y-4">
                    <div className="text-[10px] font-mono font-bold tracking-[0.15em] mb-4 text-zinc-400 dark:text-white/30 transition-colors duration-500">
                      {svc.num} <span className="mx-2 opacity-40">·</span> SERVICE
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] font-bold font-display tracking-tight text-zinc-950 dark:text-white leading-[1.1] mb-3 transition-colors duration-500">
                      {svc.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-[#888896] text-[14px] leading-[1.6] font-normal line-clamp-2 transition-colors duration-500">
                      {svc.desc}
                    </p>
                  </div>
                  
                  {/* Hidden Features List that reveals on hover */}
                  <div className="absolute top-[100px] left-8 right-8 sm:left-10 sm:right-10 bottom-8 sm:bottom-10 z-10 opacity-0 translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto flex flex-col justify-end">
                    <div className="text-[14px] font-bold font-display tracking-widest mb-4 text-zinc-900 dark:text-white/90 uppercase">
                      What's Included
                    </div>
                    <div className="pointer-events-auto">
                      <LineSidebar 
                        items={svc.features}
                        accentColor={svc.color}
                        showIndex={false}
                        markerLength={20}
                        markerGap={12}
                        maxShift={8}
                        itemGap={12}
                        fontSize={0.875}
                        className="!m-0"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </MobileHorizontalScroller>

        {/* ================= BOTTOM CTA ================= */}
        <div className="mt-24 sm:mt-28 flex flex-col items-center justify-center text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <span className="text-sm font-semibold text-[#9e3dff] dark:text-[#c479ff] tracking-wider uppercase">
              Need a custom solution?
            </span>
            <span className="mt-3 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium max-w-md">
              Every successful brand starts with the right strategy.
            </span>

            {/* Premium rounded gradient button */}
            <a href="#cta-section" className="group mt-8 relative px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#0048ff] to-[#c479ff] text-white text-[13px] sm:text-[15px] font-bold flex justify-center items-center gap-2 sm:gap-2.5 overflow-hidden shadow-[0_10px_30px_rgba(158,61,255,0.3)] hover:shadow-[0_15px_40px_rgba(196,121,255,0.5)] data-[active=true]:shadow-[0_15px_40px_rgba(196,121,255,0.5)] hover:scale-[1.03] data-[active=true]:scale-[1.03] transition-all duration-300 w-fit whitespace-nowrap mx-auto">
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-300" />
              <span>Let's Build Your Brand</span>
              <ArrowUpRight className="w-4.5 h-4.5 group-hover:translate-x-1 group-data-[active=true]:translate-x-1 group-hover:-translate-y-1 group-data-[active=true]:-translate-y-1 transition-transform duration-200" />
            </a>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
