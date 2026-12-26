import React from 'react';
import { ServiceData } from '../data/services';
import ServiceArtwork from './ServiceArtwork';

export default function ServiceOverview({ service }: { service: ServiceData }) {
  return (
    <section className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#DEDEDE]">
      <div className="neyza-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
              Overview
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-[-0.03em] text-[#101010] mb-5">
              Built to work together.
            </h2>
            <p className="text-[17px] text-[#626262] leading-[1.7]">
              {service.overview}
            </p>
          </div>
          <div className="lg:col-span-7">
            <ServiceArtwork slug={service.slug} surface="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
