const fs = require('fs');
let content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `                <div 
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
                        background: \`radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), \${svc.color}, transparent 50%)\`
                      }}
                    />
                    {/* Subtle static border */}
                    <div className="absolute inset-0 rounded-[28px] border" style={{ borderColor: 'rgba(255,255,255,0.06)' }} />
                  </div>
                  
                  {/* Inner Card Background (acts as a mask to create the border glow) */}
                  <div 
                    className="absolute inset-[1px] rounded-[27px] pointer-events-none transition-colors duration-700 backdrop-blur-2xl" 
                    style={{ backgroundColor: svc.isFeatured ? 'rgba(10, 10, 15, 0.5)' : 'rgba(5, 5, 10, 0.4)' }} 
                  />

                  {/* Inner Content Wrapper */}
                  <div className="absolute inset-[1px] rounded-[27px] overflow-hidden pointer-events-none">
                    {/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
                    
                    {/* Very subtle noise overlay */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
                    
                    {/* Static Bottom-Right Glow (visible before hover) */}
                    <div 
                      className="absolute -bottom-20 -right-20 w-64 h-64 opacity-[0.12] group-hover:opacity-0 transition-opacity duration-700 blur-[80px] rounded-full"
                      style={{ backgroundColor: svc.color }}
                    />
                  </div>`;

const replaceStr = `                <div 
                  className="w-full h-full relative rounded-[28px] flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 bg-white/[0.01] backdrop-blur-2xl"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty('--mouse-x', \`\${x}px\`);
                    e.currentTarget.style.setProperty('--mouse-y', \`\${y}px\`);
                  }}
                  style={{
                    backgroundColor: svc.isFeatured ? 'rgba(12, 12, 18, 0.4)' : 'rgba(8, 8, 12, 0.3)'
                  }}
                >
                  {/* Outer Hover Shadow */}
                  <div 
                    className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10"
                    style={{ boxShadow: \`0 30px 100px -30px \${svc.color}50\` }}
                  />

                  {/* 1px Inner Gradient Border via Mask-Image Trick */}
                  <div 
                    className="absolute inset-0 rounded-[28px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-[1px]"
                    style={{
                      background: \`radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), \${svc.color}ff, transparent 40%)\`,
                      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      maskComposite: 'exclude'
                    }}
                  />
                  
                  {/* Subtle Static Border */}
                  <div className="absolute inset-0 rounded-[28px] pointer-events-none border border-white/[0.06] transition-colors duration-500 group-hover:border-transparent" />

                  {/* Inner Content Wrapper */}
                  <div className="absolute inset-0 rounded-[28px] overflow-hidden pointer-events-none">
                    {/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
                    
                    {/* Subtle noise overlay */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
                    
                    {/* Premium Ambient Background Glow (Always present but intensifies slightly on hover) */}
                    <div 
                      className="absolute -bottom-20 -right-20 w-64 h-64 opacity-20 group-hover:opacity-[0.25] transition-opacity duration-700 blur-[80px] rounded-full"
                      style={{ backgroundColor: svc.color }}
                    />
                    
                    {/* Removed Inner Hover Radial Glow as requested */}
                  </div>`;

if (content.includes(targetStr)) {
    content = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', content);
    console.log("Successfully replaced string");
} else {
    console.log("String not found");
}
