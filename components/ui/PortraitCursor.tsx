"use client";

import { useEffect, useRef, useState } from "react";

export function PortraitCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(4); // 4 = center

  const images = [
    "/portrait/up-left.webp",
    "/portrait/up.webp",
    "/portrait/up-right.webp",
    "/portrait/left.webp",
    "/portrait/center.webp",
    "/portrait/right.webp",
    "/portrait/down-left.webp",
    "/portrait/down.webp",
    "/portrait/down-right.webp",
  ];

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      
      let x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      let y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      
      x = Math.max(-1, Math.min(1, x));
      y = Math.max(-1, Math.min(1, y));

      // تقسیم صفحه به ۹ بخش (Snap to Grid)
      const threshold = 0.3; // میزان حساسیت تغییر زاویه
      let col = 1;
      let row = 1;

      if (x < -threshold) col = 0;
      else if (x > threshold) col = 2;

      if (y < -threshold) row = 0;
      else if (y > threshold) row = 2;

      const newIndex = row * 3 + col;
      setActiveIndex(newIndex);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // استایل لحظه‌ای (بدون Fade)
  const imgClass = "absolute inset-0 w-full h-full object-contain pointer-events-none select-none";

  return (
    <div ref={containerRef} className="relative w-48 h-48 md:w-64 md:h-64 mb-8 mx-auto">
      {images.map((src, i) => (
        <img 
          key={i} 
          src={src} 
          alt="Vahid Goudini" 
          className={imgClass} 
          style={{ opacity: activeIndex === i ? 1 : 0 }} 
          draggable={false} 
        />
      ))}
      
      {/* لایه نور برای ترکیب بهتر */}
      <div className="absolute inset-0 rounded-full shadow-[0px_0px_40px_15px_rgba(255,255,255,0.2)] dark:shadow-[0px_0px_40px_15px_rgba(0,0,0,0.3)] pointer-events-none"></div>
    </div>
  );
}