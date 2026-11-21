import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NavItem } from '../types';
import { useLocation, useNavigate } from 'react-router-dom';
import { servicesData } from '../data/services';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleNavigationState = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleNavigationState, { passive: true });
    // Run once initially to handle page reloads mid-scroll
    handleNavigationState();
    return () => window.removeEventListener('scroll', handleNavigationState);
  }, []);

  const navItems: NavItem[] = [
    { label: 'Home', href: '#root' },
    { label: 'Services', href: '#services-section' },
    { label: 'Work', href: '#projects-section' },
    { label: 'About Us', href: '#about-section' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Resources', href: '#blog-section' },
  ];

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement | HTMLDivElement>, href: string, isMobile: boolean = false) => {
    e.preventDefault();
    if (isMobile) {
      setIsOpen(false);
    }
    
    // If we're not on the home page, and trying to access an anchor link, redirect to home page first
    if (location.pathname !== '/' && href.startsWith('#')) {
      if (href === '#root') {
        navigate('/');
      } else {
        navigate('/');
        // Then scroll
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            const top = element.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }, 100);
      }
      return;
    }

    setTimeout(() => {
      if (href === '#root') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.querySelector(href);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY - 80; // offset for header
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    }, isMobile ? 150 : 0);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-b ${
      isScrolled 
        ? "border-zinc-200/80 dark:border-white/10 bg-white/85 dark:bg-[#07070F]/75 backdrop-blur-md shadow-[0_10px_40px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)]" 
        : "border-zinc-200/40 dark:border-white/[0.04] bg-white/75 dark:bg-[#030303]/60 backdrop-blur-lg shadow-none"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-2 lg:gap-3 cursor-pointer group shrink-0" onClick={(e) => handleNavigation(e, '#root')} role="button" tabIndex={0} aria-label="Go to homepage">
            {/* Title with custom styling from the brand identity */}
            <div className="flex flex-col relative justify-center">
              <span className="font-bold text-[32px] lg:text-[40px] tracking-tight text-zinc-950 dark:text-white leading-none group-hover:text-transparent group-data-[active=true]:text-transparent group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-[length:250%_250%] group-data-[active=true]:bg-clip-text group-data-[active=true]:animate-aurora-text group-data-[active=true]:bg-[length:250%_250%] group-hover:bg-gradient-to-r group-data-[active=true]:bg-gradient-to-r group-hover:from-zinc-950 group-data-[active=true]:from-zinc-950 dark:group-hover:from-white dark:group-data-[active=true]:from-white group-hover:to-[#0048ff] group-data-[active=true]:to-[#0048ff] transition-all duration-300" style={{ fontFamily: '"SF Pro Display", "SF Pro", Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                neyza<span className="text-[#0048ff]">.</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-11">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group/navitem"
                onMouseEnter={() => item.label === 'Services' && setIsServicesHovered(true)}
                onMouseLeave={() => item.label === 'Services' && setIsServicesHovered(false)}
              >
                <a
                  href={item.href}
                  onClick={(e) => {
                    handleNavigation(e, item.href);
                    setActiveTab(item.label);
                  }}
                  className={`relative py-2 text-[13px] font-medium transition-colors duration-300 flex items-center gap-1 group/item whitespace-nowrap shrink-0 ${
                    activeTab === item.label
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-500 dark:hover:text-zinc-200"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  
                  {activeTab === item.label && (
                    <motion.div 
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-zinc-950 dark:bg-white"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>

                {/* Dropdown Menu for Services */}
                {item.label === 'Services' && (
                  <AnimatePresence>
                    {isServicesHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-[700px] z-50"
                      >
                        <div className="relative bg-white/98 dark:bg-[#07070F]/98 backdrop-blur-3xl border border-zinc-200 dark:border-white/10 rounded-[28px] shadow-[0_30px_100px_-20px_rgba(15,23,42,0.18)] dark:shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] overflow-hidden">
                          {/* Inner glow effect */}
                          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/[0.02] dark:from-white/[0.04] to-transparent pointer-events-none" />
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-zinc-300/60 dark:via-white/30 to-transparent opacity-50" />
                          
                          <div className="p-6 grid grid-cols-2 gap-2 relative z-10">
                            {Object.values(servicesData).map((service) => {
                              const Icon = service.icon;
                              return (
                                <div
                                  key={service.slug}
                                  onClick={() => {
                                    setIsServicesHovered(false);
                                    navigate(`/services/${service.slug}`);
                                    window.scrollTo(0, 0);
                                  }}
                                  className="group/dropdown relative flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-100/80 dark:hover:bg-white/[0.03] transition-colors cursor-pointer border border-transparent hover:border-zinc-200/80 dark:hover:border-white/5"
                                >
                                  {/* Hover Background Glow */}
                                  <div 
                                    className="absolute inset-0 rounded-2xl opacity-0 group-hover/dropdown:opacity-100 transition-opacity duration-700 pointer-events-none dark:mix-blend-screen"
                                    style={{ background: `radial-gradient(circle at center, ${service.color}15, transparent 70%)` }}
                                  />
                                  
                                  <div className="w-12 h-12 rounded-[16px] flex items-center justify-center bg-zinc-100/80 dark:bg-white/[0.02] border border-zinc-200/80 dark:border-white/5 shrink-0 group-hover/dropdown:scale-105 transition-all duration-500 relative overflow-hidden group-hover/dropdown:border-zinc-300 dark:group-hover/dropdown:border-white/10 group-hover/dropdown:shadow-[0_0_20px_rgba(var(--service-color),0.2)]"
                                    style={{ '--service-color': service.color } as React.CSSProperties}
                                  >
                                    <div className="absolute inset-0 opacity-0 group-hover/dropdown:opacity-20 transition-opacity duration-500" style={{ backgroundColor: service.color }} />
                                    <Icon className="w-5 h-5 relative z-10 transition-colors duration-500 group-hover/dropdown:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" style={{ color: service.color }} />
                                  </div>
                                  <div className="flex flex-col gap-1.5 relative z-10">
                                    <span className="text-[14px] font-bold text-zinc-900 group-hover/dropdown:text-zinc-950 dark:text-white/90 dark:group-hover/dropdown:text-white transition-colors font-display tracking-wide">
                                      {service.title}
                                    </span>
                                    <span className="text-[12px] text-zinc-600 group-hover/dropdown:text-zinc-800 dark:text-zinc-400 dark:group-hover/dropdown:text-zinc-300 transition-colors line-clamp-2 leading-relaxed">
                                      {service.description}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          
                          {/* Bottom Action Bar */}
                          <div className="px-8 py-5 bg-zinc-50/90 dark:bg-white/[0.02] border-t border-zinc-200/80 dark:border-white/5 flex items-center justify-between relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-white dark:border-[#07070F] object-cover" alt="Team member" />
                                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-white dark:border-[#07070F] object-cover" alt="Team member" />
                                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-white dark:border-[#07070F] object-cover" alt="Team member" />
                                </div>
                                <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tracking-wide uppercase">Not sure where to start?</span>
                            </div>
                            <a href="#footer-section" onClick={() => setIsServicesHovered(false)} className="text-[12px] font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 hover:text-[#9e3dff] dark:hover:text-[#c479ff] transition-colors group/cta whitespace-nowrap shrink-0">
                              Book a Free Discovery Call
                              <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-1 transition-transform" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5 shrink-0">
            <ThemeToggle />

            <a 
              href="#cta-section" 
              onClick={(e) => handleNavigation(e, '#cta-section')}
              className="text-[12px] lg:text-[14px] font-semibold text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white data-[active=true]:text-zinc-950 dark:data-[active=true]:text-white transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Let's Talk
            </a>
            
            <button 
              onClick={(e) => handleNavigation(e, '#pricing')}
              className="relative group h-[36px] lg:h-[44px] px-4 lg:px-6 rounded-full flex items-center justify-center overflow-hidden select-none cursor-pointer transition-all duration-300 bg-[linear-gradient(135deg,#0048ff_0%,#9e3dff_50%,#c479ff_100%)] shadow-[0_0_0_1px_rgba(158,61,255,0.2),inset_0_2px_3px_rgba(255,255,255,0.3),0_10px_30px_rgba(0,72,255,0.35)] hover:shadow-[0_0_0_1px_rgba(196,121,255,0.4),inset_0_2px_4px_rgba(255,255,255,0.4),0_15px_45px_rgba(158,61,255,0.55)] data-[active=true]:shadow-[0_0_0_1px_rgba(196,121,255,0.4),inset_0_2px_4px_rgba(255,255,255,0.4),0_15px_45px_rgba(158,61,255,0.6)] hover:-translate-y-1 data-[active=true]:-translate-y-1 hover:scale-[1.02] data-[active=true]:scale-[1.02] whitespace-nowrap shrink-0"
            >
              {/* Inner glowing shadow ring */}
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(255,255,255,0.15)] pointer-events-none" />
              
              {/* Shimmer overlay */}
              <div className="absolute inset-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 -left-[120%] group-hover:left-[200%] group-data-[active=true]:left-[200%] transition-all duration-1000 ease-in-out z-0 pointer-events-none" />
              
              <span className="relative z-10 text-white font-sans text-[12px] lg:text-[14px] font-semibold tracking-wide drop-shadow-sm">
                Get Started
              </span>
            </button>
          </div>

          {/* Mobile actions & menu button */}
          <div className="md:hidden flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white data-[active=true]:text-zinc-950 dark:data-[active=true]:text-white p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5 data-[active=true]:bg-zinc-100 dark:data-[active=true]:bg-white/5 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-black/85 backdrop-blur-xl overflow-hidden shadow-[0_12px_40px_rgba(15,23,42,0.12)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    handleNavigation(e, item.href, true);
                    setActiveTab(item.label);
                  }}
                  className={`block text-base font-medium py-2 border-l-2 pl-3 transition-colors cursor-pointer ${
                    activeTab === item.label
                      ? 'text-zinc-950 dark:text-white border-brand-purple bg-brand-purple/5'
                      : 'text-zinc-600 dark:text-zinc-400 border-transparent hover:text-zinc-950 dark:hover:text-white data-[active=true]:text-zinc-950 dark:data-[active=true]:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-zinc-200 dark:border-white/5 flex flex-col gap-4">
                <a 
                  href="#cta-section" 
                  className="text-base font-semibold text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white data-[active=true]:text-zinc-950 dark:data-[active=true]:text-white py-2 pl-3 cursor-pointer block"
                  onClick={(e) => {
                    handleNavigation(e, '#cta-section', true);
                  }}
                >
                  Let's Talk
                </a>
                <button 
                  type="button"
                  onClick={(e) => {
                    handleNavigation(e, '#pricing', true);
                  }}
                  className="w-full bg-gradient-to-r from-brand-blue to-brand-purple text-white py-3 px-5 rounded-full font-semibold flex items-center justify-center gap-2 hover:opacity-90 data-[active=true]:opacity-90 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
