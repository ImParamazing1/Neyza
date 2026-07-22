const fs = require('fs');
const path = require('path');

const replacements = [
  { search: /#2f80ed/gi, replace: '#0048ff' },
  { search: /#2563FF/gi, replace: '#0048ff' },
  { search: /#1e50ff/gi, replace: '#0048ff' },
  { search: /rgba\(37,\s*99,\s*255/g, replace: 'rgba(0, 72, 255' },
  { search: /rgba\(47,\s*128,\s*237/g, replace: 'rgba(0, 72, 255' },
  
  { search: /#9b51e0/gi, replace: '#9e3dff' },
  { search: /#6D28FF/gi, replace: '#9e3dff' },
  { search: /rgba\(155,\s*81,\s*224/g, replace: 'rgba(158, 61, 255' },
  { search: /rgba\(109,\s*40,\s*255/g, replace: 'rgba(158, 61, 255' },

  { search: /#A855F7/gi, replace: '#c479ff' },
  { search: /rgba\(168,\s*85,\s*247/g, replace: 'rgba(196, 121, 255' },
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (/\.(tsx|ts|css|html)$/.test(file)) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let newContent = content;
      
      for (const { search, replace } of replacements) {
        newContent = newContent.replace(search, replace);
      }
      
      if (newContent !== content) {
        console.log(`Updated ${fullPath}`);
        fs.writeFileSync(fullPath, newContent, 'utf8');
      }
    }
  }
}

processDirectory('./src');
processDirectory('./public'); // just in case
