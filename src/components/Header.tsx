import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { label: 'Home', sectionId: 'home-hero' },
  { label: 'About', sectionId: 'about-section' },
  { label: 'Services', sectionId: 'services-section' },
  { label: 'Work', sectionId: 'projects-section' },
  { label: 'Insights', sectionId: 'blog-section' },
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const overDarkHero = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);

    if (sectionId === 'home-hero') {
      if (!isHome) {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 transition-all duration-300 ${
          scrolled ? 'pt-2.5 sm:pt-3' : 'pt-4 sm:pt-5'
        }`}
      >
        <div
          className={`max-w-[1340px] mx-auto px-5 sm:px-7 flex items-center justify-between gap-4 rounded-full backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ${
            scrolled
              ? 'h-[54px] sm:h-[58px] bg-white/65 dark:bg-[#0D0D12]/65 border border-zinc-950/[0.08] dark:border-white/[0.14] shadow-[0_12px_36px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.1)]'
              : overDarkHero
              ? 'h-[58px] sm:h-[62px] bg-[#0D0D12]/45 border border-white/[0.14] shadow-[0_10px_34px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.14)]'
              : 'h-[58px] sm:h-[62px] bg-white/55 dark:bg-[#0D0D12]/55 border border-zinc-950/[0.08] dark:border-white/[0.14] shadow-[0_10px_34px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[0_10px_34px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.12)]'
          }`}
        >
          {/* Left Wordmark */}
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className={`font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.04em] transition-colors shrink-0 ${
              overDarkHero ? 'text-[#F7F7FA]' : 'text-[#0B0B11] dark:text-[#F7F7FA]'
            }`}
          >
            neyza<span className="text-[#3047FF]">.</span>
          </Link>

          {/* Center Editorial Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className={`group relative py-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors cursor-pointer ${
                  overDarkHero
                    ? 'text-[#B2B2C0] hover:text-[#F7F7FA]'
                    : 'text-[#4E4E5E] hover:text-[#0B0B11] dark:text-[#B2B2C0] dark:hover:text-[#F7F7FA]'
                }`}
              >
                <span>{item.label}</span>
                <span className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#3047FF] dark:bg-[#8247FF] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <ThemeToggle
              className={
                overDarkHero
                  ? '!bg-white/[0.06] !border-white/15 !text-[#F7F7FA] hover:!bg-white/15'
                  : ''
              }
            />

            <button
              type="button"
              onClick={() => scrollToSection('cta-section')}
              className={`hidden sm:inline-flex items-center gap-1.5 h-9 px-4 lg:px-5 rounded-full text-[13px] font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                overDarkHero
                  ? 'bg-[#3047FF] hover:bg-[#1914CC] text-white shadow-[0_6px_24px_rgba(48,71,255,0.35)]'
                  : 'bg-[#0B0B11] hover:bg-[#3047FF] text-white dark:bg-[#F7F7FA] dark:text-[#070709] dark:hover:bg-[#3047FF] dark:hover:text-white'
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                overDarkHero
                  ? 'border-white/15 bg-white/[0.06] text-[#F7F7FA]'
                  : 'border-zinc-200 dark:border-white/15 bg-zinc-100/80 dark:bg-white/[0.06] text-[#0B0B11] dark:text-[#F7F7FA]'
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Oversized Editorial Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[90] bg-[#070709] text-[#F7F7FA] flex flex-col justify-between p-6 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold tracking-[-0.04em]">
                neyza<span className="text-[#3047FF]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.06] flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto py-8" aria-label="Mobile Menu Links">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.sectionId}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  onClick={() => scrollToSection(item.sectionId)}
                  className="text-left flex items-baseline gap-4 group py-1.5 cursor-pointer"
                >
                  <span className="text-xs font-mono text-[#B2B2C0] group-hover:text-[#3047FF] transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F7F7FA] group-hover:text-[#B99CFF] transition-colors">
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div className="text-xs text-[#B2B2C0]">
                Hauz Khas, New Delhi · <a href="mailto:contact@neyza.xyz" className="text-white underline underline-offset-4">contact@neyza.xyz</a>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('cta-section')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#3047FF] text-white text-sm font-semibold cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
