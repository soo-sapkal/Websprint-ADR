"use client";

import { useEffect, useRef, useState } from "react";
import { FluidSimulation, type RGB } from "@/lib/webgl-fluid-simulation";

// Soft pastel tech-tones (rgba(200,180,255,0.2) etc.), cycled across splats.
const SPLAT_PALETTE: RGB[] = [
  [200 / 255, 180 / 255, 255 / 255], // soft light purple
  [180 / 255, 220 / 255, 255 / 255], // soft baby blue
  [214 / 255, 214 / 255, 226 / 255], // very light gray
];

// Amplitude of each splat (keeps the smoke faint and silky, ~0.2 alpha equivalent).
const SPLAT_INTENSITY = 0.18;
const SPLAT_FORCE = 2000;

const LIGHT_BACK: RGB = [1, 1, 1];
const DARK_BACK: RGB = [0.04, 0.04, 0.04];

const isDarkTheme = () =>
  typeof document !== "undefined" &&
  document.documentElement.classList.contains("dark");

export function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef<FluidSimulation | null>(null);
  const [staticMode, setStaticMode] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Fall back to a static gradient when reduced motion is enabled.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setStaticMode(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Boot the simulation.
  useEffect(() => {
    if (staticMode) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    let sim: FluidSimulation | null = null;
    let colorIndex = 0;
    let lastX = 0;
    let lastY = 0;
    let lastSplatAt = 0;

    const syncBackColor = () => {
      sim?.setBackColor(isDarkTheme() ? DARK_BACK : LIGHT_BACK);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!sim) return;

      const now = performance.now();
      if (now - lastSplatAt < 16) return;
      lastSplatAt = now;

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

      const x = e.clientX / window.innerWidth;
      const y = 1 - e.clientY / window.innerHeight;
      const texDeltaX = dx / window.innerWidth;
      const texDeltaY = -dy / window.innerHeight;

      const color = SPLAT_PALETTE[colorIndex++ % SPLAT_PALETTE.length];
      sim.splat(
        x,
        y,
        texDeltaX * SPLAT_FORCE,
        texDeltaY * SPLAT_FORCE,
        color,
        SPLAT_INTENSITY
      );
    };

    const onResize = () => sim?.resize();

    try {
      sim = new FluidSimulation(canvas, {
        simResolution: 128,
        dyeResolution: 512,
        densityDissipation: 0.98,
        velocityDissipation: 0.99,
        pressure: 0.8,
        pressureIterations: 20,
        curl: 12,
        splatRadius: 0.5,
        splatForce: SPLAT_FORCE,
      });
      simRef.current = sim;
      syncBackColor();
      sim.start();
    } catch {
      queueMicrotask(() => setStaticMode(true));
      return;
    }

    // A couple of faint ambient puffs so the effect is visible before any cursor motion.
    sim.splat(0.5, 0.62, 0, 0, SPLAT_PALETTE[0], 0.06);
    sim.splat(0.35, 0.72, 0, 0, SPLAT_PALETTE[1], 0.06);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    // Live theme tracking: next-themes toggles the `dark` class on <html>.
    const themeObserver = new MutationObserver(syncBackColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      themeObserver.disconnect();
      sim?.destroy();
      simRef.current = null;
    };
  }, [staticMode]);

  if (staticMode) {
    return <div className="fluid-canvas fluid-static" aria-hidden="true" />;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fluid-canvas"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
