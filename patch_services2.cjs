const fs = require('fs');
let content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `                    <div className="pointer-events-auto -ml-4">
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

const replaceStr = `                    <div className="pointer-events-auto">
                      <LineSidebar 
                        items={svc.features}
                        accentColor={svc.color}
                        textColor="#d4d4d8"
                        showIndex={false}
                        markerLength={20}
                        markerGap={12}
                        maxShift={8}
                        itemGap={12}
                        fontSize={0.875}
                        className="!m-0"
                      />
                    </div>`;

if (content.includes(targetStr)) {
    content = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', content);
    console.log("Successfully replaced string");
} else {
    console.log("String not found");
}
