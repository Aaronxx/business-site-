"use client";

import { useEffect, useState, useRef } from "react";

export function MouseGlow() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hue, setHue] = useState(180);
  const [isLoaded, setIsLoaded] = useState(false);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log("MouseGlow component mounted!");
    setIsLoaded(true);

    // 隐藏原生鼠标光标
    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHue((prev) => (prev + 2) % 360);
    };

    const handleMouseLeave = () => {
      setPosition({ x: -100, y: -100 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* 荧光棒鼠标光标 */}
      <div
        ref={glowRef}
        className="fixed pointer-events-none z-[9999]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: "6px",
          height: "40px",
          transform: "translate(-50%, -50%) rotate(-45deg)",
          pointerEvents: "none",
        }}
      >
        {/* 荧光棒主体 */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `linear-gradient(to bottom, hsl(${hue}, 100%, 50%) 0%, hsl(${hue}, 100%, 70%) 50%, hsl(${hue}, 100%, 50%) 100%)`,
            boxShadow: `0 0 8px 2px hsl(${hue}, 100%, 60%)`,
          }}
        />
      </div>

      {/* 跟随光晕 */}
      <div
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: "30px",
          height: "30px",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      >
        {/* 核心光晕 */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle at center, hsl(${hue}, 100%, 70%) 0%, hsl(${hue}, 100%, 50%) 40%, transparent 70%)`,
            filter: "blur(1px)",
            opacity: 0.5,
          }}
        />

        {/* 外围光晕 */}
        <div
          className="absolute -inset-2 rounded-full"
          style={{
            background: `radial-gradient(circle at center, hsl(${hue}, 100%, 60%) 0%, transparent 60%)`,
            filter: "blur(3px)",
            opacity: 0.5,
          }}
        />
      </div>
    </>
  );
}
