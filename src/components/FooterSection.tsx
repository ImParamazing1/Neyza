import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Globe, Camera, Users, MessageCircle, ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SocialDock } from './SocialDock';
import LineSidebar from './LineSidebar';

export default function FooterSection() {
  const navigate = useNavigate();
  const location = useLocation();

  const navigateToSection = (href: string) => {
    if (!href || href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (href.startsWith('#')) {
      if (location.pathname !== '/') {
        navigate(`/${href}`);
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };
  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#about-section" },
    { name: "Services", href: "#services-section" },
    { name: "Portfolio", href: "#projects-section" },
    { name: "Blog", href: "#blog-section" },
    { name: "Careers", href: "#" },
    { name: "Contact Us", href: "#cta-section" }
  ];

  const services = [
    { name: "Graphic Design" },
    { name: "Brand Identity" },
    { name: "Social Media Management" },
    { name: "Meta Ads" },
    { name: "Performance Marketing" },
    { name: "Website Design" },
    { name: "Brand Strategy" },
    { name: "Creative Consulting" }
  ];

  return (
    <footer id="footer-section" className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white pt-24 pb-12 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      
      {/* ================= BACKGROUND EFFECTS ================= */}
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none z-0" />

      {/* Ambient background glows */}
      <div className="absolute -bottom-20 left-1/3 w-[600px] h-[300px] bg-[#c479ff]/8 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#0048ff]/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Abstract 3D curved wave lines on the right side */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 pointer-events-none select-none z-0 overflow-hidden hidden md:block">
        <svg className="w-full h-full text-[#c479ff]/30" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 100 C 300 260, 500 50, 750 350" stroke="url(#wave-gradient)" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M150 150 C 350 310, 480 120, 780 400" stroke="url(#wave-gradient)" strokeWidth="1.5" />
          <path d="M200 200 C 400 360, 510 180, 800 450" stroke="url(#wave-gradient-blue)" strokeWidth="1" />
          <path d="M50 80 C 250 200, 420 90, 700 280" stroke="url(#wave-gradient)" strokeWidth="1" opacity="0.5" />
          <path d="M120 250 C 320 400, 520 220, 810 500" stroke="url(#wave-gradient-blue)" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M180 300 C 380 450, 550 280, 850 550" stroke="url(#wave-gradient)" strokeWidth="1" />
          
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c479ff" stopOpacity="0" />
              <stop offset="50%" stopColor="#8A2EFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#B64DFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-gradient-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0048ff" stopOpacity="0" />
              <stop offset="60%" stopColor="#2962FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#c479ff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= FOUR-COLUMN CONTENT GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          
          {/* COLUMN 1: Original Logo & Description (Span 4) */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            {/* Brand Logo Wrapper */}
            <div className="flex items-center gap-4 group/logo cursor-pointer select-none mb-6">
              <div className="flex flex-col">
                <span className="text-[26px] font-semibold tracking-tight text-zinc-950 dark:text-white leading-none" style={{ fontFamily: '"SF Pro Display", "SF Pro", Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                  neyza<span className="text-[#0048ff]">.</span>
                </span>
                <span className="text-[10px] font-bold text-[#9e3dff] dark:text-[#c479ff] tracking-[0.15em] uppercase mt-1">
                  Creative Growth Agency
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-zinc-600 dark:text-[#A7A7A7] text-sm leading-relaxed max-w-[340px] font-normal mb-8">
              We build premium brands, powerful digital experiences and performance-driven marketing systems that help businesses grow.
            </p>

            {/* Social Icons List */}
            <SocialDock />
          </div>

          {/* COLUMN 2: Quick Links (Span 2) */}
          <div className="lg:col-span-2 flex flex-col items-start text-left lg:pl-4 mt-6 lg:mt-0">
            <h4 className="text-sm font-extrabold font-display tracking-widest text-zinc-950 dark:text-white uppercase mb-6 relative">
              Quick Links
              <span className="absolute -bottom-1.5 left-0 w-8 h-[2px] bg-[#c479ff]" />
            </h4>
            <div className="-ml-6">
              <LineSidebar
                items={quickLinks.map(l => l.name)}
                accentColor="#c479ff"
                showIndex={false}
                markerLength={35}
                maxShift={25}
                itemGap={18}
                proximityRadius={140}
                onItemClick={(i) => {
                  navigateToSection(quickLinks[i].href);
                }}
              />
            </div>
          </div>

          {/* COLUMN 3: Our Services (Span 3) */}
          <div className="lg:col-span-3 flex flex-col items-start text-left lg:pl-4 mt-6 lg:mt-0">
            <h4 className="text-sm font-extrabold font-display tracking-widest text-zinc-950 dark:text-white uppercase mb-6 relative">
              Our Services
              <span className="absolute -bottom-1.5 left-0 w-8 h-[2px] bg-[#0048ff]" />
            </h4>
            <div className="-ml-6">
              <LineSidebar
                items={services.map(s => s.name)}
                accentColor="#0048ff"
                showIndex={false}
                markerLength={35}
                maxShift={25}
                itemGap={18}
                proximityRadius={140}
                onItemClick={() => {
                  navigateToSection('#services-section');
                }}
              />
            </div>
          </div>

          {/* COLUMN 4: Contact Us Cards (Span 3) */}
          <div className="lg:col-span-3 flex flex-col items-start text-left">
            <h4 className="text-sm font-extrabold font-display tracking-widest text-zinc-950 dark:text-white uppercase mb-6 relative">
              Contact Us
              <span className="absolute -bottom-1.5 left-0 w-8 h-[2px] bg-[#c479ff]" />
            </h4>
            
            <div className="space-y-5 w-full">
              {/* Email item */}
              <div className="group/card flex items-center gap-4 p-3.5 rounded-2xl bg-white/85 dark:bg-[#0B0B14]/40 border border-zinc-200 dark:border-white/5 hover:border-[#c479ff] data-[active=true]:border-[#c479ff]/30 hover:bg-white dark:hover:bg-[#0B0B14] data-[active=true]:bg-[#0B0B14]/80 hover:shadow-[0_8px_20px_rgba(196,121,255,0.12)] data-[active=true]:shadow-[0_8px_20px_rgba(196,121,255,0.1)] hover:-translate-y-1 data-[active=true]:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[#9e3dff] dark:text-[#c479ff] group-hover/card:bg-[#c479ff] group-data-[active=true]/card:bg-[#c479ff] group-hover/card:text-white group-data-[active=true]/card:text-white shadow-[0_0_10px_rgba(196,121,255,0.2)] transition-all duration-300 shrink-0">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-bold text-[#9e3dff] dark:text-[#c479ff] uppercase tracking-wider">Email</span>
                  <a href="mailto:contact@neyza.xyz" className="text-sm font-semibold text-zinc-950 dark:text-white truncate hover:underline data-[active=true]:underline">
                    contact@neyza.xyz
                  </a>
                </div>
              </div>

              {/* Phone item */}
              <div className="group/card flex items-center gap-4 p-3.5 rounded-2xl bg-white/85 dark:bg-[#0B0B14]/40 border border-zinc-200 dark:border-white/5 hover:border-[#0048ff] data-[active=true]:border-[#0048ff]/30 hover:bg-white dark:hover:bg-[#0B0B14] data-[active=true]:bg-[#0B0B14]/80 hover:shadow-[0_8px_20px_rgba(0,72,255,0.12)] data-[active=true]:shadow-[0_8px_20px_rgba(0,72,255,0.1)] hover:-translate-y-1 data-[active=true]:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[#0048ff] group-hover/card:bg-[#0048ff] group-data-[active=true]/card:bg-[#0048ff] group-hover/card:text-white group-data-[active=true]/card:text-white shadow-[0_0_10px_rgba(0,72,255,0.2)] transition-all duration-300 shrink-0">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#0048ff] uppercase tracking-wider">Phone</span>
                  <span className="text-sm font-semibold text-zinc-950 dark:text-white">
                    +91 78579 90713
                  </span>
                </div>
              </div>

              {/* Address item */}
              <div className="group/card flex items-start gap-4 p-3.5 rounded-2xl bg-white/85 dark:bg-[#0B0B14]/40 border border-zinc-200 dark:border-white/5 hover:border-[#c479ff] data-[active=true]:border-[#c479ff]/30 hover:bg-white dark:hover:bg-[#0B0B14] data-[active=true]:bg-[#0B0B14]/80 hover:shadow-[0_8px_20px_rgba(196,121,255,0.12)] data-[active=true]:shadow-[0_8px_20px_rgba(196,121,255,0.1)] hover:-translate-y-1 data-[active=true]:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[#9e3dff] dark:text-[#c479ff] group-hover/card:bg-[#c479ff] group-data-[active=true]/card:bg-[#c479ff] group-hover/card:text-white group-data-[active=true]/card:text-white shadow-[0_0_10px_rgba(196,121,255,0.2)] transition-all duration-300 shrink-0 mt-0.5">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#9e3dff] dark:text-[#c479ff] uppercase tracking-wider">Location</span>
                  <p className="text-xs leading-relaxed font-semibold text-zinc-950 dark:text-white mt-1">
                    Hazaribagh, Jharkhand, India
                  </p>
                  <p className="text-[10px] text-zinc-600 dark:text-[#A7A7A7] mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#9e3dff] dark:text-[#c479ff]" /> Mon–Sat: 10AM–7PM
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ================= FLOATING GLASS PANEL BOTTOM BAR ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-8 w-full rounded-[18px] border border-zinc-200 dark:border-white/8 bg-white/85 dark:bg-[#0B0B14]/75 backdrop-blur-xl py-6 px-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden z-20 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-none"
        >
          {/* Internal slow horizontal sweep shimmer highlight */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-900/[0.02] dark:via-white/[0.02] to-transparent -translate-x-full animate-[shimmer_8s_infinite] pointer-events-none" />

          {/* Left copyright info */}
          <span className="text-xs text-zinc-600 dark:text-[#A7A7A7] font-normal text-center md:text-left">
            © 2026 <span className="font-extrabold text-zinc-950 dark:text-white">neyza.</span> Creative Growth Agency. All Rights Reserved.
          </span>

          {/* Centered/Right privacy navigations */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms & Conditions", href: "#" },
              { label: "Cookie Policy", href: "#" },
              { label: "Refund Policy", href: "#" },
              { label: "Careers", href: "#" },
              { label: "Sitemap", href: "#" }
            ].map((nav) => (
              <Link
                key={nav.label}
                to={nav.href} 
                className="text-xs text-zinc-600 hover:text-zinc-950 dark:text-[#A7A7A7] dark:hover:text-white data-[active=true]:text-zinc-950 dark:data-[active=true]:text-white transition-colors duration-300 relative py-0.5 group/nav"
              >
                {nav.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#c479ff] group-hover/nav:w-full group-data-[active=true]/nav:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>
        </motion.div>

        {/* ================= GIGANTIC BACKDROP TYPOGRAPHY ================= */}
        {/* Generates a stunning cinematic footer ending with horizontal lines crossing */}
        <div className="relative w-full h-[250px] sm:h-[350px] lg:h-[450px] mt-12 flex items-center justify-center select-none pointer-events-none z-10 overflow-hidden">
          
          {/* Horizontal glowing violet scan lines */}
          <div className="absolute inset-x-0 top-[35%] h-[1px] bg-gradient-to-r from-transparent via-[#c479ff]/45 to-transparent shadow-[0_0_15px_rgba(196,121,255,0.5)] z-20" />
          <div className="absolute inset-x-0 top-[55%] h-[1px] bg-gradient-to-r from-transparent via-[#0048ff]/30 to-transparent shadow-[0_0_12px_rgba(0,72,255,0.4)] z-20" />
          <div className="absolute inset-x-0 top-[75%] h-[1px] bg-gradient-to-r from-transparent via-[#c479ff]/25 to-transparent shadow-[0_0_10px_rgba(196,121,255,0.3)] z-20" />

          {/* Giant typography */}
          <span 
            className="text-[130px] sm:text-[220px] lg:text-[320px] font-black tracking-tight text-center leading-none text-transparent bg-clip-text bg-gradient-to-b from-zinc-200/40 via-zinc-400/60 to-zinc-950/90 dark:from-[#1a1c29]/10 dark:via-[#272a42]/35 dark:to-white/95 filter drop-shadow-[0_0_60px_rgba(196,121,255,0.35)] dark:drop-shadow-[0_0_60px_rgba(196,121,255,0.8)] animate-pulse pb-8"
            style={{
              fontFamily: '"SF Pro Display", "SF Pro", Inter, -apple-system, BlinkMacSystemFont, sans-serif',
              animationDuration: '6s',
              letterSpacing: '-0.04em'
            }}
          >
            neyza<span className="text-[#0048ff]">.</span>
          </span>

          {/* Intense neon bottom floor light that glows upwards */}
          <div className="absolute bottom-0 left-1/4 right-1/4 h-[12px] bg-gradient-to-r from-transparent via-[#c479ff]/75 dark:via-[#c479ff]/85 to-transparent blur-[8px] z-20" />
          <div className="absolute bottom-1 left-1/3 right-1/3 h-[2px] bg-[#9e3dff]/60 dark:bg-white/70 shadow-[0_0_20px_#c479ff] z-30" />
        </div>

      </div>

    </footer>
  );
}
