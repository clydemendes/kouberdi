import { useMemo } from "react";

const DotWaveBackground = () => {
  const dots = useMemo(() => {
    const dotsArray = [];
    const cols = 30;
    const rows = 20;
    
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const delay = (i + j) * 0.1;
        dotsArray.push({
          key: `${i}-${j}`,
          x: (j / cols) * 100,
          y: (i / rows) * 100,
          delay,
        });
      }
    }
    return dotsArray;
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {dots.map((dot) => (
        <div
          key={dot.key}
          className="absolute w-1 h-1 rounded-full bg-dot dot-animate"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default DotWaveBackground;
