import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';
import { Check, Sparkles, Rocket, TrendingUp, Crown, Shield, ArrowRight, Star } from 'lucide-react';
import { BorderBeam } from './ui/border-beam';

export default function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      id: 'starter',
      name: 'Starter Plan',
      badge: null,
      description: 'Perfect for small businesses starting their online presence.',
      priceMonthly: 4999,
      priceYearly: 3999,
      buttonText: 'Get Started',
      icon: Rocket,
      iconBg: 'from-blue-600/20 to-indigo-600/20 text-blue-400 border-blue-500/20',
      features: [
        '12 Premium Social Media Posts',
        'Graphic Design',
        'Content Writing',
        'Instagram & Facebook Management',
        'Monthly Strategy Call',
        'Basic Brand Guidelines',
        'WhatsApp Support',
      ],
      isPopular: false,
    },
    {
      id: 'growth',
      name: 'Growth Plan',
      badge: 'MOST POPULAR',
      description: 'Perfect for businesses ready to scale and dominate the market.',
      priceMonthly: 9999,
      priceYearly: 7999,
      buttonText: 'Scale My Business',
      icon: TrendingUp,
      iconBg: 'from-purple-600/20 to-pink-600/20 text-purple-400 border-purple-500/20',
      features: [
        'Everything in Starter',
        'Meta Ads Management',
        'Google Business Profile Management',
        'Advanced Branding',
        'Reels & Video Editing',
        'Landing Page Design',
        'Monthly Analytics Report',
        'Performance Strategy',
        'Priority Support',
      ],
      isPopular: true,
      footerNote: 'Recommended for growing brands',
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      badge: null,
      description: 'For brands that demand complete and rapid digital growth.',
      priceMonthly: 24999,
      priceYearly: 19999,
      buttonText: 'Choose Premium',
      icon: Crown,
      iconBg: 'from-amber-600/20 to-orange-600/20 text-amber-400 border-amber-500/20',
      features: [
        'Everything in Growth',
        'Complete Brand Identity',
        'Website Design',
        'UI/UX Consultation',
        'SEO Foundation',
        'Content Strategy',
        'Unlimited Design Requests',
        'Dedicated Account Manager',
        'Weekly Growth Meetings',
        'Priority Response',
      ],
      isPopular: false,
    },
  ];

  return (
    <section id="pricing" className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      
      {/* 1. Extremely soft grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* 2. Soft luxury ambient glows behind heading and cards */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] -left-[10%] w-[450px] h-[450px] bg-[#0048ff]/3 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] -right-[10%] w-[500px] h-[500px] bg-[#D946EF]/3 rounded-full blur-[150px] pointer-events-none" />

      {/* Subtle floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-24 left-[15%] w-1 h-1 bg-zinc-400/30 dark:bg-white/20 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
        <div className="absolute top-[45%] right-[12%] w-1.5 h-1.5 bg-brand-purple/30 rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-32 left-[8%] w-1 h-1 bg-blue-500/30 rounded-full animate-ping" style={{ animationDuration: '5s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= HEADER SECTION ================= */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          
          {/* Glowing pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              <span className="text-xs font-semibold tracking-wider text-[#6366F1] animate-pulse">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                OUR PRICING PLAN
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[44px] sm:text-[60px] lg:text-[68px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white"
          >
            Scale Your Business <br />
            With the{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#A855F7] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent select-none drop-shadow-[0_0_20px_rgba(99,102,241,0.25)]">
              Right Plan
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-zinc-600 dark:text-zinc-400 font-sans text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Choose a pricing plan that fits your business stage. Whether you're starting out or scaling aggressively, <span className="text-zinc-950 dark:text-white font-semibold">NEYZA</span> has a solution designed for growth.
          </motion.p>

          {/* ================= BILLING TOGGLE ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-12 flex items-center justify-center gap-4 relative"
          >
            {/* Toggle Switch */}
            <div className="relative p-1.5 flex items-center bg-zinc-200/80 dark:bg-[#111118]/80 border border-zinc-300/80 dark:border-white/10 rounded-full backdrop-blur-md shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`relative px-8 py-2.5 text-[13px] font-sans font-semibold tracking-wide rounded-full z-10 transition-colors duration-300 ${
                  billingPeriod === 'monthly' ? 'text-white' : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-300'
                }`}
              >
                {billingPeriod === 'monthly' && (
                  <motion.div
                    layoutId="billingToggle"
                    className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#A855F7] rounded-full shadow-[0_2px_12px_rgba(99,102,241,0.5)] pointer-events-none -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">Monthly</span>
              </button>
              <button
                onClick={() => setBillingPeriod('yearly')}
                className={`relative px-8 py-2.5 text-[13px] font-sans font-semibold tracking-wide rounded-full z-10 transition-colors duration-300 ${
                  billingPeriod === 'yearly' ? 'text-white' : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-300'
                }`}
              >
                {billingPeriod === 'yearly' && (
                  <motion.div
                    layoutId="billingToggle"
                    className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#A855F7] rounded-full shadow-[0_2px_12px_rgba(99,102,241,0.5)] pointer-events-none -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">Yearly</span>
              </button>
            </div>

            {/* Save badge pointing at Yearly */}
            <div className="absolute left-[calc(50%+110px)] hidden sm:flex items-center gap-2">
              <svg className="w-8 h-8 text-[#9e3dff] dark:text-[#A855F7] fill-none" viewBox="0 0 34 32">
                <path
                  d="M1 31C10.5 31 22 25.5 28 16.5M28 16.5L20.5 14M28 16.5L31.5 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="flex flex-col items-start leading-none text-left">
                <span className="text-[11px] text-[#9e3dff] dark:text-[#A855F7] font-semibold tracking-wider">Save up to 20%</span>
                <span className="text-[10px] text-zinc-500 font-sans font-medium mt-0.5">Yearly Billing</span>
              </div>
            </div>

          </motion.div>

        </div>

        {/* ================= PRICING CARDS GRID ================= */}
        <MobileHorizontalScroller className="md:grid lg:grid-cols-3 md:gap-8 items-stretch mb-20 relative" mobileGap="gap-6" mobileItemWidth="w-[85vw] sm:w-[60vw]">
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
                transition={{
                  type: 'spring',
                  stiffness: 100,
                  damping: 20,
                  delay: index * 0.12,
                }}
                className={`relative flex flex-col p-[1.5px] rounded-[34px] overflow-visible group cursor-default transition-all duration-500 ease-out hover:-translate-y-[6px] hover:scale-[1.015] ${
                  isPopular 
                    ? 'lg:scale-[1.04] z-10 lg:-translate-y-2 hover:lg:scale-[1.055] hover:lg:-translate-y-3' 
                    : 'scale-100 z-0 hover:z-20'
                }`}
              >
                {/* Background glow radial pulse behind card */}
                <div 
                  className={`absolute -inset-10 rounded-full blur-[100px] opacity-0 group-hover:opacity-15 transition-opacity duration-700 pointer-events-none -z-10 ${
                    plan.id === 'starter' ? 'bg-[#3B82F6]' : 
                    plan.id === 'growth' ? 'bg-[#6366F1]' : 
                    'bg-[#A855F7]'
                  }`} 
                />

                {/* Outer Glass Highlight / Premium Frame */}
                <div className="absolute inset-0 rounded-[34px] bg-gradient-to-b from-white/30 via-white/5 to-transparent pointer-events-none" />
                <div className="absolute inset-0 rounded-[34px] shadow-[inset_0_2px_10px_rgba(255,255,255,0.3)] pointer-events-none" />
                
                {/* Border Beam Animation */}
                <div className="absolute inset-0 rounded-[34px] overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <BorderBeam duration={9} size={400} colorFrom="#3B82F6" colorVia="#6366F1" colorTo="#A855F7" />
                </div>
                
                {/* Inner Card Container */}
                <div className="relative flex flex-col flex-1 rounded-[32.5px] p-8 sm:p-10 transition-all duration-500 overflow-hidden bg-white dark:bg-[#0A0A0F] border border-zinc-200/90 dark:border-transparent shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] group-hover:shadow-[0_30px_70px_-20px_rgba(15,23,42,0.18)] dark:group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]">
                   
                   {/* Layer 2: Translucent glass and noise texture */}
                   <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
                   
                   {/* Layer 5: Top Purple-Blue Lighting & Dotted Texture */}
                   <div className="absolute top-0 inset-x-0 h-[60%] bg-gradient-to-b from-[#6366F1]/12 via-[#4F46E5]/4 dark:from-[#6366F1]/50 dark:via-[#4F46E5]/10 to-transparent pointer-events-none" />
                   <div className="absolute top-0 inset-x-0 h-[40%] bg-gradient-to-b from-[#A855F7]/10 dark:from-[#A855F7]/40 to-transparent pointer-events-none" />
                   
                   {/* Dotted grid texture */}
                   <div 
                      className="absolute top-0 inset-x-0 h-[50%] pointer-events-none mix-blend-overlay opacity-15 dark:opacity-40"
                      style={{
                        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px)',
                        backgroundSize: '12px 12px',
                        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 10%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 10%, transparent 100%)'
                      }}
                   />
                   
                   {/* Intense Top Edge Glow */}
                   <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#6366F1]/50 dark:via-white/60 to-transparent blur-[2px] pointer-events-none" />
                   <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9e3dff]/60 dark:via-white to-transparent pointer-events-none" />
                   
                   <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[250px] h-[50px] bg-[#A855F7]/20 dark:bg-[#A855F7]/50 blur-[30px] rounded-[100%] pointer-events-none" />
                   <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[150px] h-[30px] bg-white/40 blur-[20px] rounded-[100%] pointer-events-none" />
                   
                   {/* Bottom Purple Ambient Glow */}
                   <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[250px] h-[200px] bg-[#6366F1]/10 dark:bg-[#6366F1]/20 blur-[60px] rounded-full pointer-events-none group-hover:bg-[#6366F1]/20 dark:group-hover:bg-[#6366F1]/30 transition-colors duration-700" />
                   
                   {/* Dotted grid texture for bottom */}
                   <div 
                      className="absolute bottom-0 inset-x-0 h-[200px] pointer-events-none opacity-10 dark:opacity-20 mix-blend-overlay"
                      style={{
                        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px)',
                        backgroundSize: '12px 12px',
                        maskImage: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)'
                      }}
                   />

                   {/* Top Section */}
                   <div className="flex items-center relative z-10 mb-2 gap-2">
                     <IconComponent className="w-5 h-5 text-[#6366F1] dark:text-white/50 drop-shadow-[0_0_10px_rgba(99,102,241,0.2)] dark:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
                     <h3 className="text-[24px] font-bold font-sans text-zinc-950 dark:text-white tracking-tight leading-none mt-1">
                       {plan.name}
                     </h3>
                   </div>
                   
                   {/* Popular Badge */}
                   {plan.badge && (
                     <div className="absolute top-4 right-4 flex items-center justify-center gap-1 px-2 py-[2px] rounded-full bg-zinc-900 dark:bg-[#111118] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_15px_rgba(0,0,0,0.25)] overflow-hidden group-hover:border-white/20 transition-colors z-20 scale-[0.7] origin-top-right">
                       <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6]/10 to-[#A855F7]/10 pointer-events-none" />
                       <Star className="w-2.5 h-2.5 text-[#A855F7] relative z-10 fill-[#A855F7] drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                       <span className="text-[9px] font-sans font-semibold tracking-wider text-white relative z-10 whitespace-nowrap pt-[1px]">
                         {plan.badge}
                       </span>
                     </div>
                   )}
                   
                   {/* Plan Desc */}
                   <div className="relative z-10 mb-8 flex flex-col gap-1">
                     <p className="text-[16px] font-medium text-zinc-600 dark:text-[#A0A0C0] h-12 max-w-[280px]">
                       {plan.description}
                     </p>
                   </div>
                   
                   {/* Price */}
                   <div className="relative z-10 flex items-end gap-1 mb-10 h-[52px]">
                     <span className="text-[52px] font-bold font-sans text-zinc-950 dark:text-white tracking-tighter leading-none flex items-end">
                       <span className="text-[32px] text-zinc-800 dark:text-white/90 mr-1 mb-1">₹</span>
                       <AnimatePresence mode="popLayout" initial={false}>
                         <motion.span
                           key={displayPrice}
                           initial={{ opacity: 0, y: -20 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: 20 }}
                           transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                           className="inline-block"
                         >
                           {displayPrice.toLocaleString('en-IN')}
                         </motion.span>
                       </AnimatePresence>
                     </span>
                     <span className="text-zinc-500 dark:text-[#A0A0C0] text-[18px] font-medium font-sans mb-1.5 ml-1">/month</span>
                   </div>
                   
                   {/* CTA Button */}
                   <button
                     id={`btn-pricing-${plan.id}`}
                     onClick={() => { document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" }); }}
                     className="relative z-10 w-full h-[64px] group/btn rounded-[24px] text-[16px] font-[650] tracking-tight flex items-center justify-center gap-2.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white/90 dark:text-[#111118] dark:hover:bg-white backdrop-blur-md border border-zinc-800/20 dark:border-white/20 shadow-[0_12px_28px_-5px_rgba(15,23,42,0.22)] dark:shadow-[0_15px_30px_-5px_rgba(0,0,0,0.5),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_6px_rgba(0,0,0,0.1)] hover:-translate-y-1.5 hover:scale-[1.02] dark:hover:border-white/40 dark:hover:shadow-[0_25px_40px_-10px_rgba(0,0,0,0.7),inset_0_2px_4px_rgba(255,255,255,1),0_0_20px_rgba(59,130,246,0.15)] active:scale-98 cursor-pointer"
                   >
                     {/* Inner Top Highlight */}
                     <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 dark:via-white to-transparent opacity-80 pointer-events-none" />
                     
                     {/* Left Blue Reflection */}
                     <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-[#3B82F6]/15 to-transparent pointer-events-none group-hover/btn:from-[#3B82F6]/25 transition-colors duration-500" />
                     
                     {/* Right Purple Reflection */}
                     <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-[#A855F7]/15 to-transparent pointer-events-none group-hover/btn:from-[#A855F7]/25 transition-colors duration-500" />

                     {/* Glass effect and sweep on CTA */}
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/80 to-transparent -translate-x-[150%] group-hover/btn:translate-x-[150%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none" />
                     
                     <span className="relative z-10 pt-[1px]">{plan.buttonText}</span>
                     <ArrowRight className="w-4 h-4 text-white dark:text-[#111118] relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-[6px]" strokeWidth={2.5} />
                   </button>
                   
                   {/* What's Included */}
                   <div className="relative z-10 mt-10 flex-1">
                     <ul className="space-y-4">
                       {plan.features.map((feature, idx) => (
                         <li key={idx} className="flex items-start gap-4 text-[15px] text-zinc-700 hover:text-zinc-950 dark:text-[#A0A0C0] dark:hover:text-white transition-colors">
                           <div className="mt-[2px] flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center relative overflow-hidden bg-[#6366F1]/12 dark:bg-[#6366F1]/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:bg-[#6366F1]/20 dark:group-hover:bg-[#6366F1]/30 transition-all duration-500">
                             <Check className="w-3.5 h-3.5 text-[#7e22ce] dark:text-[#A855F7] relative z-10 transition-colors" strokeWidth={3} />
                           </div>
                           <span className="leading-[1.6] tracking-wide font-sans">{feature}</span>
                         </li>
                       ))}
                     </ul>
                   </div>
                   
                   {/* Extra Card Footer note for popular card */}
                   {plan.isPopular && plan.footerNote && (
                     <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-white/5 flex items-center justify-between">
                       <span className="text-[13px] text-zinc-500 dark:text-white/40 font-sans tracking-wide">{plan.footerNote}</span>
                     </div>
                   )}
                   
                </div>
              </motion.div>
            );
          })}
        </MobileHorizontalScroller>


        {/* ================= BOTTOM INFO BAR ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4.5 rounded-2xl bg-white/85 dark:bg-zinc-950/40 border border-zinc-200 dark:border-white/5 backdrop-blur-md shadow-[0_8px_32px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-2xl text-center sm:text-left">
            <div className="p-2 rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-brand-purple flex-shrink-0 hidden sm:block">
              <Shield className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
              <span className="text-zinc-950 dark:text-white font-semibold">No long-term contracts.</span> Cancel anytime. Upgrade whenever your business grows.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
