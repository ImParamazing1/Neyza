const fs = require('fs');
let content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `                    {/* Premium Ambient Background Glow (Always present but intensifies slightly on hover) */}
                    <div 
                      className="absolute -bottom-20 -right-20 w-64 h-64 opacity-20 group-hover:opacity-[0.25] transition-opacity duration-700 blur-[80px] rounded-full"
                      style={{ backgroundColor: svc.color }}
                    />
                    
                    {/* Removed Inner Hover Radial Glow as requested */}`;

const replaceStr = `                    {/* Premium Ambient Background Glow (Always present but intensifies slightly on hover) */}
                    <div 
                      className="absolute -bottom-20 -right-20 w-80 h-80 opacity-30 group-hover:opacity-[0.45] transition-opacity duration-700 blur-[100px] rounded-full"
                      style={{ backgroundColor: svc.color }}
                    />
                    
                    {/* Inner Hover Radial Glow (Restored with subtle intensity) */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-screen"
                      style={{ 
                        background: \`radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), \${svc.color}25, transparent 45%)\`
                      }}
                    />`;

if (content.includes(targetStr)) {
    content = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', content);
    console.log("Successfully replaced string");
} else {
    console.log("String not found");
}
