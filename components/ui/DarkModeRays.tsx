"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import SideRays from "./SideRays";

export function DarkModeRays() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || resolvedTheme !== "dark") return null;

  return (
    <SideRays
      speed={1.0}
      rayColor1="#96c8ff"
      rayColor2="#ffffff"
      intensity={3.0}      // افزایش شدت نور به 3
      spread={1.5}
      origin="top-right"
      tilt={0}
      saturation={1.5}
      blend={0.8}
      falloff={1.2}
      opacity={1.0}        // افزایش شفافیت به حداکثر (1)
    />
  );
}