const fs = require('fs');
let content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

// 1. Remove the rotating dashed border around the featured icon
content = content.replace(
  /\{svc\.isFeatured && \(\s*<motion\.div className="absolute inset-1 rounded-\[12px\] border border-dashed border-white\/30 pointer-events-none" animate=\{\{ rotate: 360 \}\} transition=\{\{ duration: 15, repeat: Infinity, ease: "linear" \}\} \/>\s*\)\}/g,
  ''
);

// 2. Make the static border the same for both featured and normal cards
content = content.replace(
  /borderColor: svc\.isFeatured \? 'rgba\(255,255,255,0\.2\)' : 'rgba\(255,255,255,0\.1\)'/g,
  "borderColor: 'rgba(255,255,255,0.1)'"
);

fs.writeFileSync('src/components/ServicesSection.tsx', content);
console.log("Fixed featured card styling.");
