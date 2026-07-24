const fs = require('fs');
let content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

// Replace icon container
content = content.replace(
  /\`\$\{.*?svc\.isFeatured \? 'bg-white\/10 backdrop-blur-md border border-white\/20' : 'bg-white\/\[0\.02\] border border-white\/\[0\.05\]'.*?\}\`/s,
  "'w-14 h-14 rounded-[18px] flex items-center justify-center relative overflow-hidden transition-transform duration-500 group-hover:scale-105 bg-white/[0.02] border border-white/[0.05]'"
);

// Replace icon class
content = content.replace(
  /<Icon className=\{\`w-6 h-6 relative z-10 \$\{svc\.isFeatured \? 'text-white' : 'text-zinc-400 group-hover:text-white transition-colors duration-500'\}\`\} \/>/,
  '<Icon className="w-6 h-6 relative z-10 text-zinc-400 group-hover:text-white transition-colors duration-500" />'
);

fs.writeFileSync('src/components/ServicesSection.tsx', content);
console.log("Fixed featured icon styling.");
