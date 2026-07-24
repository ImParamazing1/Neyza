const fs = require('fs');
const content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `                    <div 
                      className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite] opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                      style={{ background: \`conic-gradient(from 0deg at 50% 50%, transparent 0%, transparent 80%, \${svc.color} 100%)\` }}
                    />`;

const replaceStr = `                    <div 
                      className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:animate-[spin_4s_linear_infinite] group-hover:opacity-100 transition-opacity duration-700"
                      style={{ background: \`conic-gradient(from 0deg at 50% 50%, transparent 0%, transparent 80%, \${svc.color} 100%)\` }}
                    />`;

if (content.includes('animate-[spin_4s_linear_infinite]')) {
    const updatedContent = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', updatedContent);
    console.log("Replaced successfully!");
} else {
    console.log("Could not find string");
}
