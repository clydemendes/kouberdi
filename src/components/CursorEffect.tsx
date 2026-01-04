import { useEffect, useState, useRef } from "react";

const CursorEffect = () => {
  const [isVisible, setIsVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>();

  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let spotlightX = 0;
    let spotlightY = 0;

    const updateCursor = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setIsVisible(true);
    };

    const animate = () => {
      // Smooth interpolation for cursor (faster)
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;

      // Slightly slower interpolation for spotlight (creates trailing effect)
      spotlightX += (targetX - spotlightX) * 0.1;
      spotlightY += (targetY - spotlightY) * 0.1;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${currentX}px`;
        cursorRef.current.style.top = `${currentY}px`;
      }

      if (spotlightRef.current) {
        spotlightRef.current.style.left = `${spotlightX}px`;
        spotlightRef.current.style.top = `${spotlightY}px`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", updateCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", updateCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor glow */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed z-[9999] mix-blend-difference will-change-transform"
        style={{
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className="relative">
          {/* Outer glow */}
          <div
            className="absolute rounded-full bg-white opacity-20 blur-xl"
            style={{
              width: "80px",
              height: "80px",
              transform: "translate(-50%, -50%)",
              left: "50%",
              top: "50%",
            }}
          />
          {/* Inner glow */}
          <div
            className="absolute rounded-full bg-white opacity-40 blur-lg"
            style={{
              width: "40px",
              height: "40px",
              transform: "translate(-50%, -50%)",
              left: "50%",
              top: "50%",
            }}
          />
          {/* Core dot */}
          <div
            className="absolute rounded-full bg-white"
            style={{
              width: "8px",
              height: "8px",
              transform: "translate(-50%, -50%)",
              left: "50%",
              top: "50%",
            }}
          />
        </div>
      </div>
      
      {/* Spotlight effect following cursor */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed z-0 will-change-transform"
        style={{
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
          width: "400px",
          height: "400px",
        }}
      />
    </>
  );
};

export default CursorEffect;

