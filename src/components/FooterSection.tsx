import React, { useCallback, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import LineSidebar, { LineSidebarItem } from './LineSidebar';

export default function FooterSection() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleSectionLink = useCallback(
    (sectionId: string) => {
      if (!isHome) {
        navigate('/');
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    },
    [isHome, navigate]
  );

  const navigationItems: LineSidebarItem[] = useMemo(
    () => [
      { label: 'About', onClick: () => handleSectionLink('about-section') },
      { label: 'Services', onClick: () => handleSectionLink('services-section') },
      { label: 'Selected Work', onClick: () => handleSectionLink('projects-section') },
      { label: 'Insights', onClick: () => handleSectionLink('blog-section') },
      { label: 'Privacy Policy', to: '/privacy-policy' }
    ],
    [handleSectionLink]
  );

  const capabilityItems: LineSidebarItem[] = useMemo(
    () => [
      { label: 'Website Development', to: '/services/website-development' },
      { label: 'Meta Ads', to: '/services/performance-marketing' },
      { label: 'Creative Content', to: '/services/creative-content' },
      { label: 'Google Business Profile', to: '/services/google-business-profile' }
    ],
    []
  );

  const activeNavIndex = location.pathname === '/privacy-policy' ? 4 : null;
  const activeCapabilityIndex = useMemo(() => {
    const idx = capabilityItems.findIndex(item => item.to === location.pathname);
    return idx >= 0 ? idx : null;
  }, [capabilityItems, location.pathname]);

  return (
    <footer className="relative w-full bg-[#070709] text-[#F7F7FA] border-t border-white/[0.08] overflow-hidden pt-20 sm:pt-24">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Top 4-Column Studio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Brand Introduction */}
          <div className="md:col-span-3 space-y-4">
            <Link to="/" className="inline-block font-display text-2xl font-bold tracking-[-0.04em] text-white">
              neyza<span className="text-[#3047FF]">.</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#B2B2C0] max-w-xs">
              Creative Growth Agency uniting Creativity, Technology, and Performance.
              <br />
              <span className="text-[#F7F7FA] font-medium mt-1 inline-block">
                Be discovered. Be remembered. Be chosen.
              </span>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:pl-4 lg:pl-10 space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B2B2C0]">
              Navigation
            </h3>
            <LineSidebar
              asListOnly
              items={navigationItems}
              controlledActiveIndex={activeNavIndex}
              accentColor="#3047FF"
              accentGlow="#5E87FF"
              textColor="#B2B2C0"
              markerColor="#5B5D6D"
              markerLength={20}
              markerGap={9}
              maxShift={10}
              itemGap={13}
              proximityRadius={88}
              fontSize={0.875}
            />
          </div>

          {/* 4 Core Services */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B2B2C0]">
              Capabilities
            </h3>
            <LineSidebar
              asListOnly
              items={capabilityItems}
              controlledActiveIndex={activeCapabilityIndex}
              accentColor="#3047FF"
              accentGlow="#5E87FF"
              textColor="#B2B2C0"
              markerColor="#5B5D6D"
              markerLength={20}
              markerGap={9}
              maxShift={10}
              itemGap={13}
              proximityRadius={88}
              fontSize={0.875}
            />
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B2B2C0]">
              Studio Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B2B2C0]">
              <li>Hauz Khas, New Delhi</li>
              <li>
                <a href="mailto:contact@neyza.xyz" className="hover:text-white transition-colors">
                  contact@neyza.xyz
                </a>
              </li>
              <li>
                <a href="tel:+917857990713" className="hover:text-white transition-colors">
                  +91 78579 90713
                </a>
              </li>
              <li className="pt-1 flex items-center gap-4">
                <a
                  href="https://www.instagram.com/neyza.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-[#B99CFF] transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/neyza/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-[#B99CFF] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B2B2C0]">
          <span>© 2026 neyza. Creative Growth Agency. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <a href="mailto:contact@neyza.xyz" className="hover:text-white transition-colors">
              contact@neyza.xyz
            </a>
          </div>
        </div>
      </div>

      {/* Giant Atmospheric Closing Wordmark */}
      <div className="relative w-full overflow-hidden select-none pt-10 sm:pt-14 pb-12 sm:pb-16 text-center">
        {/* Faint vertical architectural grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(247,247,250,0.025)_1px,transparent_1px)] bg-[size:96px_100%] opacity-60"
        />

        {/* Subtle ambient violet-blue backlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[68vw] h-[220px] rounded-full bg-gradient-to-r from-[#3047FF]/12 via-[#8247FF]/16 to-[#3047FF]/12 blur-[110px]"
        />

        {/* Horizontal luminous hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[27%] h-px bg-gradient-to-r from-transparent via-[#8247FF]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[49%] h-px bg-gradient-to-r from-transparent via-[#3047FF]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[67%] h-px bg-gradient-to-r from-transparent via-[#B99CFF]/25 to-transparent"
        />

        <span
          aria-hidden="true"
          className="relative z-10 inline-block font-display font-extrabold tracking-[-0.055em] leading-[0.88] text-[22vw] sm:text-[19vw] lg:text-[17vw]"
        >
          <span className="bg-gradient-to-b from-[#070709]/30 via-[#F7F7FA]/22 to-[#B2B2C0]/55 bg-clip-text text-transparent">
            neyza
          </span>
          <span className="text-[#3047FF] drop-shadow-[0_0_28px_rgba(48,71,255,0.45)]">.</span>
        </span>

        {/* Bottom luminous horizon highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 mt-6 sm:mt-8 flex items-center justify-center"
        >
          <div className="absolute w-64 sm:w-96 h-6 rounded-full bg-gradient-to-r from-transparent via-[#8247FF]/50 to-transparent blur-[14px]" />
          <div className="w-44 sm:w-72 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#F7F7FA]/90 to-transparent" />
        </div>
      </div>
    </footer>
  );
}
