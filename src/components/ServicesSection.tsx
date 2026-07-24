import React from 'react';
import { motion } from 'motion/react';
import { PenTool, Camera, Target, Monitor, Video, Store, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';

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
    <section id="services-section" className="relative w-full bg-[#050505] text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-white/5">
      
      {/* 1. Thin low-opacity square grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* 2. Soft blue and purple ambient lighting */}
      <div className="absolute top-1/3 right-1/10 w-[550px] h-[550px] bg-[#0048ff]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-[600px] h-[600px] bg-[#c479ff]/6 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00D9FF]/3 rounded-full blur-[180px] pointer-events-none" />

      {/* 3. Subtle floating particles & stars */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/12 w-1.5 h-1.5 bg-[#00D9FF]/30 rounded-full blur-[1px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/12 w-1 h-1 bg-white/30 rounded-full" />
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              <span className="text-xs font-semibold tracking-wider text-[#c479ff] animate-pulse">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-300 uppercase">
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
            className="mt-8 font-display text-[44px] sm:text-[60px] lg:text-[68px] font-extrabold tracking-tight leading-[1.1] text-white"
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
            className="mt-6 text-[#A7A7B5] text-[15px] sm:text-[17px] leading-relaxed max-w-[700px] font-normal"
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
                  className="w-full h-full relative rounded-[32px] flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_20px_80px_-20px_rgba(var(--hover-color-rgb),0.3)]"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
                  }}
                >
                  {/* Mouse-following Gradient Border Layer */}
                  <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                    {/* Glow effect tracking mouse */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ 
                        background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${svc.color}, transparent 40%)`
                      }}
                    />
                    {/* Subtle static border */}
                    <div className="absolute inset-0 rounded-[32px] border" style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                  </div>
                  
                  {/* Inner Card Background (acts as a mask to create the border glow) */}
                  <div 
                    className="absolute inset-[1.5px] rounded-[30.5px] pointer-events-none transition-colors duration-700" 
                    style={{ backgroundColor: svc.isFeatured ? '#090915' : '#07070F' }} 
                  />

                  {/* Inner Content Wrapper */}
                  <div className="absolute inset-[1.5px] rounded-[30.5px] overflow-hidden pointer-events-none">
                    {/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
                    
                    {/* Static Bottom-Right Glow (visible before hover) */}
                    <div 
                      className="absolute -bottom-20 -right-20 w-64 h-64 opacity-20 group-hover:opacity-0 transition-opacity duration-500 blur-3xl rounded-full"
                      style={{ backgroundColor: svc.color }}
                    />
                    
                    {/* Mouse-following Radial Gradient Hover Glow inside the card */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen"
                      style={{ background: `radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), ${svc.color}15, transparent 40%)` }} 
                    />
                    
                    {/* Premium Matte Edge Glow on hover */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen"
                      style={{ 
                        boxShadow: `inset 0 0 40px -10px ${svc.color}60, inset 0 0 10px -2px ${svc.color}80`,
                      }}
                    />
                  </div>

                  {/* Top Header Row */}
                  <div className="flex justify-between items-start relative z-10 mb-auto">
                    <div className="flex items-center gap-4">
                      {/* Icon Container with subtle scale on hover */}
                      <div className="w-14 h-14 rounded-[18px] flex items-center justify-center relative overflow-hidden transition-transform duration-500 group-hover:scale-105 bg-white/[0.02] border border-white/[0.05]">
                        <Icon className="w-6 h-6 relative z-10 text-zinc-400 group-hover:text-white transition-colors duration-500" />
                      </div>
                      
                      <div className="flex flex-col">
                        <span className={`text-[9px] font-mono font-extrabold tracking-widest ${svc.isFeatured ? 'text-white/60' : 'text-zinc-500'}`}>
                          {svc.isFeatured ? 'POPULAR' : 'SERVICE'}
                        </span>
                        <span className="text-[11px] font-bold tracking-wide text-zinc-300">
                          {svc.tag}
                        </span>
                      </div>
                    </div>
                    
                    {/* Animated Arrow Button */}
                    <div className="w-11 h-11 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-zinc-400 transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:rotate-45 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                      <ArrowUpRight className="w-4.5 h-4.5 transition-transform duration-500 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                    </div>
                  </div>

                  
                  {/* Content (Title & Desc) */}
                  <div className="relative z-10 mt-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:blur-md group-hover:-translate-y-4">
                    <div className="text-[11px] font-mono font-bold tracking-widest mb-3 text-white/30 transition-colors duration-500">
                      {svc.num} // SERVICE
                    </div>
                    <h3 className="text-[26px] sm:text-[28px] font-black font-display tracking-tight text-white leading-tight mb-3 transition-colors duration-500">
                      {svc.title}
                    </h3>
                    <p className="text-[#A7A7B5] text-[14px] leading-relaxed font-normal line-clamp-2 transition-colors duration-500">
                      {svc.desc}
                    </p>
                  </div>

                  {/* Hidden Features List that reveals on hover */}
                  <div className="absolute top-[100px] left-8 right-8 sm:left-10 sm:right-10 bottom-8 sm:bottom-10 z-10 opacity-0 translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto flex flex-col justify-end">
                    <div className="text-[14px] font-bold font-display tracking-widest mb-4 text-white/90 uppercase">
                      What's Included
                    </div>
                    <ul className="space-y-3">
                      {svc.features?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-200 text-[14px] leading-snug">
                          <span className="opacity-100 text-[12px] mt-0.5 shadow-sm" style={{ color: svc.color, textShadow: `0 0 10px ${svc.color}` }}>✦</span>
                          <span className="">{feature}</span>
                        </li>
                      ))}
                    </ul>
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
            <span className="text-sm font-semibold text-[#c479ff] tracking-wider uppercase">
              Need a custom solution?
            </span>
            <span className="mt-3 text-base sm:text-lg text-zinc-400 font-medium max-w-md">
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
