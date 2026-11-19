export default function BackgroundGlows() {
  return (
    <div className="absolute top-0 left-0 right-0 h-[100vh] lg:h-full lg:bottom-0 overflow-hidden pointer-events-none z-0">
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse_60%_50%_at_50%_50%, #000_70%, transparent_100%)',
          WebkitMaskImage: 'radial-gradient(ellipse_60%_50%_at_50%_50%, #000_70%, transparent_100%)',
        }}
      />
      <div className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] rounded-full bg-brand-purple/10 blur-[120px]" />
      <div className="absolute top-[35%] left-[25%] w-[350px] h-[350px] rounded-full bg-brand-blue/5 blur-[100px] opacity-50" />
    </div>
  );
}
