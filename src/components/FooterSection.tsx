import React, { useCallback, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import LineSidebar, { LineSidebarItem } from './LineSidebar';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

const FOOTER_BRAND_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4';

const FOOTER_SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/neyza.xyz/',
    icon: (
      <svg viewBox="0 0 256 256" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
        <path d="M160,128a32,32,0,1,1-32-32A32.03667,32.03667,0,0,1,160,128Zm68-44v88a56.06353,56.06353,0,0,1-56,56H84a56.06353,56.06353,0,0,1-56-56V84A56.06353,56.06353,0,0,1,84,28h88A56.06353,56.06353,0,0,1,228,84Zm-52,44a48,48,0,1,0-48,48A48.05436,48.05436,0,0,0,176,128Zm16-52a12,12,0,1,0-12,12A12,12,0,0,0,192,76Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/neyza/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px]" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1Bo92Fw92E/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px]" aria-hidden="true">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/917857990713?text=Hello%20Neyza%2C%20I%27d%20like%20to%20discuss%20a%20project.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.23-1.63a11.93 11.93 0 0 0 5.83 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.42ZM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.6-.24-.37a9.87 9.87 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.45-4.44 9.83-9.92 9.83Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    ),
  },
];

export default function FooterSection() {
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollToTarget } = useSmoothScroll();
  const isHome = location.pathname === '/';

  const handleSectionLink = useCallback(
    (sectionId: string) => {
      if (!isHome) {
        navigate(`/#${sectionId}`);
        return;
      }
      scrollToTarget(`#${sectionId}`);
    },
    [isHome, navigate, scrollToTarget]
  );

  const navigationItems: LineSidebarItem[] = useMemo(
    () => [
      { label: 'About', onClick: () => handleSectionLink('about-section') },
      { label: 'Services', onClick: () => handleSectionLink('services-section') },
      { label: 'Selected Work', onClick: () => handleSectionLink('projects-section') },
      { label: 'Insights', onClick: () => handleSectionLink('blog-section') },
      { label: 'Privacy Policy', to: '/privacy-policy' },
    ],
    [handleSectionLink]
  );

  const capabilityItems: LineSidebarItem[] = useMemo(
    () => [
      { label: 'Website Development', to: '/services/website-development' },
      { label: 'Meta Ads', to: '/services/performance-marketing' },
      { label: 'Creative Content', to: '/services/creative-content' },
      { label: 'Google Business Profile', to: '/services/google-business-profile' },
    ],
    []
  );

  const activeNavIndex = location.pathname === '/privacy-policy' ? 4 : null;
  const activeCapabilityIndex = useMemo(() => {
    const idx = capabilityItems.findIndex((item) => item.to === location.pathname);
    return idx >= 0 ? idx : null;
  }, [capabilityItems, location.pathname]);

  return (
    <footer className="relative w-full bg-[#070709] text-[#F7F7FA] border-t border-white/[0.08] overflow-hidden pt-20 sm:pt-24">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Brand Introduction with animated video background card */}
          <div className="md:col-span-3 relative overflow-hidden rounded-[22px] p-6 sm:p-7 bg-[#061233] flex flex-col justify-between gap-8">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              className="neyza-footer-video"
            >
              <source src={FOOTER_BRAND_VIDEO_URL} type="video/mp4" />
            </video>

            <div className="relative z-[1]">
              <Link
                to="/"
                className="inline-block font-display text-2xl font-bold tracking-[-0.04em] text-white"
              >
                neyza<span className="text-[#3047FF]">.</span>
              </Link>
            </div>

            <div className="relative z-[1] flex flex-col gap-4">
              <p className="text-[13.5px] leading-snug text-white/85">
                Creative Growth Agency.
              </p>

              <div className="flex flex-wrap items-center gap-2 xl:gap-2.5">
                {FOOTER_SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-[10px] bg-[#090B10] border border-white/[0.08] text-white shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#141720] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3 pl-5 sm:pl-6 md:pl-6 lg:pl-12 xl:pl-14 space-y-3.5">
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

          {/* Column 3: Capabilities */}
          <div className="md:col-span-3 pl-5 sm:pl-6 md:pl-4 lg:pl-8 xl:pl-10 space-y-3.5">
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

          {/* Column 4: Studio Contact */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B2B2C0]">
              Studio Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B2B2C0]">
              <li>Hauz Khas, New Delhi</li>
              <li>
                <a
                  href="mailto:contact@neyza.xyz"
                  className="hover:text-white transition-colors"
                >
                  contact@neyza.xyz
                </a>
              </li>
              <li>
                <a
                  href="tel:+917857990713"
                  className="hover:text-white transition-colors"
                >
                  +91 78579 90713
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B2B2C0]">
          <p>© 2026 neyza. Creative Growth Agency. All rights reserved.</p>
          <div className="flex items-center gap-6">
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
      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden select-none pt-10 sm:pt-14 pb-12 sm:pb-16 text-center"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '88px 100%',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 35%, black 85%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 35%, black 85%, transparent 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[120%] opacity-75"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 88%, rgba(130, 71, 255, 0.24) 0%, rgba(48, 71, 255, 0.14) 42%, transparent 72%)',
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-[27%] h-px bg-gradient-to-r from-transparent via-[#8247FF]/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-[49%] h-px bg-gradient-to-r from-transparent via-[#5E87FF]/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-[67%] h-px bg-gradient-to-r from-transparent via-[#B99CFF]/20 to-transparent" />

        <span className="relative z-10 inline-block font-display font-bold tracking-[-0.06em] leading-[0.82] text-[22vw] sm:text-[19vw] lg:text-[17vw] text-transparent bg-clip-text bg-gradient-to-b from-white/25 via-white/[0.11] to-white/[0.02]">
          neyza<span className="text-[#3047FF]/60">.</span>
        </span>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#3047FF]/55 to-transparent" />
      </div>
    </footer>
  );
}
