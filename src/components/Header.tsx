import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { servicesData } from '../data/services';
import ThemeToggle from './ThemeToggle';
import ContactModal from './ContactModal';

const navItems = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about-section' },
  { label: 'Services', href: '#services-section', hasDropdown: true },
  { label: 'Projects', href: '#projects-section' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog-section' },
  { label: 'Contact', href: '#cta-section' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (href === '#') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'border-zinc-200/80 dark:border-white/10 bg-white/85 dark:bg-[#07070F]/75 backdrop-blur-md shadow-[0_10px_40px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.7)]'
            : 'border-zinc-200/40 dark:border-white/[0.04] bg-white/75 dark:bg-[#030303]/60 backdrop-blur-lg'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>
            {/* Brand Wordmark */}
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 shrink-0 group focus:outline-none"
            >
              <span
                className="font-bold text-[30px] lg:text-[36px] tracking-tight text-zinc-950 dark:text-white leading-none"
                style={{ fontFamily: '"SF Pro Display", "SF Pro", Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
              >
                neyza<span className="text-[#0048ff]">.</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setIsServicesHovered(true)}
                  onMouseLeave={() => item.hasDropdown && setIsServicesHovered(false)}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="py-2 text-[14px] font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesHovered ? 'rotate-180' : ''}`} />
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
                          <div className="relative bg-white/95 dark:bg-[#07070F]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/10 rounded-[28px] shadow-[0_30px_100px_-20px_rgba(15,23,42,0.2)] dark:shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/30 to-transparent opacity-50" />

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
                                    className="group/dropdown relative flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-100/80 dark:hover:bg-white/[0.03] transition-colors cursor-pointer border border-transparent hover:border-zinc-200 dark:hover:border-white/5"
                                  >
                                    <div
                                      className="w-12 h-12 rounded-[16px] flex items-center justify-center bg-zinc-100 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/5 shrink-0 group-hover/dropdown:scale-105 transition-all duration-500 relative overflow-hidden"
                                    >
                                      <Icon className="w-5 h-5 relative z-10" style={{ color: service.color }} />
                                    </div>
                                    <div className="flex flex-col gap-1.5 relative z-10">
                                      <span className="text-[14px] font-bold text-zinc-900 dark:text-white/90 group-hover/dropdown:text-zinc-950 dark:group-hover/dropdown:text-white transition-colors font-display tracking-wide">
                                        {service.title}
                                      </span>
                                      <span className="text-[12px] text-zinc-600 dark:text-zinc-400 group-hover/dropdown:text-zinc-700 dark:group-hover/dropdown:text-zinc-300 transition-colors line-clamp-2 leading-relaxed">
                                        {service.description}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Bottom Action Bar */}
                            <div className="px-8 py-5 bg-zinc-50 dark:bg-white/[0.02] border-t border-zinc-200 dark:border-white/5 flex items-center justify-between relative z-10">
                              <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-white dark:border-[#07070F] object-cover" alt="Team member" />
                                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-white dark:border-[#07070F] object-cover" alt="Team member" />
                                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-white dark:border-[#07070F] object-cover" alt="Team member" />
                                </div>
                                <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tracking-wide uppercase">Not sure where to start?</span>
                              </div>
                              <a
                                href="#cta-section"
                                onClick={(e) => {
                                  setIsServicesHovered(false);
                                  handleNavClick(e, '#cta-section');
                                }}
                                className="text-[12px] font-bold text-zinc-950 dark:text-white flex items-center gap-1.5 hover:text-[#c479ff] transition-colors group/cta"
                              >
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

            {/* Desktop Right Actions */}
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="h-[40px] px-4 rounded-full border border-zinc-200 dark:border-white/15 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Let&apos;s Talk
              </button>

              <a
                href="#pricing"
                onClick={(e) => handleNavClick(e, '#pricing')}
                className="relative group h-[42px] px-5 lg:px-6 rounded-full flex items-center justify-center gap-2 overflow-hidden select-none cursor-pointer transition-all duration-300 bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-[13px] lg:text-[14px] font-semibold shadow-[0_8px_24px_rgba(0,72,255,0.3)] hover:shadow-[0_12px_30px_rgba(158,61,255,0.45)] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Mobile Actions & Menu Button */}
            <div className="md:hidden flex items-center gap-2 shrink-0">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                className="w-10 h-10 flex items-center justify-center text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-t border-zinc-200 dark:border-white/10 bg-white dark:bg-[#07070F] overflow-hidden shadow-xl"
            >
              <div className="px-4 py-5 space-y-2">
                {navItems.map((item) => (
                  <div key={item.label}>
                    {item.hasDropdown ? (
                      <div>
                        <button
                          type="button"
                          onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                          className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5"
                        >
                          <span>{item.label}</span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isMobileServicesOpen && (
                          <div className="pl-4 space-y-1 mt-1">
                            {Object.values(servicesData).map((svc) => (
                              <Link
                                key={svc.slug}
                                to={`/services/${svc.slug}`}
                                onClick={() => setIsOpen(false)}
                                className="block py-2 px-3 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                              >
                                {svc.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="block py-2.5 px-3 rounded-xl text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5"
                      >
                        {item.label}
                      </a>
                    )}
                  </div>
                ))}

                <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-white/10 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      setIsContactOpen(true);
                    }}
                    className="w-full py-3 px-5 rounded-full border border-zinc-200 dark:border-white/15 text-zinc-900 dark:text-white font-semibold"
                  >
                    Let&apos;s Talk
                  </button>
                  <a
                    href="#pricing"
                    onClick={(e) => handleNavClick(e, '#pricing')}
                    className="w-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white py-3 px-5 rounded-full font-semibold flex items-center justify-center gap-2"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
