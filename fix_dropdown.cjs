const fs = require('fs');
let content = fs.readFileSync('src/components/Header.tsx', 'utf8');

const startIdx = content.indexOf('{/* Dropdown Menu for Services */}');
const endIdx = content.indexOf('</AnimatePresence>\n                )}');

if (startIdx !== -1 && endIdx !== -1) {
  const finalEnd = endIdx + '</AnimatePresence>\n                )}'.length;
  
  const replaceStr = `{/* Dropdown Menu for Services */}
                {item.label === 'Services' && (
                  <AnimatePresence>
                    {isServicesHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-[700px] z-50"
                      >
                        <div className="relative bg-[#07070F]/90 backdrop-blur-2xl border border-white/10 rounded-[28px] shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] overflow-hidden">
                          {/* Inner glow effect */}
                          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50" />
                          
                          <div className="p-6 grid grid-cols-2 gap-2 relative z-10">
                            {Object.values(servicesData).map((service) => {
                              const Icon = service.icon;
                              return (
                                <div
                                  key={service.slug}
                                  onClick={() => {
                                    setIsServicesHovered(false);
                                    navigate(\`/services/\${service.slug}\`);
                                    window.scrollTo(0, 0);
                                  }}
                                  className="group/dropdown relative flex items-start gap-4 p-4 rounded-2xl hover:bg-white/[0.03] transition-colors cursor-pointer border border-transparent hover:border-white/5"
                                >
                                  {/* Hover Background Glow */}
                                  <div 
                                    className="absolute inset-0 rounded-2xl opacity-0 group-hover/dropdown:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-screen"
                                    style={{ background: \`radial-gradient(circle at center, \${service.color}15, transparent 70%)\` }}
                                  />
                                  
                                  <div className="w-12 h-12 rounded-[16px] flex items-center justify-center bg-white/[0.02] border border-white/5 shrink-0 group-hover/dropdown:scale-105 transition-all duration-500 relative overflow-hidden group-hover/dropdown:border-white/10 group-hover/dropdown:shadow-[0_0_20px_rgba(var(--service-color),0.2)]"
                                    style={{ '--service-color': service.color } as React.CSSProperties}
                                  >
                                    <div className="absolute inset-0 opacity-0 group-hover/dropdown:opacity-20 transition-opacity duration-500" style={{ backgroundColor: service.color }} />
                                    <Icon className="w-5 h-5 relative z-10 transition-colors duration-500 group-hover/dropdown:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" style={{ color: service.color }} />
                                  </div>
                                  <div className="flex flex-col gap-1.5 relative z-10">
                                    <span className="text-[14px] font-bold text-white/90 group-hover/dropdown:text-white transition-colors font-display tracking-wide">
                                      {service.title}
                                    </span>
                                    <span className="text-[12px] text-zinc-400 group-hover/dropdown:text-zinc-300 transition-colors line-clamp-2 leading-relaxed">
                                      {service.description}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          
                          {/* Bottom Action Bar */}
                          <div className="px-8 py-5 bg-white/[0.02] border-t border-white/5 flex items-center justify-between relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                  {[1,2,3].map(i => (
                                    <div key={i} className="w-6 h-6 rounded-full border border-[#07070F] bg-zinc-800" />
                                  ))}
                                </div>
                                <span className="text-[11px] font-medium text-zinc-400 tracking-wide uppercase">Not sure where to start?</span>
                            </div>
                            <a href="#footer-section" onClick={() => setIsServicesHovered(false)} className="text-[12px] font-bold text-white flex items-center gap-1.5 hover:text-[#c479ff] transition-colors group/cta">
                              Book a Free Discovery Call
                              <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-1 transition-transform" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}`;
  const updatedContent = content.substring(0, startIdx) + replaceStr + content.substring(finalEnd);
  fs.writeFileSync('src/components/Header.tsx', updatedContent);
  console.log("Dropdown replaced using indices!");
} else {
  console.log("Could not find start or end index", startIdx, endIdx);
}
