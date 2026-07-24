const fs = require('fs');
const content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const newContent = `
                  {/* Premium Matte Edge Glow on hover */}
                  <div 
                    className="absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-screen"
                    style={{ 
                      boxShadow: \`inset 0 0 40px -10px \${svc.color}60, inset 0 0 10px -2px \${svc.color}80\`,
                      border: \`1px solid \${svc.color}40\`
                    }}
                  />
`;

const startIndex = content.indexOf('{/* Gradient Border for hover */}');
const endIndex = content.indexOf('{/* Top Header Row */}');

if (startIndex !== -1 && endIndex !== -1) {
    const updatedContent = content.substring(0, startIndex) + newContent + content.substring(endIndex);
    fs.writeFileSync('src/components/ServicesSection.tsx', updatedContent);
    console.log("Replaced successfully!");
} else {
    console.log("Could not find boundaries.");
}
