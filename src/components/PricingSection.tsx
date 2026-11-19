import React from 'react';
import { motion } from 'motion/react';
import { Check, Rocket, TrendingUp, Crown, Shield, ArrowRight, Star } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

export default function PricingSection() {
  const { openEnquiry } = useEnquiry();

  const plans = [
    {
      id: 'starter',
      name: 'Starter Plan',
      badge: null,
      description: 'For small businesses building consistent social media output each month.',
      priceMonthly: 4999,
      buttonText: 'Discuss Your Project',
      icon: Rocket,
      monthlyFeatures: [
        '12 Social Media Posts per month',
        'Graphic Design & Content Writing',
        'Instagram & Facebook Account Management',
        'Monthly Strategy Call & WhatsApp Support',
      ],
      oneTimeDeliverables: [
        'Basic Brand Guidelines & Starter Templates (on kickoff)',
      ],
      isPopular: false,
    },
    {
      id: 'growth',
      name: 'Growth Plan',
      badge: 'MOST POPULAR',
      description: 'For growing businesses combining regular content with Meta Ads and local visibility.',
      priceMonthly: 9999,
      buttonText: 'Discuss Your Project',
      icon: TrendingUp,
      monthlyFeatures: [
        'Everything in Starter',
        'Meta Ads Campaign Management (ad spend billed directly)',
        'Google Business Profile Management',
        'Reels & Short-Form Video Editing',
        'Monthly Performance Report & Priority Support',
      ],
      oneTimeDeliverables: [
        'Landing Page Design & Branding Refresh (scoped at kickoff)',
      ],
      isPopular: true,
      footerNote: 'Ideal for active service and retail businesses',
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      badge: null,
      description: 'For teams wanting full creative direction, website build support, and dedicated weekly syncs.',
      priceMonthly: 24999,
      buttonText: 'Discuss Your Project',
      icon: Crown,
      monthlyFeatures: [
        'Everything in Growth',
        'Expanded Creative & Campaign Production (scoped monthly)',
        'Content Strategy & Weekly Growth Meetings',
        'Dedicated Point of Contact',
      ],
      oneTimeDeliverables: [
        'Complete Brand Identity System',
        'Custom Website Design & On-Page SEO Foundation',
      ],
      isPopular: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-20 lg:py-28 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      {/* Background texture and subtle glows */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex mb-5"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wider text-[#6366F1]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                MONTHLY RETAINER PLANS
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white"
          >
            Transparent pricing for{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text text-transparent">
              every stage.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-4 text-zinc-600 dark:text-zinc-400 font-sans text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Straightforward monthly retainers with ongoing support separated clearly from one-time setup deliverables. Need only a standalone website or branding package? Ask for a custom one-time quote.
          </motion.p>
        </div>

        {/* Vertically stacked on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-12">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            const isPopular = plan.isPopular;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col rounded-[28px] p-6 sm:p-8 bg-white dark:bg-[#0A0A0F] border transition-all duration-300 ${
                  isPopular
                    ? 'border-[#9e3dff]/60 dark:border-[#9e3dff]/50 shadow-[0_20px_60px_rgba(158,61,255,0.12)] lg:-translate-y-2'
                    : 'border-zinc-200 dark:border-white/10 shadow-sm'
                }`}
              >
                {/* Plan Header */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[#0048ff] dark:text-[#93C5FD]">
                      <IconComponent className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-zinc-950 dark:text-white tracking-tight">
                      {plan.name}
                    </h3>
                  </div>

                  {plan.badge && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-950 dark:bg-white/10 border border-white/15 text-[10px] font-bold tracking-wider text-white uppercase shrink-0">
                      <Star className="w-3 h-3 text-[#c479ff] fill-[#c479ff]" />
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed min-h-[44px]">
                  {plan.description}
                </p>

                {/* Monthly Price */}
                <div className="flex items-baseline gap-1.5 my-6">
                  <span className="text-4xl sm:text-[46px] font-bold font-display text-zinc-950 dark:text-white tracking-tight">
                    <span className="text-2xl sm:text-3xl mr-0.5 font-sans">₹</span>
                    {plan.priceMonthly.toLocaleString('en-IN')}
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400 text-base font-medium">/month</span>
                </div>

                {/* Primary Plan CTA */}
                <button
                  id={`btn-pricing-${plan.id}`}
                  type="button"
                  onClick={() => {
                    trackEvent('plan_select', { plan: plan.id, price_inr: plan.priceMonthly });
                    openEnquiry({ preselectedPlan: plan.id, source: `pricing_${plan.id}` });
                  }}
                  className={`w-full h-[52px] rounded-full text-sm sm:text-[15px] font-bold tracking-tight flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                    isPopular
                      ? 'bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white shadow-[0_10px_25px_rgba(0,72,255,0.28)] hover:opacity-95'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200'
                  }`}
                >
                  <span>{plan.buttonText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Monthly Ongoing Scope */}
                <div className="mt-7 flex-1 space-y-6">
                  <div>
                    <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-zinc-500 dark:text-zinc-400 mb-3">
                      Included Monthly
                    </div>
                    <ul className="space-y-2.5">
                      {plan.monthlyFeatures.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                          <Check className="w-4 h-4 text-[#0048ff] dark:text-[#93C5FD] shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* One-Time / Setup Deliverables */}
                  <div className="pt-4 border-t border-zinc-200/80 dark:border-white/10">
                    <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#9e3dff] dark:text-[#c479ff] mb-3">
                      One-Time / Setup Deliverables
                    </div>
                    <ul className="space-y-2.5">
                      {plan.oneTimeDeliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                          <Check className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff] shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {plan.isPopular && plan.footerNote && (
                  <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-white/10 text-xs text-zinc-500 dark:text-zinc-400">
                    {plan.footerNote}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Clear Terms Note */}
        <div className="flex justify-center">
          <div className="inline-flex items-start sm:items-center gap-3 px-6 py-4 rounded-2xl bg-white/85 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/10 max-w-2xl text-left">
            <div className="p-2 rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-[#9e3dff] dark:text-[#c479ff] shrink-0 hidden sm:block">
              <Shield className="w-4 h-4" />
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <span className="text-zinc-950 dark:text-white font-semibold">No long-term lock-in contracts.</span>{' '}
              Final scope and deliverables are confirmed in your proposal. Paid ad budgets go directly to Meta or Google.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
