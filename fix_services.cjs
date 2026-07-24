const fs = require('fs');
const content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty('--mouse-x', 'w-14 h-14 rounded-[18px] flex items-center justify-center relative overflow-hidden transition-transform duration-500 group-hover:scale-105 bg-white/[0.02] border border-white/[0.05]'}>
                        <Icon className="w-6 h-6 relative z-10 text-zinc-400 group-hover:text-white transition-colors duration-500" />
                        
                      </div>`;

const replaceStr = `                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty('--mouse-x', \`\${x}px\`);
                    e.currentTarget.style.setProperty('--mouse-y', \`\${y}px\`);
                  }}
                >
                  {/* Mouse-following Gradient Border Layer */}
                  <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                    {/* Glow effect tracking mouse */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ 
                        background: \`radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), \${svc.color}, transparent 40%)\`
                      }}
                    />
                    {/* Subtle static border */}
                    <div className="absolute inset-0 rounded-[32px] border" style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                  </div>
                  
                  {/* Inner Card Background (acts as a mask to create the border glow) */}
                  <div 
                    className="absolute inset-[1.5px] rounded-[30.5px] pointer-events-none transition-colors duration-700" 
                    style={{ backgroundColor: svc.isFeatured ? '#090915' : '#07070F' }} 
                  />

                  {/* Inner Content Wrapper */}
                  <div className="absolute inset-[1.5px] rounded-[30.5px] overflow-hidden pointer-events-none">
                    {/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
                    
                    {/* Mouse-following Radial Gradient Hover Glow inside the card */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen"
                      style={{ background: \`radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), \${svc.color}15, transparent 40%)\` }} 
                    />
                    
                    {/* Premium Matte Edge Glow on hover */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen"
                      style={{ 
                        boxShadow: \`inset 0 0 40px -10px \${svc.color}60, inset 0 0 10px -2px \${svc.color}80\`,
                      }}
                    />
                  </div>

                  {/* Top Header Row */}
                  <div className="flex justify-between items-start relative z-10 mb-auto">
                    <div className="flex items-center gap-4">
                      {/* Icon Container with subtle scale on hover */}
                      <div className="w-14 h-14 rounded-[18px] flex items-center justify-center relative overflow-hidden transition-transform duration-500 group-hover:scale-105 bg-white/[0.02] border border-white/[0.05]">
                        <Icon className="w-6 h-6 relative z-10 text-zinc-400 group-hover:text-white transition-colors duration-500" />
                      </div>`;

if (content.includes('const rect = e.currentTarget.getBoundingClientRect();')) {
    const updatedContent = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', updatedContent);
    console.log("Replaced successfully!");
} else {
    console.log("Could not find string");
}
