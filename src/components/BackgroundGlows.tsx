export default function BackgroundGlows() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:48px_48px] opacity-45"
        style={{
          maskImage: 'radial-gradient(ellipse_65%_55%_at_50%_45%, #000_65%, transparent_100%)',
          WebkitMaskImage: 'radial-gradient(ellipse_65%_55%_at_50%_45%, #000_65%, transparent_100%)',
        }}
      />
      <div className="absolute -top-[12%] -left-[8%] w-[480px] h-[480px] rounded-full bg-[#3047FF]/10 blur-[130px] animate-pulse-glow" />
      <div className="absolute top-[38%] right-[12%] w-[360px] h-[360px] rounded-full bg-[#8247FF]/8 blur-[120px] opacity-45" />
    </div>
  );
}
