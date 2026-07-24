const fs = require('fs');
let content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `{/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />`;

const replaceStr = `{/* Subtle Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
                    
                    {/* Static Bottom-Right Glow (visible before hover) */}
                    <div 
                      className="absolute -bottom-20 -right-20 w-64 h-64 opacity-20 group-hover:opacity-0 transition-opacity duration-500 blur-3xl rounded-full"
                      style={{ backgroundColor: svc.color }}
                    />`;

content = content.replace(targetStr, replaceStr);
fs.writeFileSync('src/components/ServicesSection.tsx', content);
console.log("Added bottom-right glow");
