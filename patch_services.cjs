const fs = require('fs');
let content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

// Add import
if (!content.includes("import LineSidebar")) {
    content = content.replace("import { MobileHorizontalScroller } from './MobileHorizontalScroller';", "import { MobileHorizontalScroller } from './MobileHorizontalScroller';\nimport LineSidebar from './LineSidebar';");
}

const targetStr = `                    <ul className="space-y-3">
                      {svc.features?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-200 text-[14px] leading-snug">
                          <span className="opacity-100 text-[12px] mt-0.5 shadow-sm" style={{ color: svc.color, textShadow: \`0 0 10px \${svc.color}\` }}>✦</span>
                          <span className="">{feature}</span>
                        </li>
                      ))}
                    </ul>`;

const replaceStr = `                    <div className="pointer-events-auto -ml-4">
                      <LineSidebar 
                        items={svc.features}
                        accentColor={svc.color}
                        textColor="#d4d4d8"
                        showIndex={false}
                        markerLength={24}
                        maxShift={12}
                        itemGap={12}
                        fontSize={0.875}
                      />
                    </div>`;

if (content.includes(targetStr)) {
    content = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', content);
    console.log("Successfully replaced string");
} else {
    console.log("String not found");
}
