const fs = require('fs');
let content = fs.readFileSync('src/components/PricingSection.tsx', 'utf8');

if (!content.includes('import { Star }')) {
    content = content.replace("Crown, Shield, ArrowRight } from 'lucide-react';", "Crown, Shield, ArrowRight, Star } from 'lucide-react';");
}

const targetStart = "        {/* ================= PRICING CARDS GRID ================= */}";
const targetEnd = "        </MobileHorizontalScroller>";

const startIndex = content.indexOf(targetStart);
const endIndex = content.indexOf(targetEnd, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
    const replaceStr = `        {/* ================= PRICING CARDS GRID ================= */}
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
                className={\`relative flex flex-col p-[1px] rounded-[32px] overflow-visible group \${
                  isPopular 
                    ? 'lg:scale-[1.08] z-10 lg:-translate-y-2' 
                    : 'scale-100 z-0 hover:z-10'
                }\`}
              >
                {/* Outer Glow / Border gradient for popular */}
                {isPopular ? (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0048ff] via-[#9e3dff] to-[#c479ff] rounded-[32px] opacity-100" />
                    <div className="absolute -inset-[2px] bg-gradient-to-br from-[#0048ff] via-[#9e3dff] to-[#c479ff] rounded-[34px] opacity-30 blur-sm pointer-events-none" />
                    <div className="absolute -inset-[15px] bg-gradient-to-br from-[#0048ff] via-[#9e3dff] to-[#c479ff] rounded-[45px] opacity-20 blur-xl pointer-events-none" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-white/0 rounded-[32px] opacity-100 group-hover:opacity-60 transition-opacity duration-500" />
                )}
                
                {/* Popular card subtle inner gradient border effect */}
                {isPopular && (
                  <div className="absolute inset-0 overflow-hidden rounded-[32px]">
                     <div className="absolute inset-[-100%] bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1500ms] ease-in-out pointer-events-none rotate-45" />
                  </div>
                )}
                
                <div className={\`relative flex flex-col flex-1 rounded-[31px] p-8 sm:p-10 transition-all duration-500 overflow-hidden \${
                  isPopular 
                    ? 'bg-[#090915] backdrop-blur-3xl shadow-[inset_0_0_80px_rgba(158,61,255,0.05)]' 
                    : 'bg-[#05050A]/95 backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_25px_80px_-20px_rgba(0,72,255,0.1)] group-hover:bg-[#070710]/95'
                }\`}>
                   {/* Background ambient glow inside the card */}
                   <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
                   
                   {isPopular && (
                     <>
                       {/* Floating Orbs in popular card */}
                       <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#0048ff]/20 blur-[80px] rounded-full pointer-events-none" />
                       <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-[#c479ff]/20 blur-[80px] rounded-full pointer-events-none" />
                     </>
                   )}
                   
                   {/* Top Section */}
                   <div className="flex justify-between items-start relative z-10 mb-8">
                     <div className={\`w-14 h-14 rounded-[18px] flex items-center justify-center relative overflow-hidden bg-white/[0.02] border border-white/[0.05] group-hover:scale-105 transition-transform duration-500 \${isPopular ? 'shadow-[0_0_30px_rgba(158,61,255,0.2)] border-white/10' : ''}\`}>
                       <IconComponent className={\`w-6 h-6 relative z-10 \${isPopular ? 'text-white' : 'text-zinc-400 group-hover:text-white'} transition-colors duration-500\`} />
                       {isPopular && <div className="absolute inset-0 bg-gradient-to-br from-[#0048ff]/20 to-[#c479ff]/20" />}
                     </div>
                     
                     {/* Popular Badge */}
                     {plan.badge && (
                       <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)] relative overflow-hidden">
                         <div className="absolute inset-0 bg-gradient-to-r from-[#0048ff]/20 to-[#c479ff]/20 pointer-events-none" />
                         <Star className="w-3.5 h-3.5 text-[#c479ff] relative z-10 fill-[#c479ff]" />
                         <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-white relative z-10">
                           {plan.badge}
                         </span>
                       </div>
                     )}
                   </div>
                   
                   {/* Plan Title & Desc */}
                   <div className="relative z-10 mb-6">
                     <h3 className="text-[28px] font-bold font-display text-white tracking-tight leading-tight mb-3">
                       {plan.name}
                     </h3>
                     <p className={\`text-[15px] leading-relaxed font-normal h-16 \${isPopular ? 'text-[#A7A7B5]' : 'text-[#888896]'}\`}>
                       {plan.description}
                     </p>
                   </div>
                   
                   {/* Price */}
                   <div className="relative z-10 flex items-baseline gap-2 mb-8 border-b border-white/5 pb-8">
                     <span className="text-[44px] sm:text-[56px] font-extrabold font-display text-white tracking-tighter leading-none flex items-start">
                       <span className="text-[28px] text-zinc-500 tracking-normal font-sans relative top-2 mr-1">₹</span>
                       {displayPrice.toLocaleString('en-IN')}
                     </span>
                     <span className="text-zinc-500 text-[14px] font-sans font-medium uppercase tracking-wider">/ Mo</span>
                   </div>
                   
                   {/* CTA Button */}
                   <button
                     id={\`btn-pricing-\${plan.id}\`}
                     onClick={() => { document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" }); }}
                     className={\`relative z-10 w-full group/btn py-4 sm:py-4.5 rounded-[20px] text-[15px] font-bold flex items-center justify-center gap-2 transition-all duration-500 overflow-hidden \${
                       isPopular
                         ? 'bg-gradient-to-r from-[#0048ff] to-[#c479ff] text-white shadow-[0_10px_30px_rgba(158,61,255,0.3)] hover:shadow-[0_20px_40px_rgba(158,61,255,0.5)] hover:scale-[1.02]'
                         : 'bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/10 hover:border-white/20'
                     }\`}
                   >
                     <span className="relative z-10 transition-transform duration-300">{plan.buttonText}</span>
                     <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1" />
                     {/* Subtle inner hover glow for popular */}
                     {isPopular && (
                       <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 pointer-events-none" />
                     )}
                   </button>
                   
                   {/* What's Included */}
                   <div className="relative z-10 mt-10 flex-1">
                     <div className="text-[11px] font-mono font-bold tracking-[0.15em] text-[#888896] uppercase mb-6 flex items-center gap-3">
                       Included
                       <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                     </div>
                     <ul className="space-y-4">
                       {plan.features.map((feature, idx) => (
                         <li key={idx} className="flex items-start gap-3.5 text-[14px] text-zinc-300">
                           <div className={\`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center border \${isPopular ? 'bg-[#c479ff]/10 border-[#c479ff]/30 shadow-[0_0_10px_rgba(158,61,255,0.2)]' : 'bg-white/5 border-white/10'}\`}>
                             <Check className={\`w-3 h-3 \${isPopular ? 'text-[#c479ff]' : 'text-zinc-500'}\`} />
                           </div>
                           <span className="leading-snug text-white/90">{feature}</span>
                         </li>
                       ))}
                     </ul>
                   </div>
                   
                   {/* Extra Card Footer note for popular card */}
                   {plan.isPopular && plan.footerNote && (
                     <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                       <span className="text-xs text-zinc-500 font-sans font-medium tracking-wide">{plan.footerNote}</span>
                     </div>
                   )}
                   
                </div>
              </motion.div>
            );
          })}
`;
    content = content.substring(0, startIndex) + replaceStr + content.substring(endIndex);
    fs.writeFileSync('src/components/PricingSection.tsx', content);
    console.log("Successfully replaced string");
} else {
    console.log("String not found");
}
