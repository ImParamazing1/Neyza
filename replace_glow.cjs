const fs = require('fs');
const content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `                <div 
                  className="w-full h-full relative rounded-[32px] overflow-hidden flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] border group-hover:border-transparent group-hover:shadow-[0_20px_80px_-20px_rgba(var(--hover-color-rgb),0.3)]"
                  style={{
                    backgroundColor: svc.isFeatured ? '#090915' : '#07070F',
                    borderColor: svc.isFeatured ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'
                  }}
                >
                  {/* Subtle Grid Background */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-30" />
                  
                  {/* Radial Gradient Hover Glow inside the card */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-screen"
                    style={{ background: \`radial-gradient(circle at 50% 0%, \${svc.color}15 0%, transparent 60%)\` }} 
                  />

                  {/* Premium Matte Edge Glow on hover */}
                  <div 
                    className="absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-screen"
                    style={{ 
                      boxShadow: \`inset 0 0 40px -10px \${svc.color}60, inset 0 0 10px -2px \${svc.color}80\`,
                      border: \`1px solid \${svc.color}40\`
                    }}
                  />`;

const replaceStr = `                <div 
                  className="w-full h-full relative rounded-[32px] flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_20px_80px_-20px_rgba(var(--hover-color-rgb),0.3)]"
                >
                  {/* Rotating Gradient Border Layer */}
                  <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                    <div 
                      className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite] opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                      style={{ background: \`conic-gradient(from 0deg at 50% 50%, transparent 0%, transparent 80%, \${svc.color} 100%)\` }}
                    />
                    {/* Subtle static border */}
                    <div className="absolute inset-0 rounded-[32px] border" style={{ borderColor: svc.isFeatured ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)' }} />
                  </div>
                  
                  {/* Inner Card Background */}
                  <div 
                    className="absolute inset-[1.5px] rounded-[30.5px] pointer-events-none transition-colors duration-700" 
                    style={{ backgroundColor: svc.isFeatured ? '#090915' : '#07070F' }} 
                  />

                  {/* Inner Content Wrapper */}
                  <div className="absolute inset-[1.5px] rounded-[30.5px] overflow-hidden pointer-events-none">
                    {/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
                    
                    {/* Radial Gradient Hover Glow inside the card */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-screen"
                      style={{ background: \`radial-gradient(circle at 50% 0%, \${svc.color}20 0%, transparent 60%)\` }} 
                    />
                    
                    {/* Premium Matte Edge Glow on hover */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-screen"
                      style={{ 
                        boxShadow: \`inset 0 0 40px -10px \${svc.color}60, inset 0 0 10px -2px \${svc.color}80\`,
                        border: \`1px solid \${svc.color}40\`
                      }}
                    />
                  </div>`;

if (content.includes('className="w-full h-full relative rounded-[32px] overflow-hidden flex flex-col')) {
    const updatedContent = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', updatedContent);
    console.log("Replaced successfully!");
} else {
    console.log("Could not find string");
}
