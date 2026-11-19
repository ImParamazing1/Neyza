import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

const navItems = [
  { label: 'Work', hash: '#projects-section' },
  { label: 'Services', hash: '#services-section' },
  { label: 'Pricing', hash: '#pricing' },
  { label: 'About', hash: '#about-section' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change or Escape
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const scrollToHash = (hash: string) => {
    const target = document.querySelector(hash);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, hash: string, isMobile = false) => {
    e.preventDefault();
    if (isMobile) setIsOpen(false);

    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }

    window.setTimeout(() => scrollToHash(hash), isMobile ? 120 : 0);
  };

  const handlePrimaryCta = (source: string, isMobile = false) => {
    if (isMobile) setIsOpen(false);
    trackEvent('cta_click', { source, label: 'Discuss Your Project' });
    openEnquiry({ source });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'border-zinc-200/80 dark:border-white/10 bg-white/90 dark:bg-[#07070F]/85 backdrop-blur-md shadow-[0_10px_40px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.7)]'
          : 'border-zinc-200/40 dark:border-white/[0.06] bg-white/80 dark:bg-[#030303]/75 backdrop-blur-lg'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0048ff] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            aria-label="NEYZA homepage"
            className="flex items-center gap-2 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0048ff] rounded-md px-1"
          >
            <span
              className="font-bold text-[30px] lg:text-[36px] tracking-tight text-zinc-950 dark:text-white leading-none"
              style={{ fontFamily: '"SF Pro Display", "SF Pro", Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
            >
              neyza<span className="text-[#0048ff]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={`/${item.hash}`}
                onClick={(e) => handleSectionLink(e, item.hash)}
                className="py-2 text-[14px] font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => handlePrimaryCta('header_desktop')}
              className="relative group h-[42px] px-5 lg:px-6 rounded-full flex items-center justify-center gap-2 overflow-hidden select-none cursor-pointer transition-all duration-300 bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-[13px] lg:text-[14px] font-semibold shadow-[0_8px_24px_rgba(0,72,255,0.3)] hover:shadow-[0_12px_30px_rgba(158,61,255,0.45)] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Actions & Menu Button */}
          <div className="md:hidden flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="w-11 h-11 flex items-center justify-center text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-zinc-200 dark:border-white/10 bg-white dark:bg-[#07070F] overflow-hidden shadow-[0_16px_40px_rgba(15,23,42,0.14)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.75)]"
          >
            <div className="px-4 py-5 space-y-1.5">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={`/${item.hash}`}
                  onClick={(e) => handleSectionLink(e, item.hash, true)}
                  className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => handlePrimaryCta('header_mobile', true)}
                  className="w-full min-h-[48px] bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white py-3 px-5 rounded-full font-semibold flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
