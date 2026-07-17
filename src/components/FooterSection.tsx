import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Linkedin, Instagram, Facebook, MessageCircle, ArrowUpRight } from 'lucide-react';

export default function FooterSection() {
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
    <footer id="footer-section" className="relative w-full bg-[#050505] text-white pt-24 pb-12 overflow-hidden z-20 border-t border-white/5">
      
      {/* ================= BACKGROUND EFFECTS ================= */}
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none z-0" />

      {/* Ambient background glows */}
      <div className="absolute -bottom-20 left-1/3 w-[600px] h-[300px] bg-[#A855F7]/8 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#2563FF]/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Abstract 3D curved wave lines on the right side */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 pointer-events-none select-none z-0 overflow-hidden hidden md:block">
        <svg className="w-full h-full text-[#A855F7]/30" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 100 C 300 260, 500 50, 750 350" stroke="url(#wave-gradient)" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M150 150 C 350 310, 480 120, 780 400" stroke="url(#wave-gradient)" strokeWidth="1.5" />
          <path d="M200 200 C 400 360, 510 180, 800 450" stroke="url(#wave-gradient-blue)" strokeWidth="1" />
          <path d="M50 80 C 250 200, 420 90, 700 280" stroke="url(#wave-gradient)" strokeWidth="1" opacity="0.5" />
          <path d="M120 250 C 320 400, 520 220, 810 500" stroke="url(#wave-gradient-blue)" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M180 300 C 380 450, 550 280, 850 550" stroke="url(#wave-gradient)" strokeWidth="1" />
          
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0" />
              <stop offset="50%" stopColor="#8A2EFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#B64DFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-gradient-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563FF" stopOpacity="0" />
              <stop offset="60%" stopColor="#2962FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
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
              <img
                src="https://lh3.googleusercontent.com/d/1sqYV5xz-wdWNkiiCjMrRAnTV8ldl5ocT"
                alt="NEYZA Logo Glyph"
                className="w-18 h-18 object-contain pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold font-display tracking-widest text-white leading-none">
                  NEYZA
                </span>
                <span className="text-[10px] font-bold text-[#A855F7] tracking-[0.15em] uppercase mt-1">
                  Creative Growth Agency
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-[#A7A7A7] text-sm leading-relaxed max-w-[340px] font-normal mb-8">
              We build premium brands, powerful digital experiences and performance-driven marketing systems that help businesses grow.
            </p>

            {/* Social Icons List */}
            <div className="flex items-center gap-3.5">
              {/* Instagram */}
              <a
                href="#" aria-label="Visit our Instagram page"
                className="w-10 h-10 rounded-full border border-white/8 bg-white/[0.02] backdrop-blur-sm flex items-center justify-center text-[#A7A7A7] hover:text-white data-[active=true]:text-white hover:border-[#A855F7] data-[active=true]:border-[#A855F7]/50 hover:bg-[#A855F7] data-[active=true]:bg-[#A855F7]/10 hover:shadow-[0_0_12px_rgba data-[active=true]:shadow-[0_0_12px_rgba(168,85,247,0.4)] transition-all duration-300"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>

              {/* LinkedIn */}
              <a
                href="#" aria-label="Visit our LinkedIn page"
                className="w-10 h-10 rounded-full border border-white/8 bg-white/[0.02] backdrop-blur-sm flex items-center justify-center text-[#A7A7A7] hover:text-white data-[active=true]:text-white hover:border-[#2563FF] data-[active=true]:border-[#2563FF]/50 hover:bg-[#2563FF] data-[active=true]:bg-[#2563FF]/10 hover:shadow-[0_0_12px_rgba data-[active=true]:shadow-[0_0_12px_rgba(37,99,255,0.4)] transition-all duration-300"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>

              {/* Facebook */}
              <a
                href="#" aria-label="Visit our Facebook page"
                className="w-10 h-10 rounded-full border border-white/8 bg-white/[0.02] backdrop-blur-sm flex items-center justify-center text-[#A7A7A7] hover:text-white data-[active=true]:text-white hover:border-[#1877F2] data-[active=true]:border-[#1877F2]/50 hover:bg-[#1877F2] data-[active=true]:bg-[#1877F2]/10 hover:shadow-[0_0_12px_rgba data-[active=true]:shadow-[0_0_12px_rgba(24,119,242,0.4)] transition-all duration-300"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>

              {/* X.com */}
              <a
                href="#" aria-label="Visit our X page"
                className="w-10 h-10 rounded-full border border-white/8 bg-white/[0.02] backdrop-blur-sm flex items-center justify-center text-[#A7A7A7] hover:text-white data-[active=true]:text-white hover:border-white/50 data-[active=true]:border-white/50 hover:bg-white/10 data-[active=true]:bg-white/10 hover:shadow-[0_0_12px_rgba data-[active=true]:shadow-[0_0_12px_rgba(255,255,255,0.4)] transition-all duration-300"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="#" aria-label="Chat with us on WhatsApp"
                className="w-10 h-10 rounded-full border border-white/8 bg-white/[0.02] backdrop-blur-sm flex items-center justify-center text-[#A7A7A7] hover:text-white data-[active=true]:text-white hover:border-[#25D366] data-[active=true]:border-[#25D366]/50 hover:bg-[#25D366] data-[active=true]:bg-[#25D366]/10 hover:shadow-[0_0_12px_rgba data-[active=true]:shadow-[0_0_12px_rgba(37,211,102,0.4)] transition-all duration-300"
              >
                <MessageCircle className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* COLUMN 2: Quick Links (Span 2) */}
          <div className="lg:col-span-2 flex flex-col items-start text-left lg:pl-4">
            <h4 className="text-sm font-extrabold font-display tracking-widest text-white uppercase mb-6 relative">
              Quick Links
              <span className="absolute -bottom-1.5 left-0 w-8 h-[2px] bg-[#A855F7]" />
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name} className="flex items-center group/link">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] mr-3 opacity-60 group-hover/link:opacity-100 group-data-[active=true]/link:opacity-100 group-hover/link:scale-125 group-data-[active=true]/link:scale-125 transition-all duration-300" />
                  <a
                    href={link.href}
                    className="text-sm text-[#A7A7A7] hover:text-white data-[active=true]:text-white transition-colors duration-300 relative py-0.5"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#A855F7] group-hover/link:w-full group-data-[active=true]/link:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Our Services (Span 3) */}
          <div className="lg:col-span-3 flex flex-col items-start text-left lg:pl-4">
            <h4 className="text-sm font-extrabold font-display tracking-widest text-white uppercase mb-6 relative">
              Our Services
              <span className="absolute -bottom-1.5 left-0 w-8 h-[2px] bg-[#2563FF]" />
            </h4>
            <ul className="space-y-4">
              {services.map((svc) => (
                <li key={svc.name} className="flex items-center group/link">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563FF] mr-3 opacity-60 group-hover/link:opacity-100 group-data-[active=true]/link:opacity-100 group-hover/link:scale-125 group-data-[active=true]/link:scale-125 transition-all duration-300" />
                  <a
                    href="#services-section"
                    className="text-sm text-[#A7A7A7] hover:text-white data-[active=true]:text-white transition-colors duration-300 relative py-0.5"
                  >
                    {svc.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#2563FF] group-hover/link:w-full group-data-[active=true]/link:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Contact Us Cards (Span 3) */}
          <div className="lg:col-span-3 flex flex-col items-start text-left">
            <h4 className="text-sm font-extrabold font-display tracking-widest text-white uppercase mb-6 relative">
              Contact Us
              <span className="absolute -bottom-1.5 left-0 w-8 h-[2px] bg-[#A855F7]" />
            </h4>
            
            <div className="space-y-5 w-full">
              {/* Email item */}
              <div className="group/card flex items-center gap-4 p-3.5 rounded-2xl bg-[#0B0B14]/40 border border-white/5 hover:border-[#A855F7] data-[active=true]:border-[#A855F7]/30 hover:bg-[#0B0B14] data-[active=true]:bg-[#0B0B14]/80 hover:shadow-[0_8px_20px_rgba data-[active=true]:shadow-[0_8px_20px_rgba(168,85,247,0.1)] hover:-translate-y-1 data-[active=true]:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#A855F7] group-hover/card:bg-[ group-data-[active=true]/card:bg-[#A855F7] group-hover/card:text-white group-data-[active=true]/card:text-white shadow-[0_0_10px_rgba(168,85,247,0.2)] transition-all duration-300 shrink-0">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-bold text-[#A855F7] uppercase tracking-wider">Email</span>
                  <a href="mailto:contact@neyza.xyz" className="text-sm font-semibold text-white truncate hover:underline data-[active=true]:underline">
                    contact@neyza.xyz
                  </a>
                </div>
              </div>

              {/* Phone item */}
              <div className="group/card flex items-center gap-4 p-3.5 rounded-2xl bg-[#0B0B14]/40 border border-white/5 hover:border-[#2563FF] data-[active=true]:border-[#2563FF]/30 hover:bg-[#0B0B14] data-[active=true]:bg-[#0B0B14]/80 hover:shadow-[0_8px_20px_rgba data-[active=true]:shadow-[0_8px_20px_rgba(37,99,255,0.1)] hover:-translate-y-1 data-[active=true]:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#2563FF] group-hover/card:bg-[ group-data-[active=true]/card:bg-[#2563FF] group-hover/card:text-white group-data-[active=true]/card:text-white shadow-[0_0_10px_rgba(37,99,255,0.2)] transition-all duration-300 shrink-0">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#2563FF] uppercase tracking-wider">Phone</span>
                  <span className="text-sm font-semibold text-white">
                    +91 78579 90713
                  </span>
                </div>
              </div>

              {/* Address item */}
              <div className="group/card flex items-start gap-4 p-3.5 rounded-2xl bg-[#0B0B14]/40 border border-white/5 hover:border-[#A855F7] data-[active=true]:border-[#A855F7]/30 hover:bg-[#0B0B14] data-[active=true]:bg-[#0B0B14]/80 hover:shadow-[0_8px_20px_rgba data-[active=true]:shadow-[0_8px_20px_rgba(168,85,247,0.1)] hover:-translate-y-1 data-[active=true]:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#A855F7] group-hover/card:bg-[ group-data-[active=true]/card:bg-[#A855F7] group-hover/card:text-white group-data-[active=true]/card:text-white shadow-[0_0_10px_rgba(168,85,247,0.2)] transition-all duration-300 shrink-0 mt-0.5">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#A855F7] uppercase tracking-wider">Location</span>
                  <p className="text-xs leading-relaxed font-semibold text-white mt-1">
                    Hazaribagh, Jharkhand, India
                  </p>
                  <p className="text-[10px] text-[#A7A7A7] mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#A855F7]" /> Mon–Sat: 10AM–7PM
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
          className="relative mt-8 w-full rounded-[18px] border border-white/8 bg-[#0B0B14]/75 backdrop-blur-xl py-6 px-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden z-20"
        >
          {/* Internal slow horizontal sweep shimmer highlight */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full animate-[shimmer_8s_infinite] pointer-events-none" />

          {/* Left copyright info */}
          <span className="text-xs text-[#A7A7A7] font-normal text-center md:text-left">
            © 2026 <span className="font-extrabold text-white">NEYZA</span> Creative Growth Agency. All Rights Reserved.
          </span>

          {/* Centered/Right privacy navigations */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {["Privacy Policy", "Terms & Conditions", "Cookie Policy", "Refund Policy", "Careers", "Sitemap"].map((nav) => (
              <a
                key={nav}
                href="#" 
                className="text-xs text-[#A7A7A7] hover:text-white data-[active=true]:text-white transition-colors duration-300 relative py-0.5 group/nav"
              >
                {nav}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#A855F7] group-hover/nav:w-full group-data-[active=true]/nav:w-full transition-all duration-300" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* ================= GIGANTIC BACKDROP TYPOGRAPHY ================= */}
        {/* Generates a stunning cinematic footer ending with horizontal lines crossing */}
        <div className="relative w-full h-[180px] sm:h-[280px] lg:h-[350px] mt-12 flex items-center justify-center select-none pointer-events-none z-10 overflow-hidden">
          
          {/* Horizontal glowing violet scan lines */}
          <div className="absolute inset-x-0 top-[35%] h-[1px] bg-gradient-to-r from-transparent via-[#A855F7]/45 to-transparent shadow-[0_0_15px_rgba(168,85,247,0.5)] z-20" />
          <div className="absolute inset-x-0 top-[55%] h-[1px] bg-gradient-to-r from-transparent via-[#2563FF]/30 to-transparent shadow-[0_0_12px_rgba(37,99,255,0.4)] z-20" />
          <div className="absolute inset-x-0 top-[75%] h-[1px] bg-gradient-to-r from-transparent via-[#A855F7]/25 to-transparent shadow-[0_0_10px_rgba(168,85,247,0.3)] z-20" />

          {/* Giant typography */}
          <span 
            className="text-[110px] sm:text-[190px] lg:text-[270px] font-display font-black tracking-tight text-center leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#1a1c29]/10 via-[#272a42]/35 to-white/95 filter drop-shadow-[0_0_40px_rgba(168,85,247,0.4)] animate-pulse"
            style={{
              fontFamily: '"Geist", sans-serif',
              animationDuration: '6s',
              letterSpacing: '-0.04em'
            }}
          >
            Neyza
          </span>

          {/* Intense neon bottom floor light that glows upwards */}
          <div className="absolute bottom-0 left-1/4 right-1/4 h-[12px] bg-gradient-to-r from-transparent via-[#A855F7]/85 to-transparent blur-[8px] z-20" />
          <div className="absolute bottom-1 left-1/3 right-1/3 h-[2px] bg-white/70 shadow-[0_0_20px_#A855F7] z-30" />
        </div>

      </div>

    </footer>
  );
}
