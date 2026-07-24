const fs = require('fs');
const content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = \`className="w-full h-full relative rounded-[32px] overflow-hidden flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] border group-hover:border-transparent group-hover:shadow-[0_20px_80px_-20px_rgba(var(--hover-color-rgb),0.3)]"
                  style={{
                    backgroundColor: svc.isFeatured ? '#090915' : '#07070F',
                    borderColor: svc.isFeatured ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.2)'
                  }}\`;

const replaceStr = \`className={\\\`w-full h-full relative rounded-[32px] overflow-hidden flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] border group-hover:border-transparent group-hover:shadow-[0_20px_80px_-20px_rgba(var(--hover-color-rgb),0.3)] \\\${svc.isFeatured ? 'border-white/20' : 'border-white/10'}\\\`}
                  style={{
                    backgroundColor: svc.isFeatured ? '#090915' : '#07070F',
                  }}\`;

const updatedContent = content.replace(targetStr, replaceStr);

fs.writeFileSync('src/components/ServicesSection.tsx', updatedContent);
