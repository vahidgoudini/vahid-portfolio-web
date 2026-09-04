"use client";

import { useTheme } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import SideRays from "./SideRays";

export function DarkModeRays() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || theme !== "dark") return null;

  return (
    <SideRays
      speed={1.0}
      rayColor1="#96c8ff"
      rayColor2="#ffffff"
      intensity={3.0}
      spread={1.5}
      origin="top-right"
      tilt={0}
      saturation={1.5}
      blend={0.8}
      falloff={1.2}
      opacity={1.0}
    />
  );
}