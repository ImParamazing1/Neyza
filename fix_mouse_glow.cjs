const fs = require('fs');
const content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `{/* Rotating Gradient Border Layer */}
                  <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                    <div 
                      className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:animate-[spin_4s_linear_infinite] group-hover:opacity-100 transition-opacity duration-700"
                      style={{ background: \`conic-gradient(from 0deg at 50% 50%, transparent 0%, transparent 80%, \${svc.color} 100%)\` }}
                    />
                    {/* Subtle static border */}
                    <div className="absolute inset-0 rounded-[32px] border" style={{ borderColor: svc.isFeatured ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)' }} />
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

const replaceStr = `{/* Mouse-following Gradient Border Layer */}
                  <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                    {/* Glow effect tracking mouse */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ 
                        background: \`radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), \${svc.color}, transparent 40%)\`
                      }}
                    />
                    {/* Subtle static border */}
                    <div className="absolute inset-0 rounded-[32px] border" style={{ borderColor: svc.isFeatured ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)' }} />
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
                  </div>`;

if (content.includes('{/* Rotating Gradient Border Layer */}')) {
    const updatedContent = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', updatedContent);
    console.log("Replaced successfully!");
} else {
    console.log("Could not find string");
}
