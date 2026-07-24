const fs = require('fs');
const content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetRegex = /<div \s*className="w-full h-full relative rounded-\[32px\] flex flex-col p-8 sm:p-10 transition-all duration-\[600ms\] ease-\[cubic-bezier\(0\.16,1,0\.3,1\)\] group-hover:shadow-\[0_20px_80px_-20px_rgba\(var\(--hover-color-rgb\),0\.3\)\]"/;

const replaceStr = `<div 
                  className="w-full h-full relative rounded-[32px] flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_20px_80px_-20px_rgba(var(--hover-color-rgb),0.3)]"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty('--mouse-x', \`\${x}px\`);
                    e.currentTarget.style.setProperty('--mouse-y', \`\${y}px\`);
                  }}`;

if (targetRegex.test(content)) {
  let newContent = content.replace(targetRegex, replaceStr);
  fs.writeFileSync('src/components/ServicesSection.tsx', newContent);
  console.log("Replaced wrapper!");
} else {
  console.log("Wrapper not found!");
}
