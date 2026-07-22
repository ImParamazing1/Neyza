import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NavItem } from '../types';
import { useLocation, useNavigate } from 'react-router-dom';
import { servicesData } from '../data/services';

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
        ? "border-white/10 bg-[#07070F]/75 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)]" 
        : "border-white/[0.04] bg-[#030303]/60 backdrop-blur-lg shadow-none"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-2 lg:gap-3 cursor-pointer group" onClick={(e) => handleNavigation(e, '#root')} role="button" tabIndex={0} aria-label="Go to homepage">
            {/* Custom logo from Drive */}
            <div className="relative w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center">
              <img 
                src="https://lh3.googleusercontent.com/d/1sqYV5xz-wdWNkiiCjMrRAnTV8ldl5ocT"
                alt="Neyza Logo" 
                className="relative w-12 h-12 lg:w-14 lg:h-14 object-contain" 
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Title & Subtitle with custom styling from the brand identity */}
            <div className="flex flex-col relative justify-center">
              <span className="font-sans font-bold text-[18px] lg:text-xl tracking-[0.25em] text-white leading-none mt-1 group-hover:text-transparent group-data-[active=true]:text-transparent group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-[length:250%_250%] group-data-[active=true]:bg-clip-text group-data-[active=true]:animate-aurora-text group-data-[active=true]:bg-[length:250%_250%] group-hover:bg-gradient-to-r group-data-[active=true]:bg-gradient-to-r group-hover:from-white group-data-[active=true]:from-white group-hover:to-brand-purple group-data-[active=true]:to-brand-purple transition-all duration-300">
                NEYZA
              </span>
              <span className="text-[7px] lg:text-[7.5px] font-semibold tracking-[0.22em] text-zinc-400 mt-1 leading-none group-hover:text-[#0048ff] group-data-[active=true]:text-[#0048ff] transition-all duration-300">
                CREATIVE GROWTH AGENCY
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-8">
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
                  className="relative py-2 text-[11px] lg:text-[14px] font-medium text-zinc-400 hover:text-white data-[active=true]:text-white transition-colors duration-200 flex items-center gap-1 group/item"
                >
                  <span className={activeTab === item.label ? "text-white" : ""}>{item.label}</span>
                  
                  {/* Active Underline Gradient Rounded Line */}
                  {activeTab === item.label && (
                    <motion.span 
                      layoutId="nav-dot"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-8 h-[3.5px] rounded-full bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] shadow-[0_2px_12px_rgba(158,61,255,0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 26 }}
                    />
                  )}
                </a>

                {/* Dropdown Menu for Services */}
                {item.label === 'Services' && (
                  <AnimatePresence>
                    {isServicesHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[280px] z-50"
                      >
                        <div className="bg-[#07070F]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden">
                          <div className="py-2 flex flex-col">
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
                                  className="px-4 py-3 hover:bg-white/5 cursor-pointer flex items-center gap-3 transition-colors group/dropdown"
                                >
                                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 text-zinc-400 group-hover/dropdown:text-white transition-colors flex-shrink-0">
                                    <Icon className="w-4 h-4" style={{ color: service.color }} />
                                  </div>
                                  <div className="flex flex-col overflow-hidden">
                                    <span className="text-sm font-medium text-zinc-200 group-hover/dropdown:text-white transition-colors truncate">
                                      {service.title}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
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
          <div className="hidden md:flex items-center gap-2 lg:gap-6">
            <a 
              href="#cta-section" 
              onClick={(e) => handleNavigation(e, '#cta-section')}
              className="text-[11px] lg:text-[14px] font-semibold text-zinc-300 hover:text-white data-[active=true]:text-white transition-colors duration-200 whitespace-nowrap"
            >
              Let's Talk
            </a>
            
            <button 
              onClick={(e) => handleNavigation(e, '#pricing')}
              className="relative group h-[36px] lg:h-[44px] px-3 lg:px-6 rounded-full flex items-center justify-center overflow-hidden select-none cursor-pointer transition-all duration-300 bg-[linear-gradient(135deg,#0048ff_0%,#9e3dff_50%,#c479ff_100%)] shadow-[0_0_0_1px_rgba(158,61,255,0.2),inset_0_2px_3px_rgba(255,255,255,0.3),0_10px_30px_rgba(0,72,255,0.4)] hover:shadow-[0_0_0_1px_rgba data-[active=true]:shadow-[0_0_0_1px_rgba(196,121,255,0.4),inset_0_2px_4px_rgba(255,255,255,0.4),0_15px_45px_rgba(158,61,255,0.6)] hover:-translate-y-1 data-[active=true]:-translate-y-1 hover:scale-[1 data-[active=true]:scale-[1.02] whitespace-nowrap"
            >
              {/* Inner glowing shadow ring */}
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(255,255,255,0.15)] pointer-events-none" />
              
              {/* Shimmer overlay */}
              <div className="absolute inset-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 -left-[120%] group-hover:left-[200 group-data-[active=true]:left-[200%] transition-all duration-1000 ease-in-out z-0 pointer-events-none" />
              
              <span className="relative z-10 text-white font-sans text-[11px] lg:text-[14px] font-semibold tracking-wide drop-shadow-sm">
                Get Started
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white data-[active=true]:text-white p-2 rounded-lg hover:bg-white/5 data-[active=true]:bg-white/5 transition-colors cursor-pointer" aria-label="Toggle menu"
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
            className="md:hidden border-t border-white/10 bg-black/80 backdrop-blur-xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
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
                      ? 'text-white border-brand-purple bg-brand-purple/5'
                      : 'text-zinc-400 border-transparent hover:text-white data-[active=true]:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-white/5 flex flex-col gap-4">
                <a 
                  href="#cta-section" 
                  className="text-base font-semibold text-zinc-300 hover:text-white data-[active=true]:text-white py-2 pl-3 cursor-pointer block"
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
                  className="w-full bg-gradient-to-r from-brand-blue to-brand-purple text-white py-3 px-5 rounded-full font-semibold flex items-center justify-center gap-2 hover:opacity-90 data-[active=true]:opacity-90 active:scale-95 transition-all cursor-pointer"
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
