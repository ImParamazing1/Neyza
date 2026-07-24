const fs = require('fs');
const content = fs.readFileSync('src/components/ServicesSection.tsx', 'utf8');

const targetStr = `                  {/* Content (Title & Desc) */}
                  <div className="relative z-10 mt-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:blur-md group-hover:-translate-y-4">
                    <div className="text-[11px] font-mono font-bold tracking-widest mb-3 text-white/30 transition-colors duration-500">
                      {svc.num} // SERVICE
                    </div>
                    <h3 className="text-[26px] sm:text-[28px] font-black font-display tracking-tight text-white leading-tight mb-3 transition-colors duration-500">
                      {svc.title}
                    </h3>
                    <p className="text-[#A7A7B5] text-[14px] leading-relaxed font-normal line-clamp-2 transition-colors duration-500">
                      {svc.desc}
                    </p>
                  </div>

                  {/* Hidden Features List that reveals on hover */}
                  <div className="absolute bottom-8 left-8 right-8 sm:bottom-10 sm:left-10 sm:right-10 z-10 opacity-0 translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto flex flex-col justify-end">
                    <div className="text-[12px] font-mono font-bold tracking-widest mb-4 text-white/80 uppercase">
                      What's Included
                    </div>
                    <ul className="space-y-3">
                      {svc.features?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-300 text-[13.5px] leading-snug">
                          <span className="opacity-100 text-[12px] mt-0.5 shadow-sm" style={{ color: svc.color, textShadow: \`0 0 10px \${svc.color}\` }}>✦</span>
                          <span className="">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>`;

const replaceStr = `                  {/* Content (Title & Desc) */}
                  <div className="relative z-10 mt-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:blur-md group-hover:-translate-y-4">
                    <div className="text-[11px] font-mono font-bold tracking-widest mb-3 text-white/30 transition-colors duration-500">
                      {svc.num} // SERVICE
                    </div>
                    <h3 className="text-[26px] sm:text-[28px] font-black font-display tracking-tight text-white leading-tight mb-3 transition-colors duration-500">
                      {svc.title}
                    </h3>
                    <p className="text-[#A7A7B5] text-[14px] leading-relaxed font-normal line-clamp-2 transition-colors duration-500">
                      {svc.desc}
                    </p>
                  </div>

                  {/* Hidden Features List that reveals on hover */}
                  <div className="absolute top-[100px] left-8 right-8 sm:left-10 sm:right-10 bottom-8 sm:bottom-10 z-10 opacity-0 translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto flex flex-col justify-end">
                    <div className="text-[14px] font-bold font-display tracking-widest mb-4 text-white/90 uppercase">
                      What's Included
                    </div>
                    <ul className="space-y-3">
                      {svc.features?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-200 text-[14px] leading-snug">
                          <span className="opacity-100 text-[12px] mt-0.5 shadow-sm" style={{ color: svc.color, textShadow: \`0 0 10px \${svc.color}\` }}>✦</span>
                          <span className="">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>`;

if (content.includes('className="relative z-10 mt-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:blur-md group-hover:-translate-y-4"')) {
    const updatedContent = content.replace(targetStr, replaceStr);
    fs.writeFileSync('src/components/ServicesSection.tsx', updatedContent);
    console.log("Replaced successfully!");
} else {
    console.log("Could not find string");
}
