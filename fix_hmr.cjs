const fs = require('fs');
let content = fs.readFileSync('vite.config.ts', 'utf8');

const regex = /\/\/\s*HMR is disabled.*?hmr:\s*process\.env\.DISABLE_HMR !== 'true',/s;

content = content.replace(regex, `// Configure HMR robustly for Cloud Run environment
      hmr: {
        clientPort: 443,
        protocol: 'wss',
      },`);

fs.writeFileSync('vite.config.ts', content);
console.log("Updated vite.config.ts");
