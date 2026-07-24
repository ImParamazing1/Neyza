const fs = require('fs');
let content = fs.readFileSync('src/components/Header.tsx', 'utf8');

content = content.replace(
  'className="relative bg-[#07070F]/90 backdrop-blur-2xl border border-white/10 rounded-[28px] shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] overflow-hidden"',
  'className="relative bg-[#07070F]/98 backdrop-blur-3xl border border-white/10 rounded-[28px] shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] overflow-hidden"'
);

fs.writeFileSync('src/components/Header.tsx', content);
console.log("Replaced dropdown background!");
