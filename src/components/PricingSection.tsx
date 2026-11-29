import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Rocket, TrendingUp, Crown, Shield, ArrowRight, Star } from 'lucide-react';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';

export default function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      id: 'starter',
      name: 'Starter Plan',
      badge: null,
      description: 'Ideal for small businesses & startups establishing their online presence.',
      priceMonthly: 4999,
      priceYearly: 3999,
      buttonText: 'Get Started',
      icon: Rocket,
      features: [
        '12 Social Media Posts / Mo',
        'Graphic Design & Content Writing',
        'Instagram & Facebook Management',
        'Basic Brand Guidelines',
        'Monthly Strategy Call',
        'WhatsApp Support',
      ],
      isPopular: false,
    },
    {
      id: 'growth',
      name: 'Growth Plan',
      badge: 'MOST POPULAR',
      description: 'Built for growing brands ready to scale with Meta Ads & consistent content.',
      priceMonthly: 9999,
      priceYearly: 7999,
      buttonText: 'Scale With Growth',
      icon: TrendingUp,
      features: [
        'Everything in Starter Plan',
        'Meta Ads Campaign Management',
        'Google Business Profile Management',
        'Reels & Short-Form Video Editing',
        'Landing Page Design & Branding Refresh',
        'Monthly Performance Analytics Report',
        'Priority Support',
      ],
      isPopular: true,
      footerNote: 'Trusted by growing Indian & global brands',
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      badge: null,
      description: 'Full-stack creative direction, custom website, and dedicated growth partner.',
      priceMonthly: 24999,
      priceYearly: 19999,
      buttonText: 'Partner With Us',
      icon: Crown,
      features: [
        'Everything in Growth Plan',
        'Complete Brand Identity System',
        'Custom Website Design & On-Page SEO',
        'Expanded Creative & Ad Production',
        'Weekly Growth Strategy Meetings',
        'Dedicated Account Manager',
      ],
      isPopular: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      {/* Background texture and subtle glows */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                PRICING PLANS
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white"
          >
            Invest In{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent">
              Predictable Growth.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-zinc-600 dark:text-[#A8A8B3] font-sans text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Flexible monthly packages engineered for startups and scaling brands. Cancel anytime.
          </motion.p>

          {/* Monthly / Yearly Toggle */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-zinc-200/80 dark:bg-white/[0.04] border border-zinc-300/80 dark:border-white/10 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
                billingPeriod === 'monthly'
                  ? 'bg-white dark:bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                billingPeriod === 'yearly'
                  ? 'bg-white dark:bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              <span>Yearly</span>
              <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-[10px] font-extrabold uppercase tracking-wider">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* ================= PRICING CARDS GRID ================= */}
        <MobileHorizontalScroller className="md:grid lg:grid-cols-3 md:gap-8 items-stretch mb-20" mobileGap="gap-6" mobileItemWidth="w-[85vw] sm:w-[60vw]">
          {plans.map((plan, index) => {
            const displayPrice = billingPeriod === 'monthly' ? plan.priceMonthly : plan.priceYearly;
            const IconComponent = plan.icon;
            const isPopular = plan.isPopular;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col p-[1px] rounded-[32px] overflow-visible group ${
                  isPopular
                    ? 'lg:scale-[1.05] z-10 lg:-translate-y-2'
                    : 'scale-100 z-0 hover:z-10'
                }`}
              >
                {isPopular ? (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0048ff] via-[#9e3dff] to-[#c479ff] rounded-[32px] opacity-100" />
                    <div className="absolute -inset-[2px] bg-gradient-to-br from-[#0048ff] via-[#9e3dff] to-[#c479ff] rounded-[34px] opacity-30 blur-sm pointer-events-none" />
                    <div className="absolute -inset-[15px] bg-gradient-to-br from-[#0048ff] via-[#9e3dff] to-[#c479ff] rounded-[45px] opacity-15 blur-xl pointer-events-none" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-b from-zinc-200 to-zinc-200/50 dark:from-white/10 dark:to-white/0 rounded-[32px] opacity-100 group-hover:opacity-80 transition-opacity duration-500" />
                )}

                <div
                  className={`relative flex flex-col flex-1 rounded-[31px] p-8 sm:p-10 transition-all duration-500 overflow-hidden ${
                    isPopular
                      ? 'bg-white dark:bg-[#090915] backdrop-blur-3xl shadow-xl dark:shadow-[inset_0_0_80px_rgba(158,61,255,0.05)]'
                      : 'bg-white/95 dark:bg-[#05050A]/95 backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]'
                  }`}
                >
                  {isPopular && (
                    <>
                      <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#0048ff]/15 blur-[80px] rounded-full pointer-events-none" />
                      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-[#c479ff]/15 blur-[80px] rounded-full pointer-events-none" />
                    </>
                  )}

                  {/* Top Section */}
                  <div className="flex justify-between items-start relative z-10 mb-8">
                    <div
                      className={`w-14 h-14 rounded-[18px] flex items-center justify-center relative overflow-hidden bg-zinc-100 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/[0.05] group-hover:scale-105 transition-transform duration-500 ${
                        isPopular ? 'shadow-[0_0_30px_rgba(158,61,255,0.2)]' : ''
                      }`}
                    >
                      <IconComponent className={`w-6 h-6 relative z-10 ${isPopular ? 'text-[#0048ff] dark:text-white' : 'text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white'} transition-colors duration-500`} />
                    </div>

                    {plan.badge && (
                      <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-950 dark:bg-white/[0.05] border border-zinc-800 dark:border-white/10 backdrop-blur-md shadow-md relative overflow-hidden">
                        <Star className="w-3.5 h-3.5 text-[#c479ff] relative z-10 fill-[#c479ff]" />
                        <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-white relative z-10">
                          {plan.badge}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Plan Title & Desc */}
                  <div className="relative z-10 mb-6">
                    <h3 className="text-[28px] font-bold font-display text-zinc-950 dark:text-white tracking-tight leading-tight mb-3">
                      {plan.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed font-normal h-16 text-zinc-600 dark:text-[#A7A7B5]">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="relative z-10 flex items-baseline gap-2 mb-8 border-b border-zinc-200 dark:border-white/5 pb-8">
                    <span className="text-[44px] sm:text-[52px] font-extrabold font-display text-zinc-950 dark:text-white tracking-tighter leading-none flex items-start">
                      <span className="text-[26px] text-zinc-500 tracking-normal font-sans relative top-2 mr-1">₹</span>
                      {displayPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-zinc-500 text-[14px] font-sans font-medium uppercase tracking-wider">/ Mo</span>
                  </div>

                  {/* CTA Button */}
                  <button
                    id={`btn-pricing-${plan.id}`}
                    type="button"
                    onClick={() => {
                      document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`relative z-10 w-full group/btn py-4 rounded-[20px] text-[15px] font-bold flex items-center justify-center gap-2 transition-all duration-500 overflow-hidden cursor-pointer ${
                      isPopular
                        ? 'bg-gradient-to-r from-[#0048ff] to-[#c479ff] text-white shadow-[0_10px_30px_rgba(158,61,255,0.3)] hover:shadow-[0_20px_40px_rgba(158,61,255,0.5)] hover:scale-[1.02]'
                        : 'bg-zinc-900 dark:bg-white/[0.03] hover:bg-zinc-800 dark:hover:bg-white/[0.08] text-white border border-zinc-800 dark:border-white/10'
                    }`}
                  >
                    <span className="relative z-10">{plan.buttonText}</span>
                    <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>

                  {/* Features List */}
                  <div className="relative z-10 mt-8 flex-1">
                    <ul className="space-y-3.5">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                          <Check className="w-4 h-4 text-[#0048ff] dark:text-[#c479ff] shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.footerNote && (
                    <div className="relative z-10 mt-6 pt-4 border-t border-zinc-200 dark:border-white/10 text-xs text-zinc-500 dark:text-zinc-400">
                      {plan.footerNote}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </MobileHorizontalScroller>

        {/* Bottom Guarantee */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/85 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/10 max-w-2xl text-left">
            <div className="p-2 rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-[#9e3dff] dark:text-[#c479ff] shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <span className="text-zinc-950 dark:text-white font-semibold">No long-term lock-in contracts.</span>{' '}
              Flexible monthly plans with complete ownership of your creative and ad assets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
