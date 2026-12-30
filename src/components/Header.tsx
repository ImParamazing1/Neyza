import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, useNavigate, Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useSmoothScroll, useScrollLock } from '../providers/SmoothScrollProvider';
import NewYearAnnouncementBar from './NewYearAnnouncementBar';

const NAV_ITEMS = [
  { label: 'Work', to: '/work', matchPrefixes: ['/work'] },
  { label: 'Services', to: '/services', matchPrefixes: ['/services'] },
  { label: 'About', to: '/about', matchPrefixes: ['/about'] },
  { label: 'Insights', to: '/insights', matchPrefixes: ['/insights', '/blog'] },
] as const;

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/neyza.xyz/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/neyza/' },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/917857990713?text=Hello%20Neyza%2C%20I%27d%20like%20to%20discuss%20a%20project.',
  },
];

function isNavItemActive(pathname: string, prefixes: readonly string[]): boolean {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

interface HeaderProps {
  variant?: 'light' | 'dark';
}

export default function Header({ variant = 'light' }: HeaderProps) {
  const [hasBorder, setHasBorder] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const lastScrollYRef = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasMobileMenuOpenRef = useRef(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { scrollToTarget, scrollToTop } = useSmoothScroll();
  const isHome = location.pathname === '/';

  // Meta Ads case study pages open directly on a deep black surface
  const isDarkRoute =
    variant === 'dark' ||
    location.pathname.startsWith('/work/tax-services-meta-ads') ||
    location.pathname.startsWith('/work/anurag-mishra-meta-ads') ||
    location.pathname.startsWith('/work/research-developers-meta-ads');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHasBorder(y > 24);

      if (isMobileMenuOpen) {
        setIsHidden(false);
        return;
      }

      if (y > 180 && y > lastScrollYRef.current + 6) {
        setIsHidden(true);
      } else if (y < lastScrollYRef.current - 6 || y <= 140) {
        setIsHidden(false);
      }
      lastScrollYRef.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsHidden(false);
    lastScrollYRef.current = 0;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      wasMobileMenuOpenRef.current = true;
      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
    if (wasMobileMenuOpenRef.current) {
      wasMobileMenuOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [isMobileMenuOpen]);

  useScrollLock(isMobileMenuOpen);

  const handleLetsTalk = () => {
    setIsMobileMenuOpen(false);
    if (isHome) {
      scrollToTarget('#cta-section');
      return;
    }
    navigate('/#cta-section');
  };

  const surfaceClass = isDarkRoute
    ? 'bg-[#080808] text-[#FFFFFF] border-[#292929]'
    : 'bg-[#FFFFFF] text-[#101010] border-[#DEDEDE]';

  return (
    <>
      <div
        data-neyza-top-chrome
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <NewYearAnnouncementBar />
        <header
          className={`relative w-full border-b ${surfaceClass} ${
            hasBorder ? 'border-b' : isDarkRoute ? 'border-[#292929]/70' : 'border-[#DEDEDE]/80'
          }`}
        >
          <div className="neyza-container h-[72px] sm:h-[80px] flex items-center justify-between gap-6">
          {/* Left: Wordmark */}
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                scrollToTop();
              }
            }}
            className={`font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.045em] leading-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm ${
              isDarkRoute ? 'text-[#FFFFFF]' : 'text-[#101010]'
            }`}
          >
            neyza
            <span
              aria-hidden="true"
              className="inline-block w-[0.17em] h-[0.17em] ml-[0.045em] rounded-full bg-[#244BFF] align-baseline"
            />
            <span className="sr-only">.</span>
          </Link>

          {/* Centre: Editorial Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-9 lg:gap-11"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(location.pathname, item.matchPrefixes);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative py-1.5 text-[14.5px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm ${
                    active
                      ? isDarkRoute
                        ? 'text-[#FFFFFF]'
                        : 'text-[#101010]'
                      : isDarkRoute
                      ? 'text-[#A6A6A6] hover:text-[#FFFFFF]'
                      : 'text-[#626262] hover:text-[#101010]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="neyza-nav-active-underline"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#244BFF]"
                    />
                  ) : (
                    <span className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#244BFF] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-250 ease-out" />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Action & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleLetsTalk}
              className={`group hidden sm:inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-[13.5px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2 ${
                isDarkRoute
                  ? 'bg-[#244BFF] hover:bg-[#173ADC] text-[#FFFFFF] focus-visible:ring-offset-[#080808]'
                  : 'bg-[#101010] hover:bg-[#244BFF] text-[#FFFFFF] focus-visible:ring-offset-[#FFFFFF]'
              }`}
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] ${
                isDarkRoute
                  ? 'border-[#292929] text-[#FFFFFF] hover:bg-[#161616]'
                  : 'border-[#DEDEDE] text-[#101010] hover:bg-[#F5F5F3]'
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
          </div>
        </header>
      </div>

      {/* Fullscreen Electric-Blue Editorial Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] bg-[#244BFF] text-[#FFFFFF] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-[26px] font-bold tracking-[-0.045em] text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
              >
                neyza
                <span
                  aria-hidden="true"
                  className="inline-block w-[0.17em] h-[0.17em] ml-[0.045em] rounded-full bg-[#FFFFFF] align-baseline"
                />
                <span className="sr-only">.</span>
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full border border-white/35 flex items-center justify-center text-white hover:bg-white hover:text-[#244BFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col my-auto py-8 divide-y divide-white/20 border-t border-b border-white/20" aria-label="Mobile Menu Links">
              {NAV_ITEMS.map((item, idx) => {
                const active = isNavItemActive(location.pathname, item.matchPrefixes);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 + 0.06 * idx,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between py-5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-white/65 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-[clamp(2.25rem,9vw,3.5rem)] font-bold tracking-[-0.04em] leading-none ${
                            active ? 'text-white underline decoration-2 underline-offset-8' : 'text-white/90 group-hover:text-white'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-6 h-6 text-white/70 group-hover:text-white transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-5 pt-2">
              <button
                type="button"
                onClick={handleLetsTalk}
                className="w-full inline-flex items-center justify-center gap-2 h-13 px-6 rounded-full bg-[#FFFFFF] text-[#101010] hover:bg-[#101010] hover:text-[#FFFFFF] text-[15px] font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-white/85">
                <div>
                  Hauz Khas, New Delhi ·{' '}
                  <a href="mailto:contact@neyza.xyz" className="underline underline-offset-4 text-white">
                    contact@neyza.xyz
                  </a>
                </div>
                <div className="flex items-center gap-5">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 hover:text-white transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
