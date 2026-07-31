const fs = require('fs');
let content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

// The replacement script will fix the shadow issue, remove inner glow, and enhance the design
const target = `<div 
                  className="w-full h-full relative rounded-[32px] flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_20px_80px_-20px_rgba(var(--hover-color-rgb),0.3)]"`;

let startIndex = content.indexOf(target);
if (startIndex !== -1) {
    let endIndex = content.indexOf('{/* Hidden Features List that reveals on hover */}');
    
    if (endIndex !== -1) {
        console.log("Found both indexes. Length:", endIndex - startIndex);
        
        const replaceStr = `<div 
                  className="w-full h-full relative rounded-[28px] flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty('--mouse-x', \`\${x}px\`);
                    e.currentTarget.style.setProperty('--mouse-y', \`\${y}px\`);
                  }}
                  style={{
                    boxShadow: \`0 20px 80px -20px \${svc.color}00\`
                  }}
                >
                  {/* Hover Outer Shadow Injection */}
                  <div 
                    className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10"
                    style={{ boxShadow: \`0 30px 100px -30px \${svc.color}60\` }}
                  />

                  {/* Mouse-following Gradient Border Layer */}
                  <div className="absolute inset-0 rounded-[28px] overflow-hidden pointer-events-none">
                    {/* Glow effect tracking mouse */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ 
                        background: \`radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), \${svc.color}, transparent 40%)\`
                      }}
                    />
                    {/* Subtle static border */}
                    <div className="absolute inset-0 rounded-[28px] border" style={{ borderColor: 'rgba(255,255,255,0.06)' }} />
                  </div>
                  
                  {/* Inner Card Background (acts as a mask to create the border glow) */}
                  <div 
                    className="absolute inset-[1px] rounded-[27px] pointer-events-none transition-colors duration-700" 
                    style={{ backgroundColor: svc.isFeatured ? '#050505' : '#030303' }} 
                  />

                  {/* Inner Content Wrapper */}
                  <div className="absolute inset-[1px] rounded-[27px] overflow-hidden pointer-events-none">
                    {/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
                    
                    {/* Very subtle noise overlay */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
                    
                    {/* Static Bottom-Right Glow (visible before hover) */}
                    <div 
                      className="absolute -bottom-20 -right-20 w-64 h-64 opacity-[0.12] group-hover:opacity-[0.05] transition-opacity duration-700 blur-[80px] rounded-full"
                      style={{ backgroundColor: svc.color }}
                    />
                  </div>

                  {/* Top Header Row */}
                  <div className="flex justify-between items-start relative z-10 mb-auto">
                    <div className="flex items-center gap-4">
                      {/* Icon Container */}
                      <div className="w-12 h-12 rounded-[14px] flex items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:scale-105 bg-white/[0.02] border border-white/[0.04]">
                        <Icon className="w-5 h-5 relative z-10 text-zinc-400 group-hover:text-white transition-colors duration-500" />
                      </div>
                      
                      <div className="flex flex-col">
                        <span className={\`text-[9px] font-mono font-extrabold tracking-[0.2em] uppercase \${svc.isFeatured ? 'text-white/60' : 'text-zinc-600'}\`}>
                          {svc.isFeatured ? 'POPULAR' : 'SERVICE'}
                        </span>
                        <span className="text-[11px] font-bold tracking-[0.05em] text-zinc-300 uppercase mt-0.5">
                          {svc.tag}
                        </span>
                      </div>
                    </div>
                    
                    {/* Animated Arrow Button */}
                    <div className="w-10 h-10 rounded-full border border-white/5 bg-white/[0.01] flex items-center justify-center text-zinc-500 transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:rotate-45 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                    </div>
                  </div>
                  
                  {/* Content (Title & Desc) */}
                  <div className="relative z-10 mt-auto transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:blur-md group-hover:-translate-y-4">
                    <div className="text-[10px] font-mono font-bold tracking-[0.15em] mb-4 text-white/30 transition-colors duration-500">
                      {svc.num} <span className="mx-2 opacity-40">//</span> SERVICE
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] font-bold font-display tracking-tight text-white leading-[1.1] mb-3 transition-colors duration-500">
                      {svc.title}
                    </h3>
                    <p className="text-[#888896] text-[14px] leading-[1.6] font-normal line-clamp-2 transition-colors duration-500">
                      {svc.desc}
                    </p>
                  </div>
                  
                  `;
                  
        content = content.substring(0, startIndex) + replaceStr + content.substring(endIndex);
        fs.writeFileSync('src/components/ServicesSection.tsx', content);
        console.log("Successfully replaced string");
    } else {
        console.log("End index not found");
    }
} else {
    console.log("Start index not found");
}
