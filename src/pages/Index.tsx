import DotWaveBackground from "@/components/DotWaveBackground";
import SpinningLogo from "@/components/SpinningLogo";
import CursorEffect from "@/components/CursorEffect";

const Index = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <CursorEffect />
      <DotWaveBackground />
      
      <main className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
        <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <SpinningLogo />
        </div>
        
        <div 
          className="mt-12 opacity-0 animate-fade-in" 
          style={{ animationDelay: "0.6s" }}
        >
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-4">
            Next Drop
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-glow">
            June 12, 2026
          </h1>
        </div>
        
        <div 
          className="mt-16 opacity-0 animate-fade-in" 
          style={{ animationDelay: "1s" }}
        >
          <p className="text-muted-foreground text-sm tracking-widest animate-pulse-glow">
            Stay tuned
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;
