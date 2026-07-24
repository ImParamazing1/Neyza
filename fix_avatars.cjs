const fs = require('fs');
let content = fs.readFileSync('src/components/Header.tsx', 'utf8');

const targetStr = `<div className="flex -space-x-2">
                                  {[1,2,3].map(i => (
                                    <div key={i} className="w-6 h-6 rounded-full border border-[#07070F] bg-zinc-800" />
                                  ))}
                                </div>`;

const replaceStr = `<div className="flex -space-x-2">
                                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-[#07070F] object-cover" alt="Team member" />
                                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-[#07070F] object-cover" alt="Team member" />
                                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-[#07070F] object-cover" alt="Team member" />
                                </div>`;

content = content.replace(targetStr, replaceStr);
fs.writeFileSync('src/components/Header.tsx', content);
