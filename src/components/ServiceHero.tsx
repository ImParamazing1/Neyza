import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ServiceData } from '../data/services';
import Breadcrumbs from './Breadcrumbs';
import BluePeriod from './BluePeriod';
import ServiceArtwork from './ServiceArtwork';
import ContactModal from './ContactModal';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

export default function ServiceHero({ service }: { service: ServiceData }) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { scrollToTarget } = useSmoothScroll();

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 lg:pb-24 border-b border-[#DEDEDE] bg-[#FFFFFF]">
      <div className="neyza-container">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: service.title },
          ]}
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col text-left">
            <span className="block font-mono text-[12px] font-medium tracking-[0.2em] text-[#244BFF] uppercase mb-5">
              {service.number} · {service.subtitle}
            </span>

            <h1 className="text-[clamp(44px,5.6vw,80px)] font-bold font-display tracking-[-0.045em] text-[#101010] leading-[0.95] mb-6">
              {(() => {
                const text = service.heroTitle.replace(/\.$/, '').trim();
                const words = text.split(' ');
                const last = words.pop() || '';
                return (
                  <>
                    {words.length > 0 ? `${words.join(' ')} ` : ''}
                    <span className="whitespace-nowrap inline-block">
                      {last}
                      <BluePeriod />
                    </span>
                  </>
                );
              })()}
            </h1>

            <p className="text-[18px] sm:text-[20px] text-[#626262] max-w-xl leading-[1.55] mb-9">
              {service.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="h-12 px-7 rounded-[6px] inline-flex items-center justify-center gap-2.5 text-[#FFFFFF] font-display text-sm font-semibold bg-[#101010] hover:bg-[#244BFF] transition-colors cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {service.portfolio.length > 0 && (
                <button
                  type="button"
                  onClick={() => scrollToTarget('#portfolio-section')}
                  className="h-12 px-7 rounded-[6px] inline-flex items-center justify-center gap-2 text-[#101010] font-display text-sm font-semibold bg-[#FFFFFF] border border-[#DEDEDE] hover:border-[#101010] transition-colors cursor-pointer"
                >
                  <span>View Related Work</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceArtwork slug={service.slug} surface="light" priority />
          </div>
        </div>
      </div>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </section>
  );
}
